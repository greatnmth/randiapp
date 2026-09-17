import * as ImagePicker from "expo-image-picker";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { Alert } from "react-native";
import { uploadProfileImages } from "../services/storageService";

import { auth } from "../firebaseConfig";
import {
  ChildrenPreference,
  Frequency,
  Gender,
  Interest,
  PetType,
  RelationshipGoal,
  saveUserProfile,
} from "../services/userService";
import { calculateAge } from "../utils/calculateAge";

export const useOnboarding = (
  goHome: () => void,
  goLogin: () => void
) => {
  // ---------- LÉPÉSEK ----------

  const [step, setStep] = useState(1);
  const totalSteps = 6;

  // ---------- ALAPADATOK ----------

  const [fullName, setFullName] = useState("");
  const [birthDate, setBirthDate] = useState<Date | null>(null);

  // ---------- NEM / ÉRDEKLŐDÉS ----------

  const [gender, setGender] = useState<Gender>("female");
  const [interest, setInterest] = useState<Interest>("male");

  // ---------- PROFIL ----------

  const [bio, setBio] = useState("");
  const [city, setCity] = useState("");
  const [height, setHeight] = useState("");

  const [relationshipGoal, setRelationshipGoal] =
    useState<RelationshipGoal | undefined>();

  const [smoking, setSmoking] =
    useState<Frequency | undefined>();

  const [drinking, setDrinking] =
    useState<Frequency | undefined>();

  const [hasChildren, setHasChildren] =
    useState<"yes" | "no" | undefined>();

  const [wantsChildren, setWantsChildren] =
    useState<ChildrenPreference | undefined>();

  const [pets, setPets] = useState<PetType[]>([]);

  const [education, setEducation] = useState("");
  const [job, setJob] = useState("");

  const [interests, setInterests] = useState<string[]>([]);

  // ---------- PREFERENCIÁK ----------

  const [minAge, setMinAge] = useState("18");
  const [maxAge, setMaxAge] = useState("35");

  // ---------- KÉPEK ----------

  const [images, setImages] = useState<string[]>([]);

  // ---------- ÁLTALÁNOS ----------

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        goLogin();
      }
    });

    return unsubscribe;
  }, []);

  // ---------- NAVIGÁCIÓ ----------

  const nextStep = () => {
    if (step < totalSteps) {
      setStep((prev) => prev + 1);
    }
  };

  const previousStep = () => {
    if (step > 1) {
      setStep((prev) => prev - 1);
    }
  };

  // ---------- KÉPEK ----------

  const pickImage = async () => {
    if (images.length >= 8) {
      Alert.alert(
        "Hiba",
        "Maximum 8 képet tölthetsz fel!"
      );
      return;
    }

    const result =
      await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsMultipleSelection: true,
        selectionLimit: 8 - images.length,
        quality: 0.7,
      });

    if (!result.canceled) {
      const uris = result.assets.map(
        (asset) => asset.uri
      );

      setImages((prev) =>
        [...prev, ...uris].slice(0, 8)
      );
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  // ---------- PROFIL MENTÉSE ----------

  const saveProfile = async () => {
    const user = auth.currentUser;

    if (!user) {
      return;
    }

    if (!fullName.trim()) {
      Alert.alert("Hiba", "Add meg a neved!");
      return;
    }

    if (!birthDate) {
  Alert.alert(
    "Hiba",
    "Add meg a születési dátumodat!"
  );
  return;
}

const birthDateString = birthDate
  .toISOString()
  .split("T")[0];

const age = calculateAge(birthDateString);
    if (age < 18) {
      Alert.alert(
        "Hiba",
        "Az alkalmazást csak 18 éven felüliek használhatják."
      );
      return;
    }

    if (!bio.trim()) {
      Alert.alert(
        "Hiba",
        "Írj néhány mondatot magadról!"
      );
      return;
    }

    if (images.length === 0) {
      Alert.alert(
        "Hiba",
        "Adj hozzá legalább egy profilképet!"
      );
      return;
    }

    const parsedMinAge = Number(minAge);
    const parsedMaxAge = Number(maxAge);

    if (
      !Number.isInteger(parsedMinAge) ||
      !Number.isInteger(parsedMaxAge) ||
      parsedMinAge < 18 ||
      parsedMaxAge < parsedMinAge
    ) {
      Alert.alert(
        "Hiba",
        "Ellenőrizd a preferált életkort!"
      );
      return;
    }

    try {
      setLoading(true);

       const uploadedImageUrls = await uploadProfileImages(
          user.uid,
          images
        );

      await saveUserProfile({
        uid: user.uid,

        fullName: fullName.trim(),
        birthDate: birthDateString,
        gender,
        interest,

        bio: bio.trim(),
        profileImageUrl: uploadedImageUrls,

        city: city.trim() || undefined,
        height: height
          ? Number(height)
          : undefined,

        relationshipGoal,
        smoking,
        drinking,

        hasChildren,
        wantsChildren,

        pets,

        education:
          education.trim() || undefined,

        job: job.trim() || undefined,

        interests,

        preferences: {
          minAge: parsedMinAge,
          maxAge: parsedMaxAge,
        },

        profileCompleted: true,
        createdAt: new Date(),
      });

      goHome();
    } catch (error) {
      console.log(
        "PROFILE SAVE ERROR:",
        error
      );

      Alert.alert(
        "Hiba",
        "Nem sikerült elmenteni a profilt."
      );
    } finally {
      setLoading(false);
    }
  };

  return {
    // lépések
    step,
    totalSteps,
    nextStep,
    previousStep,

    // alapadatok
    fullName,
    setFullName,
    birthDate,
    setBirthDate,

    // nem / érdeklődés
    gender,
    setGender,
    interest,
    setInterest,

    // profil
    bio,
    setBio,
    city,
    setCity,
    height,
    setHeight,

    relationshipGoal,
    setRelationshipGoal,

    smoking,
    setSmoking,

    drinking,
    setDrinking,

    hasChildren,
    setHasChildren,

    wantsChildren,
    setWantsChildren,

    pets,
    setPets,

    education,
    setEducation,

    job,
    setJob,

    interests,
    setInterests,

    // preferenciák
    minAge,
    setMinAge,
    maxAge,
    setMaxAge,

    // képek
    images,
    pickImage,
    removeImage,

    // mentés
    loading,
    saveProfile,
  };
};