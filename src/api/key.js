// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBV_DUaeR4Gsbl0QuxLu5y0gvLnGKLbYwE",
  authDomain: "projetox-98386.firebaseapp.com",
  projectId: "projetox-98386",
  storageBucket: "projetox-98386.firebasestorage.app",
  messagingSenderId: "60406355465",
  appId: "1:60406355465:web:90917333b3dea375facad8",
  measurementId: "G-43JK5Z00RK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);