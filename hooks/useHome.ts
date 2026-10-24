import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Alert } from "react-native";
import { auth } from "../firebaseConfig";
import { logoutUser } from "../services/authService";
import { getUserById } from "../services/userService";

export const useHome = (goLogin: () => void) => {
  const [userData, setUserData] = useState<Awaited<ReturnType<typeof getUserById>>>(null);
  const [loading, setLoading] = useState(true);

  // A Profilom oldal minden újbóli megnyitásakor friss adatot kérünk.
  useFocusEffect(
    useCallback(() => {
      let active = true;
      const loadProfile = async () => {
        const user = auth.currentUser;
        if (!user) {
          if (active) goLogin();
          return;
        }
        try {
          const data = await getUserById(user.uid);
          if (active) setUserData(data);
        } catch {
          if (active) Alert.alert("Hiba", "Nem sikerült betölteni a profilt");
        } finally {
          if (active) setLoading(false);
        }
      };
      void loadProfile();
      return () => { active = false; };
    }, [goLogin])
  );

  const handleLogout = async () => {
    try {
      await logoutUser();
      goLogin();
    } catch {
      Alert.alert("Hiba", "Nem sikerült a kijelentkezés");
    }
  };

  const userImages = Array.isArray(userData?.profileImageUrl)
    ? userData.profileImageUrl
    : userData?.profileImageUrl ? [userData.profileImageUrl] : [];

  return { userData, loading, userImages, handleLogout };
};
