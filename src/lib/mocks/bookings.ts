'use server';
import type { TimeSlot } from '@/lib/types';

interface BookingDetails {
    doctorId: string;
    date: Date;
    slot: TimeSlot;
}

// TODO: Replace with an actual API call to create a booking.
export async function createBooking(details: BookingDetails): Promise<{ success: boolean; bookingId: string, message: string }> {
  console.log('Creating booking (mock):', details);
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  if (!details.doctorId || !details.date || !details.slot) {
      return { success: false, bookingId: '', message: 'Incomplete booking details provided.' };
  }

  const bookingId = `booking-${Date.now()}`;
  return { success: true, bookingId, message: 'Appointment booked successfully!' };
}
