// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAlOQtuLhUHZIb6xDjbXI_ec2Ah9UrRnWI",
  authDomain: "travel-app-e4e69.firebaseapp.com",
  projectId: "travel-app-e4e69",
  storageBucket: "travel-app-e4e69.firebasestorage.app",
  messagingSenderId: "762335697705",
  appId: "1:762335697705:web:6a1026c4b8546d514c7538",
  measurementId: "G-6ZCQLWR0HZ",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
// const analytics = getAnalytics(app);
