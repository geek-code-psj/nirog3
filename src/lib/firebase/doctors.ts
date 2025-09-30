'use server';
import { db } from '@/lib/firebase';
import { collection, getDocs, query } from 'firebase/firestore';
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
