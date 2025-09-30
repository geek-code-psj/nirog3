'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { getBookedSlots } from '@/lib/firebase/bookings';
import type { TimeSlot } from '@/lib/types';
import { Loader2 } from 'lucide-react';

interface SlotPickerProps {
  doctorId: string;
  onSlotSelect: (date: Date, slot: TimeSlot) => void;
}

// Generates standard time slots for a day
const generateAllSlots = (): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  for (let i = 9; i < 17; i++) {
    slots.push({ time: `${i}:00`, available: false });
    slots.push({ time: `${i}:30`, available: false });
  }
  return slots;
}

export default function SlotPicker({ doctorId, onSlotSelect }: SlotPickerProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);

  useEffect(() => {
    if (date && doctorId) {
      setLoading(true);
      setSelectedSlot(null);
      
      const fetchAndSetSlots = async () => {
        const bookedSlots = await getBookedSlots(doctorId, date);
        const allSlots = generateAllSlots();
        
        const availableSlots = allSlots.map(slot => ({
          ...slot,
          // A slot is available if it's not in the booked list.
          // In a real app, this logic could be more complex (e.g. fetching from doctor's calendar API)
          available: !bookedSlots.includes(slot.time),
        }));

        setSlots(availableSlots);
        setLoading(false);
      }
      
      fetchAndSetSlots();
    }
  }, [date, doctorId]);

  const handleSlotClick = (slot: TimeSlot) => {
    if (slot.available) {
      setSelectedSlot(slot);
      if(date) {
        onSlotSelect(date, slot);
      }
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <div className="flex justify-center">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          disabled={(day) => day < new Date(new Date().setHours(0,0,0,0))}
          className="rounded-md border"
        />
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-semibold mb-4">Available Slots for {date?.toLocaleDateString('en-IN', { month: 'long', day: 'numeric', year: 'numeric'})}</h3>
        {loading ? (
          <div className="flex justify-center items-center h-48">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <>
            {slots.length > 0 ? (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {slots.map((slot) => (
                  <Button
                    key={slot.time}
                    variant={selectedSlot?.time === slot.time ? 'default' : 'outline'}
                    disabled={!slot.available}
                    onClick={() => handleSlotClick(slot)}
                  >
                    {slot.time}
                  </Button>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center mt-8">Could not load slots. Please try again.</p>
            )}
            {slots.filter(s => s.available).length === 0 && !loading && (
              <p className="text-muted-foreground text-center mt-8">No slots available for this date.</p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
