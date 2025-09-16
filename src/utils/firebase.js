import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyAT2pFEu-0OsLAnG36H_mQkacWjpdEJ1Qk",
    authDomain: "portfolio-app-f3eef.firebaseapp.com",
    projectId: "portfolio-app-f3eef",
    storageBucket: "portfolio-app-f3eef.firebasestorage.app",
    messagingSenderId: "389348736595",
    appId: "1:389348736595:web:3a2259f0967793a87010a6"
}

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

