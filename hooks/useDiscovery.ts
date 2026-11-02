import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

import { auth } from "../firebaseConfig";
import { fetchDiscoveryProfiles } from "../services/discoveryService";
import { saveProfileDecision } from "../services/likeService";
import type { UserProfile } from "../services/userService";
import { getUserById } from "../services/userService";

export const useDiscovery = () => {
  const [profiles, setProfiles] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [matchVisible, setMatchVisible] = useState(false);
  const [matchedUser, setMatchedUser] = useState<UserProfile | null>(null);
  const [myProfile, setMyProfile] = useState<UserProfile | null>(null);

  const loadProfiles = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await fetchDiscoveryProfiles();
      setProfiles(data);
    } catch (err: any) {
  console.log("DISCOVERY ERROR:", err);
  setError(err.message || "Nem sikerült betölteni a profilokat.");
} finally {
      setLoading(false);
    }
  };
  const removeProfileFromList = (targetUserId: string) => {
  setProfiles((prev) =>
    prev.filter((profile) => profile.uid !== targetUserId)
  );
};

const handleLike = async (targetUserId: string) => {
  try {
    const isMatch = await saveProfileDecision(targetUserId, "like");

    removeProfileFromList(targetUserId);

    if (isMatch) {
      const currentUser = auth.currentUser;

      if (!currentUser) return;

      const myData = await getUserById(currentUser.uid);
      const matchedData = await getUserById(targetUserId);

      setMyProfile(myData as UserProfile);
      setMatchedUser(matchedData as UserProfile);
      setMatchVisible(true);
    }
  } catch (err) {
    console.log("LIKE ERROR:", err);
  }
};
const closeMatchModal = () => {
  setMatchVisible(false);
  setMatchedUser(null);
  setMyProfile(null);
};

const handleDislike = async (targetUserId: string) => {
  try {
    await saveProfileDecision(targetUserId, "dislike");
    removeProfileFromList(targetUserId);
  } catch (err) {
    console.log("DISLIKE ERROR:", err);
  }
};

  useFocusEffect(useCallback(() => { void loadProfiles(); }, []));

  return {
  profiles,
  loading,
  error,
  handleLike,
  handleDislike,
  matchVisible,
  matchedUser,
  myProfile,
  closeMatchModal,
};
};