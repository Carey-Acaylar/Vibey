// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore/lite";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB9PeCfH8_mxIBkK_x8EhUQ4CLQ1GGt3PA",
  authDomain: "vibey-c207c.firebaseapp.com",
  projectId: "vibey-c207c",
  storageBucket: "vibey-c207c.firebasestorage.app",
  messagingSenderId: "340847671299",
  appId: "1:340847671299:web:85c9b8473762909e92b636"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);