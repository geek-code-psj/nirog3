'use client';

import { useState, useMemo, Suspense, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Doctor, TimeSlot } from '@/lib/types';
import DoctorCard from '@/components/doctor-card';
import SlotPicker from '@/components/slot-picker';
import BookingSummary from '@/components/booking-summary';
import { createBooking } from '@/lib/firebase/bookings';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, CheckCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/context/auth-context';
import { fetchDoctors } from '@/lib/firebase/doctors';

type Step = 'select_doctor' | 'select_slot' | 'review' | 'confirmation';

function BookingFlow() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const { user, loading: authLoading } = useAuth();

  const initialDoctorId = searchParams.get('doctorId');

  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [step, setStep] = useState<Step>(initialDoctorId ? 'select_slot' : 'select_doctor');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [loading, setLoading] = useState(false);
  const [bookingId, setBookingId] = useState<string | null>(null);

  useEffect(() => {
    const loadDoctors = async () => {
        setLoading(true);
        const fetchedDoctors = await fetchDoctors();
        setDoctors(fetchedDoctors);
        
        if (initialDoctorId) {
            const preselectedDoctor = fetchedDoctors.find(d => d.id === initialDoctorId);
            if (preselectedDoctor) {
                setSelectedDoctor(preselectedDoctor);
            } else {
                router.push('/book', { scroll: false });
            }
        }
        setLoading(false);
    }
    loadDoctors();
  }, [initialDoctorId, router]);


  const handleDoctorSelect = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setStep('select_slot');
    router.push(`/book?doctorId=${doctor.id}`, { scroll: false });
  };
  
  const handleSlotSelect = (date: Date, slot: TimeSlot) => {
    setSelectedDate(date);
    setSelectedSlot(slot);
    setStep('review');
  };
  
  const handleConfirmBooking = async () => {
    if (!selectedDoctor || !selectedDate || !selectedSlot || !user) {
        toast({ variant: 'destructive', title: "Error", description: "Missing information or not logged in." });
        return;
    }
    setLoading(true);
    const result = await createBooking({ doctorId: selectedDoctor.id, date: selectedDate, slot: selectedSlot, patientId: user.uid });
    setLoading(false);
    if(result.success) {
        setBookingId(result.bookingId);
        setStep('confirmation');
        toast({ title: "Booking Confirmed!", description: result.message });
    } else {
        toast({ variant: 'destructive', title: "Booking Failed", description: result.message });
    }
  }

  const goBack = () => {
    if (step === 'select_slot') {
        setSelectedDoctor(null);
        setStep('select_doctor');
        router.push('/book', { scroll: false });
    }
    if (step === 'review') setStep('select_slot');
  }
  
  if (authLoading || loading) {
    return (
        <div className="container mx-auto px-4 py-8 md:py-12 flex justify-center items-center h-[50vh]">
            <Card>
                <CardHeader>
                    <CardTitle className='flex items-center gap-2'><Loader2 className="animate-spin" /> Loading Booking...</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Please wait while we prepare the booking system.</p>
                </CardContent>
            </Card>
      </div>
    );
  }

  const renderStep = () => {
    switch(step) {
      case 'select_doctor':
        return (
          <div>
            <h2 className="text-2xl font-bold text-center mb-8">Select a Doctor</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {doctors.map(doc => (
                 <div key={doc.id} onClick={() => handleDoctorSelect(doc)} className="cursor-pointer">
                    <DoctorCard doctor={doc} showBookButton={false} />
                 </div>
              ))}
            </div>
          </div>
        );
      case 'select_slot':
        if (!selectedDoctor) return null;
        return (
          <div>
            <h2 className="text-2xl font-bold text-center mb-2">Select a Time Slot</h2>
            <p className="text-muted-foreground text-center mb-8">with {selectedDoctor.name}</p>
            <SlotPicker doctorId={selectedDoctor.id} onSlotSelect={handleSlotSelect} />
          </div>
        );
      case 'review':
        if (!selectedDoctor || !selectedDate || !selectedSlot) return null;
        return <BookingSummary doctor={selectedDoctor} date={selectedDate} slot={selectedSlot} onConfirm={handleConfirmBooking} loading={loading} />;
      
      case 'confirmation':
          if (!selectedDoctor || !selectedDate || !selectedSlot) return null;
        return (
            <Card className="text-center">
                <CardHeader>
                    <CheckCircle className="mx-auto h-16 w-16 text-green-500"/>
                    <CardTitle className="text-2xl mt-4">Appointment Confirmed!</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-muted-foreground">Your appointment with <strong>{selectedDoctor.name}</strong> is confirmed.</p>
                    <p><strong>Booking ID:</strong> {bookingId}</p>
                    <p><strong>Date:</strong> {selectedDate.toLocaleDateString('en-IN', { month: 'long', day: 'numeric', year: 'numeric'})}</p>
                    <p><strong>Time:</strong> {selectedSlot.time}</p>
                     <Button onClick={() => router.push('/dashboard')} className="mt-4">Go to Dashboard</Button>
                </CardContent>
            </Card>
        );

      default:
        return <p>Something went wrong.</p>;
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="max-w-5xl mx-auto">
        {step !== 'select_doctor' && step !== 'confirmation' && (
          <Button variant="ghost" onClick={goBack} className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back
          </Button>
        )}
        {renderStep()}
      </div>
    </div>
  );
}


export default function BookAppointmentPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <BookingFlow />
        </Suspense>
    )
}
