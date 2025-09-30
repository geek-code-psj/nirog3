import { Clinic } from '@/lib/types';
import ClinicCard from './clinic-card';

interface NearbyListProps {
  clinics: Clinic[];
}

export default function NearbyList({ clinics }: NearbyListProps) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {clinics.map((clinic) => (
        <ClinicCard key={clinic.id} clinic={clinic} />
      ))}
    </div>
  );
}
