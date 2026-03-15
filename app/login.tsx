import { useRouter } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView, Platform,
  StyleSheet, Text, TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { auth, db } from "../firebaseConfig";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Hiba", "Töltsd ki a mezőket!");
      return;
    }

    try {
      setLoading(true);
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      
      // Ellenőrizzük, hogy kész-e a profilja a Firestore-ban
      const docSnap = await getDoc(doc(db, "users", userCred.user.uid));

      setLoading(false);
      if (docSnap.exists()) {
        router.replace("/home");
      } else {
        router.replace("/onboarding");
      }
    } catch (error: any) {
      setLoading(false);
      Alert.alert("Hiba", "Rossz email vagy jelszó!");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.inner}>
        <View style={styles.header}>
          <Text style={styles.logo}>❤️</Text>
          <Text style={styles.title}>Bejelentkezés:</Text>
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            style={styles.input}
          />
          <TextInput
            placeholder="Jelszó"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={styles.input}
          />
        </View>

        <TouchableOpacity 
          style={[styles.loginButton, loading && { opacity: 0.7 }]} 
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>BEJELENTKEZÉS</Text>}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/register")} style={styles.footerLink}>
          <Text style={styles.linkText}>Még nincs fiókod? <Text style={styles.linkBold}>Regisztrálj</Text></Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  inner: { flex: 1, padding: 30, justifyContent: 'center' },
  header: { alignItems: 'center', marginBottom: 40 },
  logo: { fontSize: 50, marginBottom: 10 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#2f3542' },
  inputContainer: { gap: 15, marginBottom: 25 },
  input: { backgroundColor: '#f1f2f6', padding: 18, borderRadius: 15, fontSize: 16 },
  loginButton: { backgroundColor: '#2f3542', padding: 18, borderRadius: 15, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  footerLink: { marginTop: 30, alignItems: 'center' },
  linkText: { color: '#747d8c' },
  linkBold: { color: '#ff4757', fontWeight: 'bold' }
});