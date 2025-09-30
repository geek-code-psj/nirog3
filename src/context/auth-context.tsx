'use client';

import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User as FirebaseAuthUser } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { useAuthState } from 'react-firebase-hooks/auth';
import { doc, getDoc } from 'firebase/firestore';
import { UserProfile } from '@/lib/types';


interface AuthContextType {
  user: UserProfile | null;
  firebaseUser: FirebaseAuthUser | null | undefined;
  isAuthenticated: boolean;
  loading: boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [firebaseUser, loading, error] = useAuthState(auth);
  const router = useRouter();

  useEffect(() => {
    const fetchUserProfile = async (firebaseUser: FirebaseAuthUser) => {
        try {
            const userDocRef = doc(db, 'users', firebaseUser.uid);
            const userDocSnap = await getDoc(userDocRef);
            if (userDocSnap.exists()) {
                setUser(userDocSnap.data() as UserProfile);
            } else {
                // This might happen if user document creation fails after signup.
                // For now, we can create a temporary profile or log them out.
                console.error("No user profile found in Firestore for UID:", firebaseUser.uid);
                setUser({
                  uid: firebaseUser.uid,
                  name: firebaseUser.displayName || 'Anonymous',
                  email: firebaseUser.email || '',
                  role: 'patient' // default fallback
                });
            }
        } catch (e) {
            console.error("Error fetching user profile:", e);
            setUser(null);
        }
    }

    if (firebaseUser) {
      fetchUserProfile(firebaseUser);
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
