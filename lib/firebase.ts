import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: "visionaire-global.firebaseapp.com",
  projectId: "visionaire-global",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
