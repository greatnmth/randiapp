import {
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { auth, db } from "../firebaseConfig";
import { getMyDecidedUserIds } from "./likeService";
import {
  getUserById,
  type UserProfile,
} from "./userService";

export const fetchDiscoveryProfiles = async (): Promise<UserProfile[]> => {
  const currentUser = auth.currentUser;

  if (!currentUser) {
    return [];
  }

  const currentUserProfile =
    (await getUserById(currentUser.uid)) as UserProfile | null;

  if (!currentUserProfile) {
    return [];
  }

  console.log(
    "SAJÁT PROFIL:",
    currentUserProfile.fullName,
    currentUserProfile.gender,
    currentUserProfile.interest
  );

  const decidedUserIds = await getMyDecidedUserIds();
  const decidedSet = new Set(decidedUserIds);

  const usersRef = collection(db, "users");

  const q = query(
    usersRef,
    where("profileCompleted", "==", true)
  );

  const snapshot = await getDocs(q);

  const profiles = snapshot.docs
    .map((doc) => doc.data() as UserProfile)
    .filter((profile) => profile.uid !== currentUser.uid)
    .filter((profile) => !decidedSet.has(profile.uid));

  const filteredProfiles = profiles.filter((profile) => {
    const matchesMyInterest =
      currentUserProfile.interest === "both" ||
      profile.gender === currentUserProfile.interest;

    const matchesTheirInterest =
      profile.interest === "both" ||
      profile.interest === currentUserProfile.gender;

    console.log(
      "ELLENŐRZÉS:",
      profile.fullName,
      "| gender:",
      profile.gender,
      "| interest:",
      profile.interest,
      "| matchesMyInterest:",
      matchesMyInterest,
      "| matchesTheirInterest:",
      matchesTheirInterest
    );

    return matchesMyInterest && matchesTheirInterest;
  });

  return filteredProfiles;
};