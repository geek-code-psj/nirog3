import type { TimeSlot } from '@/lib/types';

// TODO: Replace with a real API call to fetch available slots for a doctor on a given date.
export async function getAvailableSlots(doctorId: string, date: Date): Promise<TimeSlot[]> {
  console.log(`Fetching slots for doctor ${doctorId} on ${date.toDateString()} (mock)`);
  await new Promise(resolve => setTimeout(resolve, 500));

  // Generate some mock slots, with some being unavailable.
  const slots: TimeSlot[] = [];
  for (let i = 9; i < 17; i++) {
    slots.push({ time: `${i}:00`, available: Math.random() > 0.3 });
    slots.push({ time: `${i}:30`, available: Math.random() > 0.3 });
  }
  
  return slots;
}
