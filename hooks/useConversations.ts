import { useEffect, useState } from "react";
import { subscribeMyConversations, type MatchConversation } from "../services/chatService";
import { getUserById, type UserProfile } from "../services/userService";

export type ConversationItem = MatchConversation & { profile: UserProfile | null };
export function useConversations() {
  const [items, setItems] = useState<ConversationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let active = true;
    let revision = 0;
    const unsub = subscribeMyConversations(async matches => {
      const current = ++revision;
      try {
        const result = await Promise.all(matches.map(async m => ({ ...m, profile: await getUserById(m.otherUserId) })));
        if (active && current === revision) { setItems(result); setError(null); setLoading(false); }
      } catch (e) { if (active) { setError(e instanceof Error ? e.message : "Nem sikerült betölteni a párokat."); setLoading(false); } }
    }, e => { if (active) { setError(e.message); setLoading(false); } });
    return () => { active = false; unsub(); };
  }, []);
  return { items, loading, error };
}
