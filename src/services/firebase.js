// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyCxdTpqP7zFize53mhkXYdFtudx1psqCp4",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "nutricare-21bd3.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "nutricare-21bd3",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "nutricare-21bd3.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "993862428588",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:993862428588:web:ba3b2ad1dc4d54dce3bc09",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-5GEZZR4KC3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;