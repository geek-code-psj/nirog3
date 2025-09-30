import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Doctor, TimeSlot } from '@/lib/types';
import { Calendar, Clock, User } from 'lucide-react';
import DoctorCard from './doctor-card';
import { Loader2 } from 'lucide-react';

interface BookingSummaryProps {
  doctor: Doctor;
  date: Date;
  slot: TimeSlot;
  onConfirm: () => void;
  loading: boolean;
}

export default function BookingSummary({ doctor, date, slot, onConfirm, loading }: BookingSummaryProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Booking Summary</CardTitle>
        <CardDescription>Please review your appointment details below.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
            <h3 className="font-semibold mb-2">Doctor Details</h3>
            <DoctorCard doctor={doctor} showBookButton={false} />
        </div>
        <div>
          <h3 className="font-semibold mb-4">Appointment Details</h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">Date:</span>
              <span>{date.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">Time:</span>
              <span>{slot.time}</span>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full" onClick={onConfirm} disabled={loading}>
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Confirm Booking
        </Button>
      </CardFooter>
    </Card>
  );
}
