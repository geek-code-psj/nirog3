export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  location: string;
  languages: string[];
  rating: number;
  reviews: number;
  image: string;
}

export interface Clinic {
  id: string;
  name:string;
  type: 'PRIVATE' | 'GOVERNMENT';
  address: string;
  phone: string;
  services: string[];
}
