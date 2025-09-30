'use client';

import { useEffect, useState } from 'react';
import EmergencyServices from '@/components/emergency-services';
import MapPlaceholder from '@/components/map-placeholder';
import { Clinic } from '@/lib/types';
import { nearbyClinics } from '@/lib/data';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';


export default function EmergencyPage() {
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [coords, setCoords] = useState<{lat: number, lng: number} | null>(null);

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
          setCoords({lat: position.coords.latitude, lng: position.coords.longitude});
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

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">Emergency Services</h1>
        <div className="text-lg text-muted-foreground mt-2 max-w-3xl mx-auto">
          Find nearby hospitals and clinics for immediate care. If location access is denied, a default list for Bhopal is shown.
        </div>
      </div>
      
      {error && (
        <Alert variant="default" className="mb-8 bg-yellow-100 dark:bg-yellow-900 border-yellow-300 dark:border-yellow-700">
          <AlertTriangle className="h-4 w-4 text-yellow-600 dark:text-yellow-300" />
          <AlertTitle>Location Information</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="lg:order-2">
            <div className="sticky top-20">
                <MapPlaceholder lat={coords?.lat} lng={coords?.lng} />
            </div>
        </div>
        <div className="lg:order-1">
          {loading ? (
             <div className="grid md:grid-cols-2 gap-6">
                {[...Array(2)].map((_, i) => (
                <div key={i} className="flex flex-col space-y-3">
                    <Skeleton className="h-48 w-full rounded-xl" />
                    <div className="space-y-2">
                    <Skeleton className="h-4 w-[250px]" />
                    <Skeleton className="h-4 w-[200px]" />
                    </div>
                </div>
                ))}
            </div>
          ) : (
            <EmergencyServices clinics={clinics} />
          )}
        </div>
      </div>
    </div>
  );
}
