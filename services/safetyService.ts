import { collection, doc, getDoc, getDocs, query, serverTimestamp, setDoc, updateDoc, where, writeBatch } from "firebase/firestore";
import { auth, db } from "../firebaseConfig";


const myUid = () => {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error("Jelentkezz be a művelethez.");
  return uid;
};

export type ReportReason = "harassment" | "fake_profile" | "inappropriate" | "spam" | "other";
export const reportReasons: { value: ReportReason; label: string }[] = [
  { value: "harassment", label: "Zaklatás" },
  { value: "fake_profile", label: "Hamis profil" },
  { value: "inappropriate", label: "Nem megfelelő tartalom" },
  { value: "spam", label: "Spam" },
  { value: "other", label: "Egyéb" },
];

export async function getBlockedUserIds(): Promise<Set<string>> {
  const uid = myUid();
  const [outgoing, incoming] = await Promise.all([
    getDocs(query(collection(db, "blocks"), where("fromUserId", "==", uid))),
    getDocs(query(collection(db, "blocks"), where("toUserId", "==", uid))),
  ]);
  return new Set([
    ...outgoing.docs.map(d => d.data().toUserId as string),
    ...incoming.docs.map(d => d.data().fromUserId as string),
  ]);
}

export async function getMyBlockedUserIds(): Promise<string[]> {
  const uid = myUid();
  const snap = await getDocs(query(collection(db, "blocks"), where("fromUserId", "==", uid)));
  return snap.docs.map(d => d.data().toUserId as string);
}

export async function isBlockedEitherWay(otherUid: string): Promise<boolean> {
  const uid = myUid();
  const [outgoing, incoming] = await Promise.all([
    getDoc(doc(db, "blocks", `${uid}_${otherUid}`)),
    getDoc(doc(db, "blocks", `${otherUid}_${uid}`)),
  ]);
  return outgoing.exists() || incoming.exists();
}

export async function blockUser(otherUid: string): Promise<void> {
  const uid = myUid();
  if (!otherUid || otherUid === uid) throw new Error("Érvénytelen felhasználó.");
  await setDoc(doc(db, "blocks", `${uid}_${otherUid}`), {
    fromUserId: uid, toUserId: otherUid, createdAt: serverTimestamp(),
  });
  
  const matchRef = doc(db, "matches", [uid, otherUid].sort().join("_"));
  const matchSnap = await getDoc(matchRef);
  if (matchSnap.exists() && matchSnap.data().status !== "ended") {
    await updateDoc(matchRef, { status: "ended", endedBy: uid, endedAt: serverTimestamp() });
  }
}

export async function unblockUser(otherUid: string): Promise<void> {
  const uid = myUid();
  if (!otherUid || otherUid === uid) throw new Error("Érvénytelen felhasználó.");
  const blockRef = doc(db, "blocks", `${uid}_${otherUid}`);
  const existing = await getDoc(blockRef);
  if (!existing.exists()) return;
  const users = [uid, otherUid].sort();
  const resetRef = doc(db, "reconnects", users.join("_"));
  
  const batch = writeBatch(db);
  batch.set(resetRef, { users, resetBy: uid, resetAt: serverTimestamp() });
  batch.delete(blockRef);
  await batch.commit();
}

export async function reportUser(otherUid: string, reason: ReportReason, details = ""): Promise<void> {
  const uid = myUid();
  if (!otherUid || otherUid === uid) throw new Error("Érvénytelen felhasználó.");
  if (!reportReasons.some(r => r.value === reason)) throw new Error("Érvénytelen jelentési indok.");
  if (details.length > 500) throw new Error("A megjegyzés legfeljebb 500 karakter lehet.");
  
  await setDoc(doc(db, "reports", `${uid}_${otherUid}`), {
    reporterId: uid, reportedUserId: otherUid, reason, details: details.trim(), createdAt: serverTimestamp(),
  });
}
