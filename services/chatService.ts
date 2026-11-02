import { addDoc, collection, doc, getDoc, limit, onSnapshot, orderBy, query, serverTimestamp, setDoc, where, type Timestamp } from "firebase/firestore";
import { auth, db } from "../firebaseConfig";
import { getBlockedUserIds, isBlockedEitherWay } from "./safetyService";

export type ChatMessage = { id: string; senderId: string; text: string; createdAt: Timestamp | null };
export type MatchConversation = { id: string; otherUserId: string };

export const matchIdFor = (a: string, b: string) => [a, b].sort().join("_");

export function subscribeMyConversations(onData: (items: MatchConversation[]) => void, onError: (error: Error) => void) {
  const uid = auth.currentUser?.uid;
  if (!uid) { onError(new Error("Jelentkezz be az üzenetek megtekintéséhez.")); return () => {}; }
  return onSnapshot(query(collection(db, "matches"), where("users", "array-contains", uid)), async snap => {
    const blockedIds = await getBlockedUserIds();
    onData(snap.docs.flatMap(d => {
      const users = d.data().users;
      if (!Array.isArray(users) || users.length !== 2 || !users.includes(uid) || d.data().status === "ended" || users.some((id: string) => blockedIds.has(id))) return [];
      const otherUserId = users.find((id: unknown) => typeof id === "string" && id !== uid);
      return otherUserId ? [{ id: d.id, otherUserId }] : [];
    }));
  }, onError);
}

export async function verifyConversation(matchId: string, uid: string) {
  const snap = await getDoc(doc(db, "matches", matchId));
  const users = snap.data()?.users;
  if (!snap.exists() || snap.data()?.status === "ended" || !Array.isArray(users) || users.length !== 2 || !users.includes(uid) || matchId !== [...users].sort().join("_")) {
    throw new Error("Ehhez a beszélgetéshez nincs hozzáférésed.");
  }
  const otherUid = users.find((id: string) => id !== uid) as string;
  if (await isBlockedEitherWay(otherUid)) throw new Error("A felhasználó tiltva van.");
  return otherUid;
}

export function subscribeMessages(matchId: string, onData: (items: ChatMessage[]) => void, onError: (error: Error) => void) {
  const q = query(collection(db, "matches", matchId, "messages"), orderBy("createdAt", "desc"), limit(100));
  return onSnapshot(q, snap => onData(snap.docs.map(d => ({ id: d.id, senderId: d.data().senderId, text: d.data().text, createdAt: d.data().createdAt ?? null })).reverse()), onError);
}


export function subscribeLastMessage(matchId: string, onData: (message: ChatMessage | null) => void, onError: (error: Error) => void) {
  const q = query(collection(db, "matches", matchId, "messages"), orderBy("createdAt", "desc"), limit(1));
  return onSnapshot(q, snap => {
    const last = snap.docs[0];
    if (!last) { onData(null); return; }
    const data = last.data();
    onData({ id: last.id, senderId: data.senderId, text: data.text, createdAt: data.createdAt ?? null });
  }, onError);
}

export async function sendChatMessage(matchId: string, text: string) {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error("Nincs bejelentkezett felhasználó.");
  const content = text.trim();
  if (!content || content.length > 1000) throw new Error("Az üzenet 1–1000 karakter hosszú lehet.");
  await verifyConversation(matchId, uid);
  await addDoc(collection(db, "matches", matchId, "messages"), { senderId: uid, text: content, createdAt: serverTimestamp() });
}


export function subscribeReadState(matchId: string, uid: string, onData: (readAt: Timestamp | null) => void, onError: (error: Error) => void) {
  return onSnapshot(doc(db, "matches", matchId, "readStates", uid), snapshot => {
    onData(snapshot.exists() ? (snapshot.data().lastReadAt as Timestamp | null) ?? null : null);
  }, onError);
}

export async function markConversationRead(matchId: string) {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error("Nincs bejelentkezett felhasználó.");
  await verifyConversation(matchId, uid);
  await setDoc(doc(db, "matches", matchId, "readStates", uid), { lastReadAt: serverTimestamp() });
}
