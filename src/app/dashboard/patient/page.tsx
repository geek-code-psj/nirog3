'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useAuth } from '@/context/auth-context';
import { useTranslation } from '@/hooks/use-translation';
import { BookOpen, FileText, HeartPulse, Stethoscope } from 'lucide-react';
import DoctorCard from '@/components/doctor-card';
import { useEffect, useState } from 'react';
import { Doctor } from '@/lib/types';
import { fetchDoctors } from '@/lib/firebase/doctors';

export default function PatientDashboard() {
    const { user } = useAuth();
    const { t } = useTranslation();
    const [nextAppointmentDoctor, setNextAppointmentDoctor] = useState<Doctor | null>(null);

    useEffect(() => {
        // In a real app, you'd fetch the user's actual next appointment.
        // For now, we'll just show the first doctor from the list.
        fetchDoctors().then(doctors => {
            if (doctors.length > 0) {
                setNextAppointmentDoctor(doctors[0]);
            }
        });
    }, []);

    const nextAppointment = nextAppointmentDoctor ? {
        doctor: nextAppointmentDoctor,
        date: '2024-08-15', // This would also come from real data
        time: '11:30 AM'
    } : null;

    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            <div className="mb-12">
                <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary">Welcome, {user?.name}!</h1>
                <div className="text-lg text-muted-foreground mt-1">Here's your health summary.</div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>{t('nextAppointment')}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {nextAppointment ? (
                                <>
                                    <DoctorCard doctor={nextAppointment.doctor} showBookButton={false}/>
                                    <div className="mt-4 p-4 bg-secondary rounded-lg flex justify-between items-center">
                                        <div>
                                            <p className="font-semibold">{new Date(nextAppointment.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                            <p className="text-muted-foreground">{nextAppointment.time}</p>
                                        </div>
                                        <Button variant="outline">Reschedule</Button>
                                    </div>
                                </>
                            ) : (
                                <p>No upcoming appointments.</p>
                            )}
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>{t('quickActions')}</CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                            <Link href="/search" className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-accent">
                                <Stethoscope className="w-8 h-8 text-primary"/>
                                <span className="text-sm font-medium">{t('findDoctor')}</span>
                            </Link>
                             <Link href="/records" className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-accent">
                                <FileText className="w-8 h-8 text-primary"/>
                                <span className="text-sm font-medium">{t('records')}</span>
                            </Link>
                             <Link href="/emergency" className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-accent">
                                <HeartPulse className="w-8 h-8 text-primary"/>
                                <span className="text-sm font-medium">{t('emergency')}</span>
                            </Link>
                             <Link href="/learn" className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-accent">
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
