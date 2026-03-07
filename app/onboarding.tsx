import { Picker } from "@react-native-picker/picker";
import { useRouter } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { auth, db } from "../firebaseConfig";

// Definíció a TypeScript számára
interface UserProfile {
  uid: string;
  fullName: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  interest: 'male' | 'female' | 'both';
  profileCompleted: boolean;
  createdAt: Date;
}

export default function Onboarding() {
  const [fullName, setFullName] = useState<string>("");
  const [age, setAge] = useState<string>("");
  const [gender, setGender] = useState<'male' | 'female' | 'other'>("male");
  const [interest, setInterest] = useState<'male' | 'female' | 'both'>("female");
  const [loading, setLoading] = useState<boolean>(false);
  
  const router = useRouter();

  // Ellenőrizzük, hogy van-e bejelentkezett felhasználó, amikor az oldal betölt
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.replace("/login");
      }
    });
    return unsubscribe;
  }, []);

  const saveProfile = async () => {
    const user = auth.currentUser;

    // 1. Biztonsági ellenőrzés
    if (!user) {
      Alert.alert("Hiba", "Nem vagy bejelentkezve!");
      return;
    }

    // 2. Adat validáció
    if (!fullName.trim() || !age.trim()) {
      Alert.alert("Hiba", "Kérlek, tölts ki minden mezőt!");
      return;
    }

    const ageNum = parseInt(age);
    if (isNaN(ageNum) || ageNum < 18) {
      Alert.alert("Hiba", "Érvényes életkort adj meg (min. 18 év)!");
      return;
    }

    try {
      setLoading(true);

      const profileData: UserProfile = {
        uid: user.uid,
        fullName: fullName.trim(),
        age: ageNum,
        gender,
        interest,
        profileCompleted: true,
        createdAt: new Date(),
      };

      // Mentés Firestore-ba
      await setDoc(doc(db, "users", user.uid), profileData);

      setLoading(false);
      Alert.alert("Siker!", "Profilod elkészült.");
      router.replace("/home"); 
    } catch (error: any) {
      setLoading(false);
      // Ha itt "Missing permissions" hibát kapsz, ellenőrizd a Firebase Rules-t!
      Alert.alert("Hiba", "Nem sikerült a mentés: " + error.message);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"} 
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.title}>Pár adat rólad...</Text>
          <Text style={styles.subtitle}>Ezeket az adatokat fogják látni a többiek.</Text>
          
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Hogy hívnak?</Text>
            <TextInput 
              value={fullName} 
              onChangeText={setFullName} 
              style={styles.input} 
              placeholder="Pl. Kovács Béla"
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Hány éves vagy?</Text>
            <TextInput 
              value={age} 
              onChangeText={setAge} 
              keyboardType="numeric" 
              style={styles.input} 
              placeholder="25"
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Te vagy:</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={gender}
                onValueChange={(itemValue) => setGender(itemValue)}
              >
                <Picker.Item label="Férfi" value="male" />
                <Picker.Item label="Nő" value="female" />
                <Picker.Item label="Egyéb" value="other" />
              </Picker>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Ki érdekel?</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={interest}
                onValueChange={(itemValue) => setInterest(itemValue)}
              >
                <Picker.Item label="Nők" value="female" />
                <Picker.Item label="Férfiak" value="male" />
                <Picker.Item label="Mindenki" value="both" />
              </Picker>
            </View>
          </View>

          <TouchableOpacity 
            style={[styles.mainButton, loading && styles.buttonDisabled]} 
            onPress={saveProfile}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.mainButtonText}>REGISZTRÁCIÓ BEFEJEZÉSE</Text>
            )}
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 30, paddingBottom: 50 },
  title: { fontSize: 28, fontWeight: "800", color: '#2f3542', textAlign: "center" },
  subtitle: { fontSize: 14, color: '#747d8c', textAlign: 'center', marginBottom: 30, marginTop: 5 },
  inputGroup: { marginBottom: 20 },
  label: { fontWeight: '700', color: '#57606f', marginBottom: 8, marginLeft: 4 },
  input: { 
    backgroundColor: '#f1f2f6', 
    padding: 15, 
    borderRadius: 15, 
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e1e2e6'
  },
  pickerContainer: { 
    backgroundColor: '#f1f2f6', 
    borderRadius: 15, 
    borderWidth: 1, 
    borderColor: '#e1e2e6',
    overflow: 'hidden'
  },
  mainButton: {
    backgroundColor: '#ff4757',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 20,
    shadowColor: "#ff4757",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
  buttonDisabled: {
    backgroundColor: '#ff949c',
  },
  mainButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold', letterSpacing: 1 },
});