import type { Doctor, Clinic } from '@/lib/types';

export const doctors: Doctor[] = [
  {
    id: 'doc-1',
    name: 'Dr. Anjali Sharma',
    specialty: 'Cardiologist',
    location: 'Delhi, India',
    languages: ['English', 'Hindi'],
    rating: 4.9,
    reviews: 182,
    image: 'doc-1',
    isVerified: true,
  },
  {
    id: 'doc-2',
    name: 'Dr. Rajesh Gupta',
    specialty: 'Dermatologist',
    location: 'Mumbai, India',
    languages: ['English', 'Hindi', 'Marathi'],
    rating: 4.8,
    reviews: 215,
    image: 'doc-2',
    isVerified: true,
  },
  {
    id: 'doc-3',
    name: 'Dr. Priya Singh',
    specialty: 'Pediatrician',
    location: 'Chennai, India',
    languages: ['English', 'Tamil'],
    rating: 4.9,
    reviews: 310,
    image: 'doc-3',
    isVerified: false,
  },
  {
    id: 'doc-4',
    name: 'Dr. Sameer Khan',
    specialty: 'General Physician',
    location: 'Bangalore, India',
    languages: ['English', 'Hindi', 'Kannada'],
    rating: 4.7,
    reviews: 450,
    image: 'doc-4',
    isVerified: true,
  },
  {
    id: 'doc-5',
    name: 'Dr. Meera Reddy',
    specialty: 'Gynecologist',
    location: 'Hyderabad, India',
    languages: ['English', 'Telugu'],
    rating: 4.8,
    reviews: 280,
    image: 'doc-5',
    isVerified: false,
  },
  {
    id: 'doc-6',
    name: 'Dr. Vikram Patel',
    specialty: 'Orthopedic Surgeon',
    location: 'Ahmedabad, India',
    languages: ['English', 'Hindi', 'Gujarati'],
    rating: 4.9,
    reviews: 190,
    image: 'doc-6',
    isVerified: true,
  },
];


export const nearbyClinics: Clinic[] = [
    {
        "id": "nearby-1",
        "name": "City General Hospital",
        "type": "PRIVATE",
        "address": "123 Health St, Your City",
        "phone": "(123) 456-7890",
        "services": ["24/7 Emergency", "Cardiology", "General Surgery"]
    },
    {
        "id": "nearby-2",
        "name": "Community Care Clinic",
        "type": "GOVERNMENT",
        "address": "456 Wellness Ave, Your City",
        "phone": "(123) 456-7891",
        "services": ["Pediatrics", "Family Medicine", "Vaccinations"]
    },
     {
        "id": "nearby-3",
        "name": "Sunrise Urgent Care",
        "type": "PRIVATE",
        "address": "789 Cure Blvd, Your City",
        "phone": "(123) 456-7892",
        "services": ["Urgent Care", "Minor Injuries", "Diagnostics"]
    }
];
