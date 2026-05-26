import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "projetox-98386.firebaseapp.com",
  projectId: "projetox-98386",
  storageBucket: "projetox-98386.firebasestorage.app",
  messagingSenderId: "60406355465",
  appId: "1:60406355465:web:90917333b3dea375facad8",
  measurementId: "G-43JK5Z00RK"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { app, db };