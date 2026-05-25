import { doc, serverTimestamp, setDoc } from "firebase/firestore";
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