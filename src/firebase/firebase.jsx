// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyByysokcdKgu-o04v9C0dMQXBHSqZF1vog",
  authDomain: "library-c8520.firebaseapp.com",
  projectId: "library-c8520",
  storageBucket: "library-c8520.firebasestorage.app",
  messagingSenderId: "284981640057",
  appId: "1:284981640057:web:7454728c1c5e03599d0da8",
  measurementId: "G-8DEJGHHTPF",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);