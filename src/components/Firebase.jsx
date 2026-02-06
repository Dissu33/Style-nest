// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDN3h1xsHRubFrTXnadETxZypkS6fvW3bw",
  authDomain: "stylenest-c143f.firebaseapp.com",
  projectId: "stylenest-c143f",
  storageBucket: "stylenest-c143f.firebasestorage.app",
  messagingSenderId: "93259123873",
  appId: "1:93259123873:web:46929470a948ee4c4374e0",
  measurementId: "G-GH06V04625"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);