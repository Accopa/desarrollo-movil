import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCJToK1J3zbPi5_9Oi1NiRrqnFwQgAne-o",
  authDomain: "colegio-1795a.firebaseapp.com",
  projectId: "colegio-1795a",
  storageBucket: "colegio-1795a.firebasestorage.app",
  messagingSenderId: "490674851825",
  appId: "1:490674851825:web:3c9e53b2acd01993a73e50",
  measurementId: "G-L2DQ6FV9R9"
};

const app=initializeApp(firebaseConfig);
const auth=getAuth(app);
const db=getFirestore(app);

export { auth, db };

