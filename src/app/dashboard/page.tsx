import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">Welcome to Your Dashboard</h1>
        <p className="text-lg text-muted-foreground mt-2">Manage your health journey from one place.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>My Profile</CardTitle>
            <CardDescription>View and edit your personal information.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">Go to Profile</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Appointments</CardTitle>
            <CardDescription>Check your upcoming and past appointments.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">View Appointments</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Health Records</CardTitle>
            <CardDescription>Access and manage your medical reports.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">Manage Records</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
