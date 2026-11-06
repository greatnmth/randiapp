const {onCall, HttpsError} = require("firebase-functions/v2/https");
const {initializeApp} = require("firebase-admin/app");
const {getAuth} = require("firebase-admin/auth");
const {getFirestore} = require("firebase-admin/firestore");
const {getStorage} = require("firebase-admin/storage");

initializeApp();
const db = getFirestore();

async function deleteQuery(collectionName, field, op, uid) {
  const snapshot = await db.collection(collectionName).where(field, op, uid).get();
  for (const doc of snapshot.docs) await db.recursiveDelete(doc.ref);
}

async function deleteUserPhotos(uid) {
  // Remove files from the path used by storageService.ts.
  // If your app stores photos elsewhere, adapt this path before deploying.
  const bucket = getStorage().bucket();
  await bucket.deleteFiles({prefix: `profile-images/${uid}/`});
}

exports.deleteMyAccount = onCall({region: "europe-west1", timeoutSeconds: 540, memory: "512MiB"}, async (request) => {
  const uid = request.auth?.uid;
  if (!uid) throw new HttpsError("unauthenticated", "Jelentkezz be a fióktörléshez.");
  const authTime = Number(request.auth.token.auth_time || 0);
  if (Date.now() / 1000 - authTime > 300) {
    throw new HttpsError("failed-precondition", "A fióktörléshez friss bejelentkezés szükséges.");
  }

  try {
    // All operations are retryable. Never delete Auth before Firestore cleanup.
    await deleteQuery("likes", "fromUserId", "==", uid);
    await deleteQuery("likes", "toUserId", "==", uid);
    await deleteQuery("blocks", "fromUserId", "==", uid);
    await deleteQuery("blocks", "toUserId", "==", uid);
    await deleteQuery("reports", "reporterId", "==", uid);
    await deleteQuery("reports", "reportedUserId", "==", uid);
    await deleteQuery("reconnects", "users", "array-contains", uid);
    await deleteQuery("matches", "users", "array-contains", uid);
    await db.recursiveDelete(db.collection("users").doc(uid));
    await deleteUserPhotos(uid);
    await getAuth().deleteUser(uid);
    return {success: true};
  } catch (error) {
    console.error("Account deletion failed", {uid, error});
    throw new HttpsError("internal", "A törlés nem fejeződött be. Próbáld újra; szükség esetén kérj segítséget.");
  }
});
