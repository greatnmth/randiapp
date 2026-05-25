import { collection, doc, getDocs, query, serverTimestamp, setDoc, where } from "firebase/firestore";
import { auth, db } from "../firebaseConfig";

export type LikeType = "like" | "dislike";

export const saveProfileDecision = async (
  targetUserId: string,
  type: LikeType
) => {
  const currentUser = auth.currentUser;

  if (!currentUser) {
    throw new Error("Nincs bejelentkezett felhasználó.");
  }

  const decisionId = `${currentUser.uid}_${targetUserId}`;

  await setDoc(doc(db, "likes", decisionId), {
    fromUserId: currentUser.uid,
    toUserId: targetUserId,
    type,
    createdAt: serverTimestamp(),
  });
  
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