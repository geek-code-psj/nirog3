'use server';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp, query, where, getDocs, Timestamp } from 'firebase/firestore';
import { TimeSlot } from '@/lib/types';
import { getAuth } from 'firebase/auth';
import { auth } from '@/lib/firebase';


interface BookingDetails {
    doctorId: string;
    date: Date;
    slot: TimeSlot;
    patientId: string;
}

export async function createBooking(details: BookingDetails): Promise<{ success: boolean; bookingId: string, message: string }> {
  console.log('Creating booking (live):', details);
  
  if (!details.doctorId || !details.date || !details.slot || !details.patientId) {
      return { success: false, bookingId: '', message: 'Incomplete booking details provided.' };
  }

  try {
    const bookingRef = await addDoc(collection(db, 'bookings'), {
      doctorId: details.doctorId,
      patientId: details.patientId,
      date: Timestamp.fromDate(details.date),
      slot: details.slot.time,
      status: 'confirmed',
      createdAt: serverTimestamp(),
    });
    return { success: true, bookingId: bookingRef.id, message: 'Appointment booked successfully!' };
  } catch (error) {
    console.error("Error creating booking:", error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
    return { success: false, bookingId: '', message: `Failed to create booking: ${errorMessage}` };
  }
}

export async function getBookedSlots(doctorId: string, date: Date): Promise<string[]> {
  try {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const q = query(
      collection(db, 'bookings'),
      where('doctorId', '==', doctorId),
      where('date', '>=', startOfDay),
      where('date', '<=', endOfDay)
    );

    const querySnapshot = await getDocs(q);
    const bookedSlots = querySnapshot.docs.map(doc => doc.data().slot as string);
    return bookedSlots;

  } catch (error) {
    console.error("Error fetching booked slots: ", error);
    return [];
  }
}
