'use client';

import { useEffect, useState } from 'react';
import { Clinic } from '@/lib/types';
import { nearbyClinics } from '@/lib/data';
import ClinicCard from './clinic-card';
import { Skeleton } from './ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { AlertTriangle } from 'lucide-react';

export default function EmergencyServices() {
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBhopalData = async () => {
      try {
        const response = await fetch('/data/bhopal-clinics.json');
        if (!response.ok) {
          throw new Error('Failed to load fallback data');
        }
        const data: Clinic[] = await response.json();
        setClinics(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
      }
    };

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // In a real app, you would use position.coords.latitude and position.coords.longitude
          // to query an API for nearby clinics. Here, we'll just use mock "nearby" data.
          setClinics(nearbyClinics);
          setLoading(false);
        },
        (error) => {
          setError('Location access denied. Showing default list for Bhopal.');
          fetchBhopalData();
        }
      );
    } else {
      setError('Geolocation is not supported by your browser. Showing default list for Bhopal.');
      fetchBhopalData();
    }
  }, []);

  if (loading) {
    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex flex-col space-y-3">
            <Skeleton className="h-[125px] w-full rounded-xl" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-[250px]" />
              <Skeleton className="h-4 w-[200px]" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      {error && (
        <Alert variant="default" className="mb-8 bg-yellow-100 dark:bg-yellow-900 border-yellow-300 dark:border-yellow-700">
          <AlertTriangle className="h-4 w-4 text-yellow-600 dark:text-yellow-300" />
          <AlertTitle>Location Information</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {clinics.map((clinic) => (
          <ClinicCard key={clinic.id} clinic={clinic} />
        ))}
      </div>
    </div>
  );
}
