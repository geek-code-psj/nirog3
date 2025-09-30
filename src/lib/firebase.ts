// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCLAso68nHyD7QF2rBK0lehA-o6a_8xc94",
  authDomain: "studio-699768348-27568.firebaseapp.com",
  projectId: "studio-699768348-27568",
  storageBucket: "studio-699768348-27568.appspot.com",
  messagingSenderId: "530101343299",
  appId: "1:530101343299:web:5e2e1c5ff65f47747eb0f6"
};


// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
