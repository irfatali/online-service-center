
// Firebase setup
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.3.0/firebase-app.js";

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

// IMPORTANT:
// Firebase Console se apne Web App ki exact configuration use karein.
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
const googleProvider = new GoogleAuthProvider();

// Google account selection
googleProvider.setCustomParameters({
  prompt: "select_account"
});

// Export functions for Login, Register and other pages
export {
  app,
  auth,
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
  updateProfile
};
