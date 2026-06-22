import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBjAszupOwN_wE36aD5JrxV3b6cwaS4IgE",
  authDomain: "project-im-e1d62.firebaseapp.com",
  projectId: "project-im-e1d62",
  storageBucket: "project-im-e1d62.firebasestorage.app",
  messagingSenderId: "519274617166",
  appId: "1:519274617166:web:d02d6a3a4ec6980543261f"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

window.db = db;