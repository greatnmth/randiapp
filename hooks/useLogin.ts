import { Href } from "expo-router";
import { FirebaseError } from "firebase/app";
import { useState } from "react";
import { Alert } from "react-native";
import { loginUser } from "../services/authService";
import { getUserProfile } from "../services/userService";

type UseLoginReturn = {
  email: string;
  setEmail: (v: string) => void;
  password: string;
  setPassword: (v: string) => void;
  loading: boolean;
  handleLogin: () => Promise<void>;
};
type UseLoginNavigate = (path: Href) => void;
export const useLogin = (onNavigate: UseLoginNavigate): UseLoginReturn => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleLogin = async (): Promise<void> => {
    if (!email || !password) {
      Alert.alert("Hiba", "Töltsd ki a mezőket!");
      return;
    }

    try {
      setLoading(true);

      const userCred = await loginUser(email, password);
      const hasProfile = await getUserProfile(userCred.user.uid);

      if (hasProfile) {
        onNavigate("/(tabs)");
      } else {
        onNavigate("/onboarding");
      }

    } catch (error: unknown) {
      if (error instanceof FirebaseError) {
        Alert.alert("Hiba", "Rossz email vagy jelszó!");
      } else {
        Alert.alert("Hiba", "Ismeretlen hiba történt.");
      }
    } finally {
      setLoading(false);
    }
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    loading,
    handleLogin,
  };
};