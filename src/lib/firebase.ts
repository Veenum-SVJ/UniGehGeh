// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA65mWX-SrA-UHI6cf_zA7Is1eBTKO2nVo",
  authDomain: "gehgeh-1dd2e.firebaseapp.com",
  projectId: "gehgeh-1dd2e",
  storageBucket: "gehgeh-1dd2e.appspot.com",
  messagingSenderId: "467130317841",
  appId: "1:467130317841:web:fb0884e458c8f5cddf05b0",
  measurementId: "G-WP4C1KVD1G"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const storage = getStorage(app);
export const db = getFirestore(app);

// Initialize Analytics if running in a browser environment
if (typeof window !== 'undefined') {
  getAnalytics(app);
}
