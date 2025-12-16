// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyC0_fI3OKB043ifjLS036XZbctkfgyqp4o",
  authDomain: "mimo-team-6c3b2.firebaseapp.com",
  databaseURL: "https://mimo-team-6c3b2-default-rtdb.firebaseio.com",
  projectId: "mimo-team-6c3b2",
  storageBucket: "mimo-team-6c3b2.firebasestorage.app",
  messagingSenderId: "55538660252",
  appId: "1:55538660252:web:d50597ca7ac359bea50e59",
  measurementId: "G-LP9LDGE6GK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };