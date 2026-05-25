import { useEffect, useState } from "react";

import { fetchDiscoveryProfiles } from "../services/discoveryService";
import { saveProfileDecision } from "../services/likeService";
import type { UserProfile } from "../services/userService";

export const useDiscovery = () => {
  const [profiles, setProfiles] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
    await saveProfileDecision(targetUserId, "like");
    removeProfileFromList(targetUserId);
  } catch (err) {
    console.log("LIKE ERROR:", err);
  }
};

const handleDislike = async (targetUserId: string) => {
  try {
    await saveProfileDecision(targetUserId, "dislike");
    removeProfileFromList(targetUserId);
  } catch (err) {
    console.log("DISLIKE ERROR:", err);
  }
};

  useEffect(() => {
    loadProfiles();
  }, []);

  return {
  profiles,
  loading,
  error,
  handleLike,
  handleDislike
};
};