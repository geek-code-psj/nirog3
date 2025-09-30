export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  location: string;
  languages: string[];
  rating: number;
  reviews: number;
  image: string; // Corresponds to an ID in placeholder-images.json
  isVerified?: boolean;
}

export interface Clinic {
  id: string;
  name:string;
  type: 'PRIVATE' | 'GOVERNMENT';
  address: string;
  phone: string;
  services: string[];
}

export interface MedicalRecord {
  id: string;
  title: string;
  type: 'pdf' | 'image';
  date: string;
  tags: string[];
  fileUrl: string;
  storagePath: string;
  sharedWith: string[]; // doctor ids
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface LearningContent {
    id: string;
    title: string;
    type: 'video' | 'pdf' | 'quiz';
    thumbnail: string;
    duration?: string; // for videos
    pages?: number; // for pdfs
    questions?: number; // for quizzes
    progress: number;
}

export interface MCQ {
    question: string;
    options: string[];
    correctAnswer: number;
}

export interface UserProfile {
    uid: string;
    name: string;
    email: string;
    role: 'patient' | 'doctor' | 'student' | 'admin';
}

export interface Booking {
  id: string;
  patientId: string;
  doctorId: string;
  date: string; // ISO string
  slot: string; // e.g. "10:30"
  status: 'confirmed' | 'cancelled';
  createdAt: any; // Firestore Timestamp
}
