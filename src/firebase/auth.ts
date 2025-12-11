
import { 
    signInWithEmailAndPassword, 
    signInAnonymously as firebaseSignInAnonymously,
    signOut as firebaseSignOut
  } from 'firebase/auth';
import { auth } from './';


export const signInByEmail = (email: string, password: string) => {
    if (!auth) {
        console.warn("Firebase auth is not initialized. Simulating login.");
        return new Promise<void>(resolve => setTimeout(resolve, 1000));
    }
    return signInWithEmailAndPassword(auth, email, password);
}

export const signInAnonymously = () => {
    if (!auth) {
        console.warn("Firebase auth is not initialized. Simulating anonymous login.");
        return new Promise<void>(resolve => setTimeout(resolve, 1000));
    }
    return firebaseSignInAnonymously(auth);
}

export const signOut = () => {
    if (!auth) {
        console.warn("Firebase auth is not initialized. Simulating logout.");
        return Promise.resolve();
    }
    return firebaseSignOut(auth);
}
