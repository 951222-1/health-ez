"use client";

import React, { useState, useEffect, useContext, createContext, ReactNode } from 'react';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { auth } from '@/firebase'; 
import { signOut as firebaseSignOut } from '@/firebase/auth';

interface AuthContextType {
  user: FirebaseUser | null;
  loading: boolean;
  signOutUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // If auth is not initialized (local dev without config), enter a simulated logged-out state.
    if (!auth) {
      setUser(null);
      setLoading(false);
      console.warn("Firebase Auth not initialized. Running in simulated auth mode.");
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);
  
  const signOutUser = async () => {
    try {
      if (auth) {
        await firebaseSignOut();
      }
      setUser(null); // Explicitly set user to null on sign out
    } catch(error) {
      console.error("Error signing out: ", error);
    }
  }

  const value = { user, loading, signOutUser };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    // This provides a fallback for local development without a Firebase config.
    // It prevents the app from crashing.
    if (process.env.NODE_ENV === 'development') {
      console.warn("useAuth is used outside of AuthProvider, returning a mock value for development.");
      return {
        user: null,
        loading: false,
        signOutUser: async () => { console.log("Simulated sign out"); }
      };
    }
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
