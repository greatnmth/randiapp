import { useEffect, useRef, useState } from "react";
import { auth } from "../firebaseConfig";
import { markConversationRead, sendChatMessage, subscribeMessages, verifyConversation, type ChatMessage } from "../services/chatService";
import { getUserById, type UserProfile } from "../services/userService";

export function useChat(matchId: string) {
  const markedLatest = useRef<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [partner, setPartner] = useState<UserProfile | null>(null);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [authorized, setAuthorized] = useState(false);
  useEffect(() => {
    let active = true;
    let unsubscribe = () => {};
    markedLatest.current = null;
    setLoading(true); setAuthorized(false); setMessages([]); setPartner(null); setError(null);
    const load = async () => {
      try {
        const uid = auth.currentUser?.uid;
        if (!uid) throw new Error("Jelentkezz be a beszélgetéshez.");
        const otherUid = await verifyConversation(matchId, uid);
        const profile = await getUserById(otherUid);
        if (!active) return;
        setPartner(profile); setAuthorized(true);
        unsubscribe = subscribeMessages(matchId, data => {
          if (active) {
            setMessages(data); setLoading(false);
            const newestIncoming = [...data].reverse().find(m => m.senderId !== uid && m.createdAt);
            if (newestIncoming && newestIncoming.id !== markedLatest.current) {
              markedLatest.current = newestIncoming.id;
              void markConversationRead(matchId).catch(e => {
                if (active) setError(e instanceof Error ? e.message : "Az olvasottság mentése sikertelen.");
              });
            }
          }
        }, e => { if (active) { setError(e.message); setLoading(false); } });
      } catch (e) { if (active) { setError(e instanceof Error ? e.message : "A beszélgetés nem érhető el."); setLoading(false); } }
    };
    void load();
    return () => { active = false; unsubscribe(); };
  }, [matchId]);
  const send = async () => {
    if (!authorized || sending || !text.trim()) return;
    setSending(true);
    try { await sendChatMessage(matchId, text); setText(""); setError(null); }
    catch (e) { setError(e instanceof Error ? e.message : "Nem sikerült elküldeni az üzenetet."); }
    finally { setSending(false); }
  };
  return { messages, partner, text, setText, loading, sending, error, authorized, send, myUid: auth.currentUser?.uid };
}
