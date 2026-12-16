// Paste your own Firebase web-app config here (Firebase console > Project settings > Your apps).
// This file is shared by photography.html and photo-admin.html.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyD_TxfHvCnT0c00_3sbjnNkc7s93EYjBII",
    authDomain: "turito-875f8.firebaseapp.com",
  projectId: "turito-875f8",
  appId: "1:1067621356317:web:c6d094351239cfa4b447f4"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);