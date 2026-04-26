import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebaseConfig";

export const getUserProfile = async (uid: string) => {
  const docSnap = await getDoc(doc(db, "users", uid));
  return docSnap.exists();
};