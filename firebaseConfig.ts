// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC6iD-vg5r1Ys-GdViFyR6V1eRduE2NPrc",
  authDomain: "randiapp-d334f.firebaseapp.com",
  projectId: "randiapp-d334f",
  storageBucket: "randiapp-d334f.firebasestorage.app",
  messagingSenderId: "47970546898",
  appId: "1:47970546898:web:9a6230fd53e8f23588a90b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);