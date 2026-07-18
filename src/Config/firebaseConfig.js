import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD4VgY3lRLhVQaJFvaY8ZkPXouUDDYf2_8",
  authDomain: "batch-5-8eac5.firebaseapp.com",
  projectId: "batch-5-8eac5",
  storageBucket: "batch-5-8eac5.firebasestorage.app",
  messagingSenderId: "789032679176",
  appId: "1:789032679176:web:6ece11f55a6f8208c05ebd"
};

// Initialize Firebase
export  const app = initializeApp(firebaseConfig);
export  const auth = getAuth(app)
export  const db = getFirestore(app);

