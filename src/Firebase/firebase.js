import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyBQM7QaLgNv5Vol17TR7Uw_ADd6VGf1Qw0",
    authDomain: "duolingo-command-project.firebaseapp.com",
    projectId: "duolingo-command-project",
    storageBucket: "duolingo-command-project.firebasestorage.app",
    messagingSenderId: "94889041581",
    appId: "1:94889041581:web:c5b8ba673867bbb8eab024",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
