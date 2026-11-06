import { useState } from 'react';
import { Alert, ActivityIndicator, Modal, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { deleteMyAccount } from '../../services/accountDeletionService';

export default function DeleteAccountSection() {
  const router = useRouter();
  const [visible, setVisible] = useState(false);
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  async function confirmDelete() {
    if (!password || busy) return;
    setBusy(true);
    try {
      await deleteMyAccount(password);
      setVisible(false);
      setPassword('');
      router.replace('/login');
    } catch (e: any) {
      const code = String(e?.code || '');
      const message = code.includes('invalid-credential') || code.includes('wrong-password')
        ? 'Hibás jelszó. Próbáld újra.'
        : code.includes('network') || code.includes('unavailable')
          ? 'Hálózati hiba. Ellenőrizd a kapcsolatot, majd próbáld újra.'
          : 'A törlés nem fejeződött be. Ellenőrizd a fiók állapotát, és próbáld újra. Részleges törlés esetén segítségre lehet szükség.';
      Alert.alert('Nem sikerült a fióktörlés', message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={{ marginTop: 8, marginBottom: 36 }}>
      <TouchableOpacity accessibilityRole="button" onPress={() => setVisible(true)} style={{ padding: 16, borderWidth: 1, borderColor: '#ff4757', borderRadius: 14 }}>
        <Text style={{ color: '#c62828', fontSize: 16, fontWeight: '700', textAlign: 'center' }}>Fiókom végleges törlése</Text>
      </TouchableOpacity>
      <Modal visible={visible} transparent animationType="fade" onRequestClose={() => !busy && setVisible(false)}>
        <View style={{ flex: 1, backgroundColor: '#0009', justifyContent: 'center', padding: 24 }}>
          <View style={{ backgroundColor: '#fff', padding: 22, borderRadius: 18, gap: 14 }}>
            <Text style={{ fontSize: 21, fontWeight: '700', color: '#222' }}>Fiók végleges törlése</Text>
            <Text style={{ color: '#333', lineHeight: 21 }}>A profilod, kedveléseid, párosításaid és beszélgetéseid végleg törlődnek. Ez a művelet nem vonható vissza. Az e-mail-címeddel később újra regisztrálhatsz.</Text>
            <TextInput accessibilityLabel="Jelszó megerősítéshez" placeholder="Add meg a jelszavad" secureTextEntry value={password} onChangeText={setPassword} editable={!busy} autoCapitalize="none" style={{ borderWidth: 1, borderColor: '#ccc', borderRadius: 10, padding: 12, color: '#222' }} />
            <TouchableOpacity disabled={busy || !password} onPress={confirmDelete} style={{ backgroundColor: busy || !password ? '#d99' : '#c62828', padding: 14, borderRadius: 10 }}>
              {busy ? <ActivityIndicator color="#fff" /> : <Text style={{ color: '#fff', textAlign: 'center', fontWeight: '700' }}>Igen, végleg törlöm a fiókom</Text>}
            </TouchableOpacity>
            <TouchableOpacity disabled={busy} onPress={() => { setVisible(false); setPassword(''); }} style={{ padding: 12 }}>
              <Text style={{ textAlign: 'center', color: '#333' }}>Mégsem</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}
