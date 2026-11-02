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

  if (!matchesMyAgePreference || !matchesTheirAgePreference) {
    return false;
  }

  // Az alábbi feltételek csak a saját keresési preferenciáimat
  // érvényesítik a másik profilján. A hiányzó adat szigorú
  // szűrő esetén nem tekinthető automatikusan egyezésnek.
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