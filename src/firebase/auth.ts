
import { 
    signInWithEmailAndPassword, 
    signInAnonymously as firebaseSignInAnonymously, 
  } from 'firebase/auth';
import { auth } from './';

export const signInByEmail = (email: string, password: string) => {
    return signInWithEmailAndPassword(auth, email, password);
}

export const signInAnonymously = () => {
    return firebaseSignInAnonymously(auth);
}
