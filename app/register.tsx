import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView, Platform, ScrollView,
  StyleSheet, Text, TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { auth } from "../firebaseConfig";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async () => {
    if (!email || !password || !confirmPassword) {
      Alert.alert("Hiba", "Kérlek tölts ki minden mezőt!");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Hiba", "A két jelszó nem egyezik meg!");
      return;
    }

    try {
      setLoading(true);
      await createUserWithEmailAndPassword(auth, email, password);
      setLoading(false);
      // Sikeres regisztráció után rögtön az adatlapra küldjük
      router.replace("/onboarding");
    } catch (error: any) {
      setLoading(false);
      Alert.alert("Regisztrációs hiba", "Ezzel az emaillel már létezik fiók vagy gyenge a jelszó.");
    }
  };

  return (
  <SafeAreaView style={styles.container}>
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"} 
      style={{ flex: 1 }}
      // Ez a sor segít, ha Androidon is ugrálna:
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
    >
      <ScrollView 
        // Ez a legfontosabb: a tartalom NE legyen középre kényszerítve, 
        // ha nincs elég hely, hanem legyen görgethető
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled" // Így a gombra kattintás azonnal lefut
      >
        <View style={styles.innerContainer}>
          <Text style={styles.title}>Csatlakozz!</Text>
          <Text style={styles.subtitle}>Kezdd el a kalandot még ma.</Text>

          <View style={styles.inputContainer}>
            <TextInput
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              style={styles.input}
              placeholder="Email címed"
              placeholderTextColor="#999"
            />
            <TextInput
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              style={styles.input}
              placeholder="Jelszó"
              placeholderTextColor="#999"
            />
            <TextInput
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              style={styles.input}
              placeholder="Jelszó megerősítése"
              placeholderTextColor="#999"
            />
          </View>

          <TouchableOpacity 
            style={[styles.mainButton, loading && { opacity: 0.7 }]} 
            onPress={handleRegister}
            disabled={loading}
          >
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>REGISZTRÁCIÓ</Text>}
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push("/login")} style={styles.linkButton}>
            <Text style={styles.linkText}>Van már fiókod? <Text style={styles.linkBold}>Belépés</Text></Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  </SafeAreaView>
);
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff' 
  },
  scrollContainer: { 
    flexGrow: 1, // Ez biztosítja, hogy a tartalom kitöltse a képernyőt, de görgethető maradjon
  },
  innerContainer: {
    padding: 30,
    flex: 1,
    justifyContent: 'center', // Csak itt használjuk a középre igazítást!
  },
  title: { fontSize: 32, fontWeight: '800', color: '#2f3542' },
  subtitle: { fontSize: 16, color: '#747d8c', marginBottom: 30 },
  inputContainer: { gap: 15, marginBottom: 20 },
  input: { backgroundColor: '#f1f2f6', padding: 18, borderRadius: 15, fontSize: 16 },
  mainButton: { backgroundColor: '#ff4757', padding: 18, borderRadius: 15, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  linkButton: { marginTop: 25, alignItems: 'center' },
  linkText: { color: '#57606f' },
  linkBold: { color: '#ff4757', fontWeight: 'bold' }
});