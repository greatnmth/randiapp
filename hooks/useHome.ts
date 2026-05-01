import { useEffect, useState } from "react";
import { Alert } from "react-native";
import { auth } from "../firebaseConfig";
import { logoutUser } from "../services/authService";
import { getUserById } from "../services/userService";

type UseHomeReturn = {
  userData: any;
  loading: boolean;
  userImages: string[];
  handleLogout: () => Promise<void>;
};

export const useHome = (goLogin: () => void): UseHomeReturn => {
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const user = auth.currentUser;

      if (!user) {
        goLogin();
        return;
      }

      try {
        const data = await getUserById(user.uid);
        setUserData(data);
      } catch {
        Alert.alert("Hiba", "Nem sikerült betölteni a profilt");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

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
    : (userData?.profileImageUrl ? [userData.profileImageUrl] : []);

  return {
    userData,
    loading,
    userImages,
    handleLogout,
  };
};