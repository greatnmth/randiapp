import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { auth, db } from "../firebaseConfig";
import { getBlockedUserIds, isBlockedEitherWay } from "./safetyService";
import { getUserById, UserProfile } from "./userService";
export type LikeType = "like" | "dislike";

export const saveProfileDecision = async (
  targetUserId: string,
  type: LikeType
) => {
  const currentUser = auth.currentUser;

  if (!currentUser) {
    throw new Error("Nincs bejelentkezett felhasználó.");
  }

  const currentUserId = currentUser.uid;
  if (await isBlockedEitherWay(targetUserId)) throw new Error("Tiltott felhasználóval nem lehet párosítani.");
  const decisionId = `${currentUserId}_${targetUserId}`;

  await setDoc(doc(db, "likes", decisionId), {
    fromUserId: currentUserId,
    toUserId: targetUserId,
    type,
    createdAt: serverTimestamp(),
  });

  if (type === "like") {
  return await checkAndCreateMatch(currentUserId, targetUserId);
}

return false;
};

const checkAndCreateMatch = async (
  currentUserId: string,
  targetUserId: string
): Promise<boolean> => {
  const reverseDecisionId = `${targetUserId}_${currentUserId}`;
  const reverseLikeRef = doc(db, "likes", reverseDecisionId);
  const reverseLikeSnap = await getDoc(reverseLikeRef);

  if (!reverseLikeSnap.exists()) {
    return false;
  }

  const reverseLikeData = reverseLikeSnap.data();

  if (reverseLikeData.type !== "like") {
    return false;
  }

  const users = [currentUserId, targetUserId].sort();
  const matchId = users.join("_");

  // Ha a kapcsolat korábban megszűnt, azt nem aktiváljuk újra.
  const matchRef = doc(db, "matches", matchId);
  const existing = await getDoc(matchRef);
  if (existing.exists()) return existing.data().status !== "ended";
  await setDoc(matchRef, {
    users,
    status: "active",
    createdAt: serverTimestamp(),
  });

  return true;
};

export const getMyDecidedUserIds = async (): Promise<string[]> => {
  const currentUser = auth.currentUser;

  if (!currentUser) {
    return [];
  }

  const likesRef = collection(db, "likes");

  const q = query(
    likesRef,
    where("fromUserId", "==", currentUser.uid)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => doc.data().toUserId);
};

export const getMyMatches = async (): Promise<UserProfile[]> => {
  const currentUser = auth.currentUser;

  if (!currentUser) {
    return [];
  }

  const matchesRef = collection(db, "matches");

  const q = query(
    matchesRef,
    where("users", "array-contains", currentUser.uid)
  );

  const snapshot = await getDocs(q);
  const blockedIds = await getBlockedUserIds();

  const profiles = await Promise.all(
    snapshot.docs.filter(matchDoc => matchDoc.data().status !== "ended" && !(matchDoc.data().users as string[]).some(id => blockedIds.has(id))).map(async (matchDoc) => {
      const users = matchDoc.data().users as string[];

      const otherUserId = users.find(
        (id) => id !== currentUser.uid
      );

      if (!otherUserId) {
        return null;
      }

      return await getUserById(otherUserId);
    })
  );

  return profiles.filter(Boolean) as UserProfile[];
};



export const endMatch = async (otherUserId: string): Promise<void> => {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error("Nincs bejelentkezett felhasználó.");
  if (!otherUserId || otherUserId === uid) throw new Error("Érvénytelen partner.");
  const matchId = [uid, otherUserId].sort().join("_");
  const ref = doc(db, "matches", matchId);
  const snap = await getDoc(ref);
  if (!snap.exists() || !Array.isArray(snap.data().users) || !snap.data().users.includes(uid)) {
    throw new Error("Nem található aktív párosítás.");
  }
  if (snap.data().status === "ended") return;
  await updateDoc(ref, { status: "ended", endedBy: uid, endedAt: serverTimestamp() });
};
