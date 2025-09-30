'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { getAvailableSlots } from '@/lib/mocks/slots';
import type { TimeSlot } from '@/lib/types';
import { Loader2 } from 'lucide-react';

interface SlotPickerProps {
  doctorId: string;
  onSlotSelect: (date: Date, slot: TimeSlot) => void;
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
      getAvailableSlots(doctorId, date).then(data => {
        setSlots(data);
        setLoading(false);
      });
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
        <h3 className="text-lg font-semibold mb-4">Available Slots for {date?.toLocaleDateString()}</h3>
        {loading ? (
          <div className="flex justify-center items-center h-48">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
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
        )}
        {slots.length === 0 && !loading && <p className="text-muted-foreground text-center mt-8">No slots available for this date.</p>}
      </div>
    </div>
  );
}
