// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCI1lxViP8fuenEsMzsb3Q5qCyr8cYaPoU",
  authDomain: "progresspulse-smysc.firebaseapp.com",
  projectId: "progresspulse-smysc",
  storageBucket: "progresspulse-smysc.firebasestorage.app",
  messagingSenderId: "466040771004",
  appId: "1:466040771004:web:74fe5a599e9bb398461bb9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
