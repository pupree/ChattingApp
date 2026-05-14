// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA75ksGh7ILAw_eImtRT0WZRaE7LC_Q7Ws",
  authDomain: "firstproject-b70ba.firebaseapp.com",
  databaseURL: "https://firstproject-b70ba-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "firstproject-b70ba",
  storageBucket: "firstproject-b70ba.appspot.com",
  messagingSenderId: "344218392710",
  appId: "1:344218392710:web:2ad6a32cbbe28dd0729907"
};

// Initialize Firebase
export const DbApp = initializeApp(firebaseConfig);
 