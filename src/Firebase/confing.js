// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDN5I4uzgdVS4oVU_lq11HwNavhUfwwGZc",
    authDomain: "bienestaru-79acd.firebaseapp.com",
    projectId: "bienestaru-79acd",
    storageBucket: "bienestaru-79acd.firebasestorage.app",
    messagingSenderId: "943304454976",
    appId: "1:943304454976:web:761b5650b6cbda8b6600a5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);