import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDd3-Y38_J9S8hTGLDEMim5yARDHpjMig0",
  authDomain: "productmanagement-73146.firebaseapp.com",
  projectId: "productmanagement-73146",
  storageBucket: "productmanagement-73146.firebasestorage.app",
  messagingSenderId: "254548796961",
  appId: "1:254548796961:web:ec219d4075a3783bf7a560",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
