import {
    deleteObject,
    getDownloadURL,
    ref,
    uploadBytes,
} from "firebase/storage";

import { storage } from "../firebaseConfig";

/**
 * Egy helyi Expo / React Native kép feltöltése
 * Firebase Storage-ba.
 */
export const uploadProfileImage = async (
  userId: string,
  imageUri: string,
  index: number
): Promise<string> => {
  // A helyi URI-ból Blob objektumot készítünk.
  const response = await fetch(imageUri);
  const blob = await response.blob();

  // Egyedi fájlnév, hogy egy új feltöltés ne használja
  // véletlenül egy régi kép nevét.
  const fileName = `${Date.now()}_${index}.jpg`;

  const storageRef = ref(
    storage,
    `profile-images/${userId}/${fileName}`
  );

  await uploadBytes(storageRef, blob, {
    contentType: blob.type || "image/jpeg",
  });

  return await getDownloadURL(storageRef);
};



export const uploadProfileImages = async (
  userId: string,
  imageUris: string[]
): Promise<string[]> => {
  const downloadUrls = await Promise.all(
    imageUris.map((uri, index) =>
      uploadProfileImage(userId, uri, index)
    )
  );

  return downloadUrls;
};

/**
 * Később a profilszerkesztésnél használjuk majd
 * egy Storage-ban lévő kép törlésére.
 */
export const deleteProfileImage = async (
  imageUrl: string
): Promise<void> => {
  const imageRef = ref(storage, imageUrl);

  await deleteObject(imageRef);
};