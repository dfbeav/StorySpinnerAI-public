// firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getFunctions, connectFunctionsEmulator } from "firebase/functions";


const firebaseConfig = {
  apiKey: "AIzaSyD_Lrs8mJ03zUWlk-4lZJdogWb2PPgxYw8",
  authDomain: "storyspinnerai-dev.firebaseapp.com",
  projectId: "storyspinnerai-dev",
  storageBucket: "storyspinnerai-dev.appspot.com",
  messagingSenderId: "544193868105",
  appId: "1:544193868105:web:a67dc9a2c1b4db93caea98",
  measurementId: "G-5CFCQYHBXE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

//Firestore
const db = getFirestore(app);

//User Authentication
const auth = getAuth(app);

//Cloud Functions
const functions = getFunctions(app);

if (process.env.FUNCTIONS_EMULATOR === "true" || process.env.FUNCTIONS_EMULATOR) {
  connectFunctionsEmulator(functions, "127.0.0.1", 5001);
  console.log("READY 📖")
}


export { app, db, auth, functions };