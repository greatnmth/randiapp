import {
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { calculateAge } from "../utils/calculateAge";
import { getBlockedUserIds } from "./safetyService";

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


  const blockedIds = await getBlockedUserIds();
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
    .filter((profile) => !decidedSet.has(profile.uid))
    .filter((profile) => !blockedIds.has(profile.uid));

  const filteredProfiles = profiles.filter((profile) => {
  

  
  const matchesMyInterest =
    currentUserProfile.interest === "both" ||
    profile.gender === currentUserProfile.interest;

  
  const matchesTheirInterest =
    profile.interest === "both" ||
    profile.interest === currentUserProfile.gender;

  if (!matchesMyInterest || !matchesTheirInterest) {
    return false;
  }

  
  if (
    !profile.birthDate ||
    !profile.preferences ||
    !currentUserProfile.birthDate ||
    !currentUserProfile.preferences
  ) {
    return false;
  }

  const myAge = calculateAge(
    currentUserProfile.birthDate
  );

  const profileAge = calculateAge(
    profile.birthDate
  );

  
  const matchesMyAgePreference =
    profileAge >= currentUserProfile.preferences.minAge &&
    profileAge <= currentUserProfile.preferences.maxAge;

  
  const matchesTheirAgePreference =
    myAge >= profile.preferences.minAge &&
    myAge <= profile.preferences.maxAge;

  if (!matchesMyAgePreference || !matchesTheirAgePreference) {
    return false;
  }

  
  const prefs = currentUserProfile.preferences;

  if (prefs.smoking === "never" && profile.smoking !== "never") {
    return false;
  }

  if (prefs.hasChildren === "yes" && profile.hasChildren !== "yes") {
    return false;
  }
  if (prefs.hasChildren === "no" && profile.hasChildren !== "no") {
    return false;
  }

  if (prefs.pets === "no_cats" && (!profile.pets || profile.pets.includes("cat"))) {
    return false;
  }
  if (prefs.pets === "no_dogs" && (!profile.pets || profile.pets.includes("dog"))) {
    return false;
  }

  return true;
});

  return filteredProfiles;
};