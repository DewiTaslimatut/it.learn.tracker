// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBkLnOEfjAc1VS86pg0T5aaCaxLZc1rNwc",
  authDomain: "it-learn-tracker.firebaseapp.com",
  projectId: "it-learn-tracker",
  storageBucket: "it-learn-tracker.firebasestorage.app",
  messagingSenderId: "1072270774774",
  appId: "1:1072270774774:web:315dccd9d5e80b69dd37d7",
  measurementId: "G-64PV24YC4X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;