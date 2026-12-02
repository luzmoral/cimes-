// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDSEtIdjYGNMCfpWZa4s4Wujnz7FDaHYFs",
  authDomain: "hojas-de-ruta-fdb04.firebaseapp.com",
  databaseURL: "https://hojas-de-ruta-fdb04-default-rtdb.firebaseio.com",
  projectId: "hojas-de-ruta-fdb04",
  storageBucket: "hojas-de-ruta-fdb04.firebasestorage.app",
  messagingSenderId: "688172866655",
  appId: "1:688172866655:web:0aad7a43511788b0ddcfea",
  measurementId: "G-SKS48G5FJ0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const database = getDatabase(app);