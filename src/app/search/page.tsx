'use client';

import { useState, useMemo, useEffect } from 'react';
import { Doctor } from '@/lib/types';
import { fetchDoctors } from '@/lib/firebase/doctors';
import DoctorCard from '@/components/doctor-card';
import SearchForm from '@/components/search-form';
import { Skeleton } from '@/components/ui/skeleton';

export interface SearchFilters {
  symptom: string;
  specialty: string;
  location: string;
}

export default function SearchPage() {
  const [allDoctors, setAllDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<SearchFilters>({
    symptom: '',
    specialty: 'all',
    location: '',
  });
  
  useEffect(() => {
    async function loadDoctors() {
        setLoading(true);
        const doctors = await fetchDoctors();
        setAllDoctors(doctors);
        setLoading(false);
    }
    loadDoctors();
  }, [])

  const filteredDoctors = useMemo(() => {
    return allDoctors.filter((doctor) => {
      const specialtyMatch =
        filters.specialty === 'all' ||
        doctor.specialty.toLowerCase() === filters.specialty.toLowerCase();

      const locationMatch =
        filters.location === '' ||
        doctor.location.toLowerCase().includes(filters.location.toLowerCase());

      const symptomMatch =
        filters.symptom === '' ||
        doctor.specialty.toLowerCase().includes(filters.symptom.toLowerCase());

      return specialtyMatch && locationMatch && symptomMatch;
    });
  }, [filters, allDoctors]);

  return (
    <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">Find Your Doctor</h1>
        <div className="text-lg text-muted-foreground mt-2">Search for healthcare professionals by specialty, location, and more.</div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1">
          <div className="sticky top-20">
            <SearchForm onFiltersChange={setFilters} />
          </div>
        </aside>

        <main className="lg:col-span-3">
          {loading ? (
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="flex flex-col space-y-3">
                        <Skeleton className="h-48 w-full rounded-xl" />
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-3/4" />
                            <Skeleton className="h-4 w-1/2" />
                        </div>
                    </div>
                ))}
            </div>
          ) : filteredDoctors.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredDoctors.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 border-2 border-dashed rounded-lg">
              <h3 className="text-xl font-semibold">No Doctors Found</h3>
              <p className="text-muted-foreground mt-2">Try adjusting your search filters.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
