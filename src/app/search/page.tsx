'use client';

import { useState, useMemo } from 'react';
import { Doctor } from '@/lib/types';
import { doctors as allDoctors } from '@/lib/data';
import DoctorCard from '@/components/doctor-card';
import SearchForm from '@/components/search-form';

export interface SearchFilters {
  symptom: string;
  specialty: string;
  location: string;
}

export default function SearchPage() {
  const [filters, setFilters] = useState<SearchFilters>({
    symptom: '',
    specialty: 'all',
    location: '',
  });

  const filteredDoctors = useMemo(() => {
    return allDoctors.filter((doctor) => {
      const specialtyMatch =
        filters.specialty === 'all' ||
        doctor.specialty.toLowerCase() === filters.specialty.toLowerCase();

      const locationMatch =
        filters.location === '' ||
        doctor.location.toLowerCase().includes(filters.location.toLowerCase());

      // Symptom search is complex and would typically involve a more advanced backend search.
      // Here, we simulate it by checking if the symptom appears in the specialty.
      const symptomMatch =
        filters.symptom === '' ||
        doctor.specialty.toLowerCase().includes(filters.symptom.toLowerCase());

      return specialtyMatch && locationMatch && symptomMatch;
    });
  }, [filters]);

  return (
    <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">Find Your Doctor</h1>
        <p className="text-lg text-muted-foreground mt-2">Search for healthcare professionals by specialty, location, and more.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1">
          <div className="sticky top-20">
            <SearchForm onFiltersChange={setFilters} />
          </div>
        </aside>

        <main className="lg:col-span-3">
          {filteredDoctors.length > 0 ? (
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
