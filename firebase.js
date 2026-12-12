
 // 
  // Firebase App
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.3.0/firebase-app.js";

// Firebase Authentication
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  sendEmailVerification,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  updateProfile
} from "https://www.gstatic.com/firebasejs/13.3.0/firebase-auth.js";

// Cloud Firestore Database
import {
  getFirestore,
  doc,
  setDoc,
  getDoc
} from "https://www.gstatic.com/firebasejs/13.3.0/firebase-firestore.js";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyDXkSs8N4JH3kN8duPCPs3d8JCvKUeR6aQ",
  authDomain: "jafri-online-service-centre.firebaseapp.com",
  projectId: "jafri-online-service-centre",
  storageBucket: "jafri-online-service-centre.firebasestorage.app",
  messagingSenderId: "34665693727",
  appId: "1:346656937:web:aeecb6cf84a1f6a20b4b2a",
  measurementId: "G-1LQNST3JP7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Google Login Provider
const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({
  prompt: "select_account"
});

// Export Firebase Functions
export {
  app,
  auth,
  db,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  sendEmailVerification,
  GoogleAuthProvider,
  googleProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  updateProfile,
  doc,
  setDoc,
  getDoc
};
