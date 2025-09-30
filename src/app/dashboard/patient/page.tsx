'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useAuth } from '@/context/auth-context';
import { useTranslation } from '@/hooks/use-translation';
import { BookOpen, FileText, HeartPulse, Stethoscope, Loader2 } from 'lucide-react';
import DoctorCard from '@/components/doctor-card';
import { useEffect, useState } from 'react';
import { Doctor } from '@/lib/types';
import { fetchDoctors } from '@/lib/firebase/doctors';
import { Skeleton } from '@/components/ui/skeleton';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function PatientDashboard() {
    const { user } = useAuth();
    const { t } = useTranslation();
    const router = useRouter();
    const { toast } = useToast();
    
    const [nextAppointmentDoctor, setNextAppointmentDoctor] = useState<Doctor | null>(null);
    const [loadingAppointment, setLoadingAppointment] = useState(true);

    useEffect(() => {
        setLoadingAppointment(true);
        // In a real app, you'd fetch the user's actual next appointment.
        // For now, we'll just show the first doctor from the list as a mock.
        fetchDoctors().then(doctors => {
            if (doctors.length > 0) {
                setNextAppointmentDoctor(doctors[0]);
            }
            setLoadingAppointment(false);
        });
    }, []);

    const handleCancel = () => {
        // In a real app, this would call an API to cancel the appointment.
        toast({
            title: "Appointment Cancelled",
            description: "Your appointment has been successfully cancelled.",
        });
        setNextAppointmentDoctor(null); // Simulate cancellation
    }

    const nextAppointment = nextAppointmentDoctor ? {
        doctor: nextAppointmentDoctor,
        date: '2024-08-15', // This would also come from real data
        time: '11:30 AM'
    } : null;

    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            <div className="mb-12">
                <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary">Welcome, {user?.name}!</h1>
                <p className="text-lg text-muted-foreground mt-1">Here's your health summary.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>{t('nextAppointment')}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {loadingAppointment ? (
                                <div className="space-y-4">
                                    <div className="flex items-center space-x-4">
                                        <Skeleton className="h-24 w-24 rounded-full" />
                                        <div className="space-y-2">
                                            <Skeleton className="h-4 w-[250px]" />
                                            <Skeleton className="h-4 w-[200px]" />
                                        </div>
                                    </div>
                                     <Skeleton className="h-12 w-full" />
                                </div>
                            ) : nextAppointment ? (
                                <>
                                    <DoctorCard doctor={nextAppointment.doctor} showBookButton={false}/>
                                    <div className="mt-4 p-4 bg-secondary rounded-lg flex flex-col sm:flex-row justify-between items-center gap-4">
                                        <div>
                                            <div className="font-semibold">{new Date(nextAppointment.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
                                            <div className="text-muted-foreground">{nextAppointment.time}</div>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button variant="outline" onClick={() => router.push(`/book?doctorId=${nextAppointment.doctor.id}`)}>Reschedule</Button>
                                            <Button variant="destructive" onClick={handleCancel}>Cancel</Button>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <p className="text-muted-foreground text-center py-8">No upcoming appointments.</p>
                            )}
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>{t('quickActions')}</CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                            <Link href="/search" className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-accent transition-colors">
                                <Stethoscope className="w-8 h-8 text-primary"/>
                                <span className="text-sm font-medium">{t('findDoctor')}</span>
                            </Link>
                             <Link href="/records" className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-accent transition-colors">
                                <FileText className="w-8 h-8 text-primary"/>
                                <span className="text-sm font-medium">{t('records')}</span>
                            </Link>
                             <Link href="/emergency" className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-accent transition-colors">
                                <HeartPulse className="w-8 h-8 text-primary"/>
                                <span className="text-sm font-medium">{t('emergency')}</span>
                            </Link>
                             <Link href="/learn" className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-accent transition-colors">
                                <BookOpen className="w-8 h-8 text-primary"/>
                                <span className="text-sm font-medium">{t('learning')}</span>
                            </Link>
                        </CardContent>
                    </Card>
                </div>
                 <div className="lg:col-span-1">
                    <Card>
                        <CardHeader>
                            <CardTitle>{t('recentActivity')}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-4 text-sm">
                                <li className="flex items-center gap-3">
                                    <div className="p-2 bg-green-100 rounded-full"><FileText className="w-4 h-4 text-green-600"/></div>
                                    <div>Uploaded <span className="font-semibold">Blood Report.pdf</span></div>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="p-2 bg-blue-100 rounded-full"><Stethoscope className="w-4 h-4 text-blue-600"/></div>
                                    <div>Booked appointment with <span className="font-semibold">Dr. Rajesh Gupta</span></div>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="p-2 bg-purple-100 rounded-full"><BookOpen className="w-4 h-4 text-purple-600"/></div>
                                    <div>Completed <span className="font-semibold">Diabetes Quiz</span></div>
                                </li>
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
