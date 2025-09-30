'use server';

import { db, storage } from '@/lib/firebase';
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
  query,
  orderBy,
  serverTimestamp,
  arrayUnion,
  arrayRemove,
} from 'firebase/firestore';
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from 'firebase/storage';
import { MedicalRecord } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';


// Get user records
export async function fetchRecords(userId: string): Promise<MedicalRecord[]> {
  try {
    const recordsCollection = collection(db, 'users', userId, 'records');
    const q = query(recordsCollection, orderBy('date', 'desc'));
    const recordsSnapshot = await getDocs(q);
    
    const recordsList = recordsSnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        date: data.date.toDate().toISOString(), // Convert Firestore Timestamp to ISO string
      } as MedicalRecord
    });
    
    return recordsList;
  } catch (error) {
    console.error("Error fetching records:", error);
    return [];
  }
}

// Upload a new record
export async function uploadRecord(userId: string, file: File): Promise<MedicalRecord> {
  if (!userId) throw new Error("User not authenticated.");
  
  const fileId = uuidv4();
  const fileExtension = file.name.split('.').pop();
  const storagePath = `users/${userId}/records/${fileId}.${fileExtension}`;
  const storageRef = ref(storage, storagePath);

  // Upload file
  await uploadBytes(storageRef, file);
  const fileUrl = await getDownloadURL(storageRef);

  // Create document in Firestore
  const recordData = {
    title: file.name,
    type: file.type.startsWith('image/') ? 'image' : 'pdf',
    date: new Date(),
    tags: [fileExtension || 'file'], // Basic tag from extension
    fileUrl,
    storagePath,
    sharedWith: [], // Initially not shared
    createdAt: serverTimestamp(),
  };

  const docRef = await addDoc(collection(db, 'users', userId, 'records'), recordData);

  return {
    id: docRef.id,
    ...recordData,
    date: recordData.date.toISOString(),
  } as MedicalRecord;
}

// Delete a record
export async function deleteRecord(userId: string, recordId: string): Promise<void> {
  if (!userId) throw new Error("User not authenticated.");

  // First, find the document to get the storage path
  const recordDocRef = doc(db, 'users', userId, 'records', recordId);
  const recordDoc = await getDoc(recordDocRef);
  if (!recordDoc.exists()) {
    throw new Error("Record not found.");
  }
  const { storagePath } = recordDoc.data() as MedicalRecord;
  
  // Delete the file from Storage
  const storageRef = ref(storage, storagePath);
  await deleteObject(storageRef);
  
  // Delete the document from Firestore
  await deleteDoc(recordDocRef);
}


// Update sharing permissions for a record
export async function updateRecordSharing(userId: string, recordId: string, doctorIds: string[]): Promise<void> {
  if (!userId) throw new Error("User not authenticated.");

  const recordDocRef = doc(db, 'users', userId, 'records', recordId);
  
  await updateDoc(recordDocRef, {
    sharedWith: doctorIds,
  });
}
