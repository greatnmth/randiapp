import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../firebaseConfig";

export const getUserProfile = async (uid: string) => {
  const docSnap = await getDoc(doc(db, "users", uid));
  return docSnap.exists();
};
export type UserProfile = {
  uid: string;
  fullName: string;
  age: number;
  gender: "male" | "female" | "other";
  interest: "male" | "female" | "both";
  profileImageUrl: string[];
  profileCompleted: boolean;
  createdAt: Date;
};

export const saveUserProfile = async (profile: UserProfile) => {
  await setDoc(doc(db, "users", profile.uid), profile);
};

export const getUserById = async (uid: string) => {
  const docSnap = await getDoc(doc(db, "users", uid));
  return docSnap.exists() ? docSnap.data() : null;
};