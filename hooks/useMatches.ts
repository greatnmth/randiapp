import { useCallback, useState } from "react";

import { useFocusEffect } from "expo-router";
import { endMatch, getMyMatches } from "../services/likeService";
import { UserProfile } from "../services/userService";

export const useMatches = () => {
  const [matches, setMatches] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);
  const [endingUid, setEndingUid] = useState<string | null>(null);

  const reload = useCallback(async () => {
    try {
      setError(null);
      setMatches(await getMyMatches());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Nem sikerült betölteni a párokat.");
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(useCallback(() => { void reload(); }, [reload]));

  const unmatch = async (otherUid: string) => {
    if (endingUid) return;
    setEndingUid(otherUid);
    try {
      await endMatch(otherUid);
      setMatches(current => current.filter(profile => profile.uid !== otherUid));
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "A párosítás megszüntetése sikertelen.");
      throw e;
    } finally {
      setEndingUid(null);
    }
  };

  return { matches, loading, error, endingUid, unmatch, reload };
};
