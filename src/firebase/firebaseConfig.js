// Import Firebase core
import { initializeApp } from "firebase/app";

// Import Firestore
import { getFirestore } from "firebase/firestore";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyByQSo42BWtFRQX3ZvWThFOufG9yeWOoc0",
  authDomain: "contactflow-798ff.firebaseapp.com",
  projectId: "contactflow-798ff",
  storageBucket: "contactflow-798ff.firebasestorage.app",
  messagingSenderId: "55859301732",
  appId: "1:55859301732:web:67f9583125e1de4fdabe71"
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Initialize Firestore and EXPORT it
export const db = getFirestore(app);
