import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDW5GtYp0G4b6Vq3R34Ge4QlPwscABsJZw",
  authDomain: "soulmate-9d2e0.firebaseapp.com",
  projectId: "soulmate-9d2e0",
  storageBucket: "soulmate-9d2e0.firebasestorage.app",
  messagingSenderId: "366673275929",
  appId: "1:366673275929:web:39e4af3cb9bebcfe024e88",
  measurementId: "G-PBM99RX5QQ"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const storage = getStorage(app);
