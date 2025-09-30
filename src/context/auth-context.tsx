'use client';

import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User as FirebaseAuthUser } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useAuthState } from 'react-firebase-hooks/auth';

interface User {
  uid: string;
  name: string | null;
  email: string | null;
  role: 'patient' | 'doctor' | 'student' | 'admin';
}

interface AuthContextType {
  user: User | null;
  firebaseUser: FirebaseAuthUser | null | undefined;
  isAuthenticated: boolean;
  loading: boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// TODO: In a real app, the user role would come from a database (e.g., Firestore)
// based on the user's UID. For this demo, we'll assign a role based on email.
const getRoleFromEmail = (email: string | null): User['role'] => {
    if (!email) return 'patient';
    if (email.includes('doctor')) return 'doctor';
    if (email.includes('student')) return 'student';
    if (email.includes('admin')) return 'admin';
    return 'patient';
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [firebaseUser, loading, error] = useAuthState(auth);
  const router = useRouter();

  useEffect(() => {
    if (firebaseUser) {
      const appUser: User = {
        uid: firebaseUser.uid,
        name: firebaseUser.displayName || firebaseUser.email,
        email: firebaseUser.email,
        role: getRoleFromEmail(firebaseUser.email)
      };
      setUser(appUser);
    } else {
      setUser(null);
    }
  }, [firebaseUser]);

  const logout = async () => {
    await auth.signOut();
    setUser(null);
    router.push('/');
  };

  return (
    <AuthContext.Provider value={{ user, firebaseUser, isAuthenticated: !!user, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
