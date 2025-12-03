// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import {getAuth} from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // firebase database
import { getStorage } from "firebase/storage"; // firebase storage

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDEloFOoxnhFOZuB7wi0_Kn9TiA0b6o6sU",
  authDomain: "authentication-2691a.firebaseapp.com",
  projectId: "authentication-2691a",
  storageBucket: "authentication-2691a.firebasestorage.app",
  messagingSenderId: "376061306156",
  appId: "1:376061306156:web:f832765afc9525c2b6f889",
  measurementId: "G-L1WP1MT4F1",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app)

// connected auth with firebase project
const auth = getAuth(app);

// connected db with firebase project
const db = getFirestore(app)

// connected storage with firebase project
const storage = getStorage(app)

export {app, auth , analytics , db , storage};




// ✦ initializeApp and getAuth are fundamental functions for setting up Firebase in your application.

//    1. `initializeApp(firebaseConfig)`: This is the very first step. It creates and initializes a Firebase app instance. You pass it your project's
//       specific Firebase configuration (API key, auth domain, project ID, etc.). Think of it as establishing the connection between your code and
//       your Firebase project in the cloud. You must call this before using any other Firebase service.

//    2. `getAuth(app)`: After you've initialized your app, you use this function to get the Authentication service instance for that app. You pass the
//       app object returned by initializeApp to it. This auth object is what you'll use to manage all your authentication tasks: creating users,
//       signing them in, signing them out, getting the current user's status, and so on.

//   In your lib/firebase.ts file, you are correctly calling initializeApp first and then passing its result to getAuth to set up the necessary
//   services for your application to use.