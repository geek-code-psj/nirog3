'use client';

import { useAuth } from '@/context/auth-context';
import PatientDashboard from './patient/page';
import DoctorDashboard from './doctor/page';
import StudentDashboard from './student/page';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function DashboardPage() {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth');
    }
  }, [isAuthenticated, router]);

  if (!user) {
    return (
        <div className="container mx-auto px-4 py-8 md:py-12 flex justify-center items-center h-[50vh]">
            <Card>
                <CardHeader>
                    <CardTitle>Loading...</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Please wait while we load your dashboard.</p>
                </CardContent>
            </Card>
      </div>
    );
  }

  switch (user.role) {
    case 'patient':
      return <PatientDashboard />;
    case 'doctor':
      return <DoctorDashboard />;
    case 'student':
      return <StudentDashboard />;
    default:
        // Redirect to a generic page or show an error if role is unknown
        router.push('/');
        return null;
  }
}
