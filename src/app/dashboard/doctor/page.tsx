'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useAuth } from '@/context/auth-context';
import { useTranslation } from '@/hooks/use-translation';
import { ShieldCheck, Calendar, Users, BarChart } from 'lucide-react';
import { mockPatients } from '@/lib/mocks/patients';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function DoctorDashboard() {
    const { user } = useAuth();
    const { t } = useTranslation();

    const upcomingAppointments = [
        { name: 'Ravi Kumar', time: '10:00 AM', reason: 'Follow-up' },
        { name: 'Sunita Sharma', time: '10:30 AM', reason: 'New patient consultation' },
        { name: 'Amit Patel', time: '11:00 AM', reason: 'Annual check-up' },
    ];

    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            <div className="mb-12">
                <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary">Dr. {user?.name}'s Dashboard</h1>
                <p className="text-lg text-muted-foreground mt-1">Manage your practice and patient interactions.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Upcoming Appointments</CardTitle>
                        <Calendar className="w-4 h-4 text-muted-foreground"/>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">12</div>
                        <p className="text-xs text-muted-foreground">today</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
                        <Users className="w-4 h-4 text-muted-foreground"/>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{mockPatients.length}</div>
                        <p className="text-xs text-muted-foreground">+5 this month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Verification Status</CardTitle>
                        <ShieldCheck className="w-4 h-4 text-muted-foreground"/>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">Verified</div>
                        <p className="text-xs text-muted-foreground">All documents approved</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Consultation Analytics</CardTitle>
                         <BarChart className="w-4 h-4 text-muted-foreground"/>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">Analytics</div>
                        <Link href="#" className="text-xs text-primary hover:underline">View Reports</Link>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Today's Schedule</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-4">
                                {upcomingAppointments.map(appt => (
                                    <li key={appt.time} className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                                        <div className="flex items-center gap-4">
                                            <Avatar>
                                                <AvatarImage src={`https://api.dicebear.com/8.x/initials/svg?seed=${appt.name}`} />
                                                <AvatarFallback>{appt.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <p className="font-semibold">{appt.name}</p>
                                                <p className="text-sm text-muted-foreground">{appt.reason}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-medium">{appt.time}</p>
                                            <Button variant="link" size="sm" className="p-0 h-auto">View Details</Button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-1">
                     <Card>
                        <CardHeader>
                            <CardTitle>Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col space-y-3">
                           <Button asChild><Link href="/verify/doctor">Update Verification</Link></Button>
                           <Button variant="secondary">Manage Schedule</Button>
                           <Button variant="secondary">Patient Records</Button>
                           <Button variant="secondary">My Profile</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}

// Mock patients data for the dashboard
namespace mockPatients {
    export const length = 152;
}
