import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../firebaseConfig";

// ---------- TÍPUSOK ----------

export type Gender = "male" | "female" | "other";

export type Interest = "male" | "female" | "both";

export type RelationshipGoal =
  | "long_term"
  | "short_term"
  | "open_to_anything"
  | "friends";

export type Frequency =
  | "never"
  | "sometimes"
  | "regularly";

export type ChildrenPreference =
  | "yes"
  | "no"
  | "maybe";

export type PetType =
  | "dog"
  | "cat"
  | "other";

export type UserPreferences = {
  minAge: number;
  maxAge: number;

  maxDistance?: number;

  smoking?: "any" | "never";
  hasChildren?: "any" | "yes" | "no";
  pets?: "any" | "no_cats" | "no_dogs";
};

export type UserProfile = {
  // Azonosító
  uid: string;

  // Alapadatok
  fullName: string;
  birthDate: string;
  gender: Gender;
  interest: Interest;

  // Profil
  bio: string;
  profileImageUrl: string[];

  city?: string;
  height?: number;

  relationshipGoal?: RelationshipGoal;

  smoking?: Frequency;
  drinking?: Frequency;

  hasChildren?: "yes" | "no";
  wantsChildren?: ChildrenPreference;

  pets?: PetType[];

  education?: string;
  job?: string;

  interests?: string[];

  // Keresési preferenciák
  preferences: UserPreferences;

  // Rendszeradatok
  profileCompleted: boolean;
  createdAt: Date;
};

// ---------- FIRESTORE ----------

export const getUserProfile = async (
  uid: string
): Promise<boolean> => {
  const docSnap = await getDoc(doc(db, "users", uid));

  return docSnap.exists();
};

export const saveUserProfile = async (
  profile: UserProfile
): Promise<void> => {
  await setDoc(doc(db, "users", profile.uid), profile);
};

export const getUserById = async (
  uid: string
): Promise<UserProfile | null> => {
  const docSnap = await getDoc(doc(db, "users", uid));

  if (!docSnap.exists()) {
    return null;
  }

  return docSnap.data() as UserProfile;
};