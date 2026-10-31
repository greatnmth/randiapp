
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";

import {
  getAuth,
  getReactNativePersistence,
  initializeAuth,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { Platform } from "react-native";

const firebaseConfig = {
  apiKey: "AIzaSyC6iD-vg5r1Ys-GdViFyR6V1eRduE2NPrc",
  authDomain: "randiapp-d334f.firebaseapp.com",
  projectId: "randiapp-d334f",
  storageBucket: "randiapp-d334f.firebasestorage.app",
  messagingSenderId: "47970546898",
  appId: "1:47970546898:web:9a6230fd53e8f23588a90b",
};

export const app = initializeApp(firebaseConfig);

export const auth =
  Platform.OS === "web"
    ? getAuth(app)
    : initializeAuth(app, {
        persistence: getReactNativePersistence(ReactNativeAsyncStorage),
      });

export const db = getFirestore(app);
export const storage = getStorage(app);
