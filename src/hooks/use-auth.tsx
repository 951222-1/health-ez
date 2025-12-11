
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

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      // Simulate non-logged-in state if Firebase isn't configured
      setUser(null);
      setLoading(false);
      console.warn("Firebase Auth not initialized. Running in simulated auth mode.");
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);
  
  const signOutUser = async () => {
    try {
      if (auth) {
        await firebaseSignOut();
      }
      // This will trigger the onAuthStateChanged listener to set user to null
      setUser(null); 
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
