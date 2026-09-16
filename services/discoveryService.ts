import {
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { calculateAge } from "../utils/calculateAge";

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
  // ---------- NEMI PREFERENCIA ----------

  // Én keresem-e az ő nemét?
  const matchesMyInterest =
    currentUserProfile.interest === "both" ||
    profile.gender === currentUserProfile.interest;

  // Ő keresi-e az én nememet?
  const matchesTheirInterest =
    profile.interest === "both" ||
    profile.interest === currentUserProfile.gender;

  if (!matchesMyInterest || !matchesTheirInterest) {
    return false;
  }

  // ---------- ÉLETKOR ----------

  // Az új rendszerhez mindkét profilnak rendelkeznie kell
  // születési dátummal és preferenciákkal.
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

  // Ő megfelel-e az én korpreferenciámnak?
  const matchesMyAgePreference =
    profileAge >= currentUserProfile.preferences.minAge &&
    profileAge <= currentUserProfile.preferences.maxAge;

  // Én megfelelek-e az ő korpreferenciájának?
  const matchesTheirAgePreference =
    myAge >= profile.preferences.minAge &&
    myAge <= profile.preferences.maxAge;

  return (
    matchesMyAgePreference &&
    matchesTheirAgePreference
  );
});

  return filteredProfiles;
};