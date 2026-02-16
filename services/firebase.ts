import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged, 
  updateProfile,
  User 
} from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBtzf7dP06MJF4Jkdpu2klpO51KD80jdO8",
  authDomain: "ailegaleducation.firebaseapp.com",
  projectId: "ailegaleducation",
  storageBucket: "ailegaleducation.firebasestorage.app",
  messagingSenderId: "245772638478",
  appId: "1:245772638478:web:09606ef92222ac4c6a5f5f",
  measurementId: "G-M1ZSDVR89E"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// Sign Up Function
export const registerWithEmail = async (email: string, password: string, name: string) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, {
      displayName: name
    });
    return userCredential.user;
  } catch (error) {
    console.error("Error registering:", error);
    throw error;
  }
};

// Sign In Function
export const loginWithEmail = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error) {
    console.error("Error logging in:", error);
    throw error;
  }
};

export const logout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Error signing out", error);
  }
};

export const subscribeToAuthChanges = (callback: (user: User | null) => void) => {
  return onAuthStateChanged(auth, callback);
};
