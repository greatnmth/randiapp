import { addDoc, collection, doc, getDoc, limit, onSnapshot, orderBy, query, serverTimestamp, where, type Timestamp } from "firebase/firestore";
import { auth, db } from "../firebaseConfig";

export type ChatMessage = { id: string; senderId: string; text: string; createdAt: Timestamp | null };
export type MatchConversation = { id: string; otherUserId: string };

export const matchIdFor = (a: string, b: string) => [a, b].sort().join("_");

export function subscribeMyConversations(onData: (items: MatchConversation[]) => void, onError: (error: Error) => void) {
  const uid = auth.currentUser?.uid;
  if (!uid) { onError(new Error("Jelentkezz be az üzenetek megtekintéséhez.")); return () => {}; }
  
  return onSnapshot(query(collection(db, "matches"), where("users", "array-contains", uid)), snap => {
    onData(snap.docs.flatMap(d => {
      const users = d.data().users;
      if (!Array.isArray(users) || users.length !== 2 || !users.includes(uid)) return [];
      const otherUserId = users.find((id: unknown) => typeof id === "string" && id !== uid);
      return otherUserId ? [{ id: d.id, otherUserId }] : [];
    }));
  }, onError);
}

export async function verifyConversation(matchId: string, uid: string) {
  const snap = await getDoc(doc(db, "matches", matchId));
  const users = snap.data()?.users;
  if (!snap.exists() || !Array.isArray(users) || users.length !== 2 || !users.includes(uid) || matchId !== [...users].sort().join("_")) {
    throw new Error("Ehhez a beszélgetéshez nincs hozzáférésed.");
  }
  return users.find((id: string) => id !== uid) as string;
}

export function subscribeMessages(matchId: string, onData: (items: ChatMessage[]) => void, onError: (error: Error) => void) {
  const q = query(collection(db, "matches", matchId, "messages"), orderBy("createdAt", "desc"), limit(100));
  return onSnapshot(q, snap => onData(snap.docs.map(d => ({ id: d.id, senderId: d.data().senderId, text: d.data().text, createdAt: d.data().createdAt ?? null })).reverse()), onError);
}

export async function sendChatMessage(matchId: string, text: string) {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error("Nincs bejelentkezett felhasználó.");
  const content = text.trim();
  if (!content || content.length > 1000) throw new Error("Az üzenet 1–1000 karakter hosszú lehet.");
  await verifyConversation(matchId, uid);
  await addDoc(collection(db, "matches", matchId, "messages"), { senderId: uid, text: content, createdAt: serverTimestamp() });
}
