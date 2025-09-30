'use client';

import { Clinic } from '@/lib/types';
import ClinicCard from './clinic-card';

interface EmergencyServicesProps {
  clinics: Clinic[];
}

export default function EmergencyServices({clinics}: EmergencyServicesProps) {

  return (
      <div className="grid md:grid-cols-2 gap-6">
        {clinics.map((clinic) => (
          <ClinicCard key={clinic.id} clinic={clinic} />
        ))}
      </div>
  );
}
