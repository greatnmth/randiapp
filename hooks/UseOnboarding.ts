import * as ImagePicker from "expo-image-picker";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { Alert } from "react-native";
import { auth } from "../firebaseConfig";
import { saveUserProfile } from "../services/userService";

type useOnboardingReturn = {
  fullName: string;
  setFullName: (v: string) => void;
  age: string;
  setAge: (v: string) => void;
  gender: "male" | "female" | "other";
  setGender: (v: "male" | "female" | "other") => void;
  interest: "male" | "female" | "both";
  setInterest: (v: "male" | "female" | "both") => void;
  images: string[];
  pickImage: () => Promise<void>;
  removeImage: (index: number) => void;
  loading: boolean;
  saveProfile: () => Promise<void>;
};

export const useOnboarding = (
  goHome: () => void,
  goLogin: () => void
): useOnboardingReturn => {

  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<"male" | "female" | "other">("male");
  const [interest, setInterest] = useState<"male" | "female" | "both">("female");
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) goLogin();
    });
    return unsubscribe;
  }, []);

  const pickImage = async () => {
    if (images.length >= 8) {
      Alert.alert("Hiba", "Maximum 8 képet tölthetsz fel!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsMultipleSelection: true,
      selectionLimit: 8 - images.length,
      quality: 0.7,
    });

    if (!result.canceled) {
      const uris = result.assets.map(a => a.uri);
      setImages(prev => [...prev, ...uris].slice(0, 8));
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const saveProfile = async () => {
    const user = auth.currentUser;

    if (!user) return;

    if (!fullName.trim() || !age.trim() || images.length === 0) {
      Alert.alert("Hiba", "Tölts ki mindent és adj hozzá képet!");
      return;
    }

    try {
      setLoading(true);

      await saveUserProfile({
        uid: user.uid,
        fullName: fullName.trim(),
        age: parseInt(age),
        gender,
        interest,
        profileImageUrl: images,
        profileCompleted: true,
        createdAt: new Date(),
      });

      goHome();

    } catch {
      Alert.alert("Hiba", "Mentés sikertelen");
    } finally {
      setLoading(false);
    }
  };

  return {
    fullName,
    setFullName,
    age,
    setAge,
    gender,
    setGender,
    interest,
    setInterest,
    images,
    pickImage,
    removeImage,
    loading,
    saveProfile,
  };
};