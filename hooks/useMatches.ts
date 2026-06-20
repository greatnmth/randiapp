import { useEffect, useState } from "react";

import { getMyMatches } from "../services/likeService";
import { UserProfile } from "../services/userService";

export const useMatches = () => {
  const [matches, setMatches] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMatches = async () => {
      try {
        const data = await getMyMatches();
        setMatches(data);
      } finally {
        setLoading(false);
      }
    };

    loadMatches();
  }, []);

  return {
    matches,
    loading,
  };
};