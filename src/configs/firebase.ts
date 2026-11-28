import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDWm6DL9Hgnt8mfBJ3-JDwmtjVIygSbhOQ",
  authDomain: "rizky-f58d2.firebaseapp.com",
  projectId: "rizky-f58d2",
  storageBucket: "rizky-f58d2.firebasestorage.app",
  messagingSenderId: "351516198747",
  appId: "1:351516198747:web:5083aec51b4e189916fc7e",
  measurementId: "G-JP35FFLJGF"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const auth = getAuth(app);