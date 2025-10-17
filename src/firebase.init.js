// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD_qQqQ7TgA5y_RPkkoIn7G8fceGM4IZGk",
  authDomain: "fir-practice-30bc5.firebaseapp.com",
  projectId: "fir-practice-30bc5",
  storageBucket: "fir-practice-30bc5.firebasestorage.app",
  messagingSenderId: "293539997251",
  appId: "1:293539997251:web:371b41cb58f16cbf4d56f6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app)

