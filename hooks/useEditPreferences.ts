import { useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { Alert } from "react-native";
import { auth } from "../firebaseConfig";
import {
  getUserById,
  updateUserSearchPreferences,
  type Interest,
  type UserPreferences,
} from "../services/userService";

export function useEditPreferences() {
  const router = useRouter();
  const [interest, setInterest] = useState<Interest>("both");
  const [minAge, setMinAge] = useState("18");
  const [maxAge, setMaxAge] = useState("35");
  const [existingPreferences, setExistingPreferences] = useState<UserPreferences>({ minAge: 18, maxAge: 35 });
  const [smoking, setSmoking] = useState<NonNullable<UserPreferences["smoking"]>>("any");
  const [hasChildren, setHasChildren] = useState<NonNullable<UserPreferences["hasChildren"]>>("any");
  const [pets, setPets] = useState<NonNullable<UserPreferences["pets"]>>("any");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    const uid = auth.currentUser?.uid;
    if (!uid) {
      Alert.alert("Bejelentkezés szükséges", "Jelentkezz be a profilod szerkesztéséhez.");
      router.back();
      return;
    }
    try {
      setLoading(true);
      const profile = await getUserById(uid);
      if (!profile) throw new Error("A felhasználói profil nem található.");
      setInterest(profile.interest);
      const prefs = profile.preferences ?? { minAge: 18, maxAge: 35 };
      setExistingPreferences(prefs);
      setMinAge(String(prefs.minAge));
      setMaxAge(String(prefs.maxAge));
      setSmoking(prefs.smoking ?? "any");
      setHasChildren(prefs.hasChildren ?? "any");
      setPets(prefs.pets ?? "any");
    } catch (error) {
      Alert.alert("Betöltési hiba", error instanceof Error ? error.message : "Nem sikerült betölteni az adatokat.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => { void load(); }, [load]);

  const save = async () => {
    if (saving) return;
    const uid = auth.currentUser?.uid;
    if (!uid) { Alert.alert("Hiba", "Nincs bejelentkezett felhasználó."); return; }
    const min = Number(minAge.trim());
    const max = Number(maxAge.trim());
    if (!/^\d+$/.test(minAge.trim()) || !/^\d+$/.test(maxAge.trim()) ||
        !Number.isInteger(min) || !Number.isInteger(max) ||
        min < 18 || max > 100 || min > max) {
      Alert.alert("Érvénytelen korhatár", "18 és 100 év közötti egész számokat adj meg; a minimum nem lehet nagyobb a maximumnál.");
      return;
    }
    try {
      setSaving(true);
      // Megtartjuk a korábban tárolt, még nem szerkeszthető további preferenciákat.
      await updateUserSearchPreferences(uid, interest, { ...existingPreferences, minAge: min, maxAge: max, smoking, hasChildren, pets });
      Alert.alert("Sikeres mentés", "A keresési beállításaid frissültek.", [
        { text: "Rendben", onPress: () => router.back() },
      ]);
    } catch (error) {
      Alert.alert("Mentési hiba", error instanceof Error ? error.message : "Nem sikerült menteni a beállításokat.");
    } finally {
      setSaving(false);
    }
  };

  return { interest, setInterest, minAge, setMinAge, maxAge, setMaxAge,
    smoking, setSmoking, hasChildren, setHasChildren, pets, setPets,
    loading, saving, save, goBack: () => router.back() };
}
