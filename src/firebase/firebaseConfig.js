import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Image wala code yahan paste karein
const firebaseConfig = {
 apiKey: "AIzaSyBLr4r6z7y-FsXtIuPFFYdqwOuXXQuuXqA",
  authDomain: "eventease-768fd.firebaseapp.com",
  projectId: "eventease-768fd",
  storageBucket: "eventease-768fd.firebasestorage.app",
  messagingSenderId: "148333634279",
  appId: "1:148333634279:web:f2f17be440b35551023842",
  measurementId: "G-LME3Q06D91"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
