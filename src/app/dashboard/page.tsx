'use client';

import { useAuth } from '@/context/auth-context';
import PatientDashboard from './patient/page';
import DoctorDashboard from './doctor/page';
import StudentDashboard from './student/page';
import AdminDashboard from './admin/page';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Loader2 } from 'lucide-react';

export default function DashboardPage() {
  const { user, isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/auth');
    }
  }, [isAuthenticated, loading, router]);

  if (loading || !user) {
    return (
        <div className="container mx-auto px-4 py-8 md:py-12 flex justify-center items-center h-[50vh]">
            <Card>
                <CardHeader>
                    <CardTitle className='flex items-center gap-2'><Loader2 className="animate-spin" /> Loading Dashboard...</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Please wait while we load your information.</p>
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
    case 'admin':
      return <AdminDashboard />;
    default:
        // Fallback for any other case or if role is not defined
        return <PatientDashboard />;
  }
}
