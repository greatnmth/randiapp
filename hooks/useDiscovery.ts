import { useEffect, useState } from "react";

import { fetchDiscoveryProfiles } from "../services/discoveryService";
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

  useEffect(() => {
    loadProfiles();
  }, []);

  return {
    profiles,
    loading,
    error,
  };
};