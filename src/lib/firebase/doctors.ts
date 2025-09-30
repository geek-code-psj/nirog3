'use server';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, addDoc, serverTimestamp } from 'firebase/firestore';
import type { Doctor } from '@/lib/types';

export async function fetchDoctors(): Promise<Doctor[]> {
  try {
    const doctorsCollection = query(collection(db, 'doctors'));
    const doctorsSnapshot = await getDocs(doctorsCollection);
    const doctorsList = doctorsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Doctor));
    return doctorsList;
  } catch (error) {
    console.error("Error fetching doctors:", error);
    return [];
  }
}

export async function addDoctor(doctorData: Omit<Doctor, 'id' | 'rating' | 'reviews'>): Promise<{ success: boolean; message: string; docId?: string; }> {
    try {
        const docRef = await addDoc(collection(db, 'doctors'), {
            ...doctorData,
            rating: 0,
            reviews: 0,
            createdAt: serverTimestamp(),
        });
        console.log('Doctor added with ID:', docRef.id);
        return { success: true, message: 'Doctor profile created successfully.', docId: docRef.id };
    } catch (error) {
        console.error('Error adding doctor:', error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        return { success: false, message: `Failed to add doctor: ${errorMessage}` };
    }
}
