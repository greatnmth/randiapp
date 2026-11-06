import { EmailAuthProvider, reauthenticateWithCredential } from 'firebase/auth';
import { getFunctions, httpsCallable } from 'firebase/functions';
import { app, auth } from '../firebaseConfig';

export async function deleteMyAccount(password: string): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.email) throw new Error('Nincs bejelentkezett e-mailes felhasználó.');
  const credential = EmailAuthProvider.credential(user.email, password);
  await reauthenticateWithCredential(user, credential);
  const functions = getFunctions(app, 'europe-west1');
  const callable = httpsCallable<void, { success: boolean }>(functions, 'deleteMyAccount', {
    timeout: 540000,
  });
  const result = await callable();
  if (!result.data.success) throw new Error('A törlés nem fejeződött be.');
}
