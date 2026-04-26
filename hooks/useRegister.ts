import { FirebaseError } from "firebase/app";
import { useState } from "react";
import { Alert } from "react-native";
import { registerUser } from "../services/authService";

type UseRegisterReturn = {
  email: string;
  setEmail: (value: string) => void;
  password: string;
  setPassword: (value: string) => void;
  confirmPassword: string;
  setConfirmPassword: (value: string) => void;
  loading: boolean;
  handleRegister: () => Promise<void>;
};

export const useRegister = (onSuccess: () => void): UseRegisterReturn => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleRegister = async (): Promise<void> => {
    if (!email || !password || !confirmPassword) {
      Alert.alert("Hiba", "Kérlek tölts ki minden mezőt!");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Hiba", "A két jelszó nem egyezik meg!");
      return;
    }

    try {
      setLoading(true);

      await registerUser(email, password);

      onSuccess();
    } catch (error: unknown) {
      if (error instanceof FirebaseError) {
        switch (error.code) {
          case "auth/email-already-in-use":
            Alert.alert("Hiba", "Ez az email már használatban van.");
            break;
          case "auth/weak-password":
            Alert.alert("Hiba", "A jelszó túl gyenge (min. 6 karakter).");
            break;
          case "auth/invalid-email":
            Alert.alert("Hiba", "Érvénytelen email cím.");
            break;
          default:
            Alert.alert("Hiba", "Ismeretlen hiba történt.");
        }
      } else {
        Alert.alert("Hiba", "Valami hiba történt.");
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
    confirmPassword,
    setConfirmPassword,
    loading,
    handleRegister,
  };
};