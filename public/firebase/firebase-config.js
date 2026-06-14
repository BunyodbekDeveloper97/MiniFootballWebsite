import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyDk7oJxM1mX8xWRoRfhKsNQOBjBDMaSOxE",
  authDomain: "suwonfootballfederation.firebaseapp.com",
  projectId: "suwonfootballfederation",
  storageBucket: "suwonfootballfederation.firebasestorage.app",
  messagingSenderId: "674558128680",
  appId: "1:674558128680:web:03b7dbf2d7f78951c4bb1d",
  measurementId: "G-MVFKN80EF7",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
