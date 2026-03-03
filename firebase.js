// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAl6odasSozG5dV4hmI96q0wb3GEEkTqcU",
  authDomain: "todolist-3b000.firebaseapp.com",
  projectId: "todolist-3b000",
  storageBucket: "todolist-3b000.firebasestorage.app",
  messagingSenderId: "1072508571943",
  appId: "1:1072508571943:web:c0fd3d4c72fb40ad239902",
  measurementId: "G-TBM7B12PKC",
  databaseURL:
    "https://todolist-3b000-default-rtdb.europe-west1.firebasedatabase.app",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
// const analytics = getAnalytics(app);
