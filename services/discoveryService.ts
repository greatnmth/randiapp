import {
    collection,
    getDocs,
    query,
    where,
} from "firebase/firestore";

import { auth, db } from "../firebaseConfig";
import type { UserProfile } from "./userService";

export const fetchDiscoveryProfiles = async (): Promise<UserProfile[]> => {
  const currentUser = auth.currentUser;

  if (!currentUser) {
    return [];
  }

  const usersRef = collection(db, "users");

  const q = query(
    usersRef,
    where("profileCompleted", "==", true)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs
    .map((doc) => doc.data() as UserProfile)
    .filter((profile) => profile.uid !== currentUser.uid);
};