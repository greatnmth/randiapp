import { useCallback, useState } from "react";
import { Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useFocusEffect, useRouter } from "expo-router";
import { auth } from "../firebaseConfig";
import { getUserById, updateUserPhotos } from "../services/userService";
import { deleteProfileImage, uploadProfileImage } from "../services/storageService";

const isRemote = (uri: string) => uri.startsWith("https://") || uri.startsWith("http://");

export function useEditPhotos() {
  const router = useRouter();
  const [photos, setPhotos] = useState<string[]>([]);
  const [original, setOriginal] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useFocusEffect(useCallback(() => {
    let active = true;
    (async () => {
      try {
        const uid = auth.currentUser?.uid;
        if (!uid) throw new Error("Jelentkezz be a szerkesztéshez.");
        const profile = await getUserById(uid);
        if (!profile) throw new Error("Nem található a profilod.");
        const urls = Array.isArray(profile.profileImageUrl) ? profile.profileImageUrl : [];
        if (active) { setPhotos(urls); setOriginal(urls); }
      } catch (e) {
        if (active) Alert.alert("Hiba", e instanceof Error ? e.message : "Nem sikerült betölteni a képeket.");
      } finally { if (active) setLoading(false); }
    })();
    return () => { active = false; };
  }, []));

  const pickPhotos = async () => {
    if (saving || photos.length >= 8) return;
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) { Alert.alert("Engedély szükséges", "Engedélyezd a fotók kiválasztását."); return; }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsMultipleSelection: true,
      selectionLimit: 8 - photos.length,
      quality: 0.85,
    });
    if (!result.canceled) {
      setPhotos(current => [...current, ...result.assets.map(a => a.uri)].slice(0, 8));
    }
  };

  const removePhoto = (index: number) => {
    if (saving) return;
    setPhotos(current => current.filter((_, i) => i !== index));
  };

  const movePhoto = (index: number, direction: -1 | 1) => {
    if (saving) return;
    setPhotos(current => {
      const target = index + direction;
      if (target < 0 || target >= current.length) return current;
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const save = async () => {
    if (saving) return;
    if (photos.length < 1) { Alert.alert("Hiányzó kép", "Legalább egy profilképet meg kell tartanod."); return; }
    const uid = auth.currentUser?.uid;
    if (!uid) { Alert.alert("Hiba", "Jelentkezz be újra."); return; }
    setSaving(true);
    const uploaded: string[] = [];
    try {
      const resolved: string[] = [];
      for (let i = 0; i < photos.length; i++) {
        if (isRemote(photos[i])) resolved.push(photos[i]);
        else {
          const url = await uploadProfileImage(uid, photos[i], i);
          uploaded.push(url);
          resolved.push(url);
        }
      }
      await updateUserPhotos(uid, resolved);
      const removed = original.filter(url => !resolved.includes(url));
      const cleanup = await Promise.allSettled(removed.map(url => deleteProfileImage(url)));
      if (cleanup.some(result => result.status === "rejected")) {
        Alert.alert("Mentve", "A profilképek frissültek, de néhány régi fájl törlése nem sikerült.");
      } else {
        Alert.alert("Sikeres mentés", "A profilképeid frissültek.");
      }
      setOriginal(resolved);
      setPhotos(resolved);
      router.back();
    } catch (e) {
      // A Firestore-mentés előtt feltöltött új fájlok takarítása.
      await Promise.allSettled(uploaded.map(url => deleteProfileImage(url)));
      Alert.alert("Mentési hiba", e instanceof Error ? e.message : "Nem sikerült elmenteni a képeket.");
    } finally { setSaving(false); }
  };

  return { photos, loading, saving, pickPhotos, removePhoto, movePhoto, save, goBack: () => router.back() };
}
