
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { GoogleAuthProvider, GithubAuthProvider } from "firebase/auth";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyAIvcelBeX0Ljc3b0XIAbSayLJ8Cv5wAVM",
  authDomain: "shop-shopr.firebaseapp.com",
  projectId: "shop-shopr",
  storageBucket: "shop-shopr.firebasestorage.app",
  messagingSenderId: "149158939866",
  appId: "1:149158939866:web:0aa5dcbb31735bab6329e3"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app); // Firestore
export const githubProvider =  new GithubAuthProvider();
