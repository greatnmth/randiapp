import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebaseConfig";

export type Gender = "male" | "female" | "other";
export type Interest = "male" | "female" | "both";
export type RelationshipGoal = "long_term" | "short_term" | "open_to_anything" | "friends";
export type Frequency = "never" | "sometimes" | "regularly";
export type ChildrenPreference = "yes" | "no" | "maybe";
export type PetType = "dog" | "cat" | "other";

export type UserPreferences = {
  minAge: number;
  maxAge: number;
  maxDistance?: number;
  smoking?: "any" | "never";
  hasChildren?: "any" | "yes" | "no";
  pets?: "any" | "no_cats" | "no_dogs";
};

export type UserProfile = {
  uid: string;
  fullName: string;
  birthDate: string;
  gender: Gender;
  interest: Interest;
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
  preferences: UserPreferences;
  profileCompleted: boolean;
  createdAt: Date;
};

export const getUserProfile = async (uid: string): Promise<boolean> => {
  const docSnap = await getDoc(doc(db, "users", uid));
  return docSnap.exists();
};

export const saveUserProfile = async (profile: UserProfile): Promise<void> => {
  await setDoc(doc(db, "users", profile.uid), profile);
};

export const getUserById = async (uid: string): Promise<UserProfile | null> => {
  const docSnap = await getDoc(doc(db, "users", uid));
  return docSnap.exists() ? (docSnap.data() as UserProfile) : null;
};

// Csak a szerkeszthető mezők módosíthatók ezen az útvonalon.
// A uid, createdAt és profileCompleted nem írható felül.
export type EditableProfileFields = Pick<
  UserProfile,
  | "fullName"
  | "bio"
  | "city"
  | "height"
  | "relationshipGoal"
  | "smoking"
  | "drinking"
  | "hasChildren"
  | "wantsChildren"
  | "pets"
  | "education"
  | "job"
  | "interests"
>;

export const updateUserProfile = async (
  uid: string,
  changes: Partial<EditableProfileFields>
): Promise<void> => {
  if (!uid) throw new Error("Hiányzó felhasználói azonosító.");
  // A Firestore nem fogad el undefined értékeket alapbeállításokkal.
  // Az opcionális, kiürített mezőket null-ra állítjuk.
  const cleaned = Object.fromEntries(
    Object.entries(changes).map(([key, value]) => [key, value === undefined ? null : value])
  );
  if (Object.keys(cleaned).length === 0) return;
  await updateDoc(doc(db, "users", uid), cleaned);
};

export const updateUserPhotos = async (
  uid: string,
  photoUrls: string[]
): Promise<void> => {
  if (!uid) throw new Error("Hiányzó felhasználói azonosító.");
  if (photoUrls.length < 1 || photoUrls.length > 8) {
    throw new Error("Legalább 1, legfeljebb 8 profilkép szükséges.");
  }
  await updateDoc(doc(db, "users", uid), { profileImageUrl: photoUrls });
};

export const updateUserSearchPreferences = async (
  uid: string,
  interest: Interest,
  preferences: UserPreferences
): Promise<void> => {
  if (!uid) throw new Error("Hiányzó felhasználói azonosító.");
  if (!Number.isInteger(preferences.minAge) || !Number.isInteger(preferences.maxAge) ||
      preferences.minAge < 18 || preferences.maxAge > 100 ||
      preferences.minAge > preferences.maxAge) {
    throw new Error("Érvénytelen életkorhatárok.");
  }
  await updateDoc(doc(db, "users", uid), { interest, preferences });
};
