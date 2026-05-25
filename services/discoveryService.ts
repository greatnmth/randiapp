import {
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { auth, db } from "../firebaseConfig";
import { getMyDecidedUserIds } from "./likeService";
import type { UserProfile } from "./userService";

export const fetchDiscoveryProfiles = async (): Promise<UserProfile[]> => {
  const currentUser = auth.currentUser;

  if (!currentUser) {
    return [];
  }

  const decidedUserIds = await getMyDecidedUserIds();
  const decidedSet = new Set(decidedUserIds);

  const usersRef = collection(db, "users");

  const q = query(
    usersRef,
    where("profileCompleted", "==", true)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs
    .map((doc) => doc.data() as UserProfile)
    .filter((profile) => profile.uid !== currentUser.uid)
    .filter((profile) => !decidedSet.has(profile.uid));
};