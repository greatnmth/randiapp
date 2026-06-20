import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";
import { auth, db } from "../firebaseConfig";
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

  await setDoc(doc(db, "matches", matchId), {
    users,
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

  const profiles = await Promise.all(
    snapshot.docs.map(async (matchDoc) => {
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

