import { useEffect, useState } from "react";
import { auth } from "../firebaseConfig";
import { subscribeLastMessage, subscribeMessages, subscribeMyConversations, subscribeReadState, type ChatMessage, type MatchConversation } from "../services/chatService";
import { getUserById, type UserProfile } from "../services/userService";

export type ConversationItem = MatchConversation & { profile: UserProfile | null; lastMessage: ChatMessage | null; unreadCount: number };

export function useConversations() {
  const [items, setItems] = useState<ConversationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    let revision = 0;
    const lastMessages = new Map<string, ChatMessage | null>();
    const stopLastMessages = new Map<string, () => void>();
    const profiles = new Map<string, UserProfile | null>();
    const messageCache = new Map<string, ChatMessage[]>();
    const readCache = new Map<string, import("firebase/firestore").Timestamp | null>();
    const stopUnread = new Map<string, () => void>();
    const stopRead = new Map<string, () => void>();
    const uid = auth.currentUser?.uid ?? "";
    const countUnread = (id: string) => {
      const readAt = readCache.get(id);
      return (messageCache.get(id) ?? []).filter(m => m.senderId !== uid && m.createdAt && (!readAt || m.createdAt.toMillis() > readAt.toMillis())).length;
    };
    let matches: MatchConversation[] = [];

    const publish = () => {
      if (!active) return;
      const next = matches.map(m => ({
        ...m,
        profile: profiles.get(m.otherUserId) ?? null,
        lastMessage: lastMessages.get(m.id) ?? null,
        unreadCount: countUnread(m.id),
      }));
      next.sort((a, b) => {
        const aTime = a.lastMessage?.createdAt?.toMillis() ?? 0;
        const bTime = b.lastMessage?.createdAt?.toMillis() ?? 0;
        return bTime - aTime || a.id.localeCompare(b.id);
      });
      setItems(next);
    };

    const stopMatches = subscribeMyConversations(async newMatches => {
      const current = ++revision;
      matches = newMatches;
      const ids = new Set(newMatches.map(m => m.id));
      for (const [id, stop] of stopLastMessages) {
        if (!ids.has(id)) {
          stop(); stopLastMessages.delete(id); lastMessages.delete(id);
          stopUnread.get(id)?.(); stopUnread.delete(id);
          stopRead.get(id)?.(); stopRead.delete(id);
          messageCache.delete(id); readCache.delete(id);
        }
      }
      for (const match of newMatches) {
        if (!stopUnread.has(match.id)) {
          stopUnread.set(match.id, subscribeMessages(match.id, data => {
            messageCache.set(match.id, data); publish();
          }, e => { if (active) setError(e.message); }));
          stopRead.set(match.id, subscribeReadState(match.id, uid, date => {
            readCache.set(match.id, date); publish();
          }, e => { if (active) setError(e.message); }));
        }
        if (!stopLastMessages.has(match.id)) {
          const stop = subscribeLastMessage(match.id, message => {
            lastMessages.set(match.id, message);
            publish();
          }, e => { if (active) setError(e.message); });
          stopLastMessages.set(match.id, stop);
        }
      }
      try {
        await Promise.all(newMatches.map(async m => {
          if (!profiles.has(m.otherUserId)) profiles.set(m.otherUserId, await getUserById(m.otherUserId));
        }));
        if (active && current === revision) { publish(); setError(null); setLoading(false); }
      } catch (e) {
        if (active && current === revision) {
          setError(e instanceof Error ? e.message : "Nem sikerült betölteni a beszélgetéseket.");
          setLoading(false);
        }
      }
    }, e => { if (active) { setError(e.message); setLoading(false); } });

    return () => {
      active = false;
      stopMatches();
      for (const stop of stopLastMessages.values()) stop();
      stopLastMessages.clear();
      for (const stop of stopUnread.values()) stop();
      for (const stop of stopRead.values()) stop();
    };
  }, []);

  return { items, loading, error, myUid: auth.currentUser?.uid ?? "" };
}
