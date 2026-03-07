import { useRouter } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { auth, db } from "../firebaseConfig";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    try {
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      const docSnap = await getDoc(doc(db, "users", userCred.user.uid));

      if (docSnap.exists()) {
        router.replace("/home");
      } else {
        router.replace("/onboarding");
      }
    } catch (error) {
      Alert.alert("Hiba", "Hibás adatok!");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>❤️ RandiApp</Text>
        </View>

        <Text style={styles.welcomeText}>Üdv újra itt!</Text>

        <TextInput
          placeholder="Email címed"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          autoCapitalize="none"
        />

        <TextInput
          placeholder="Jelszavad"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
        />

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>Bejelentkezés</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/register")} style={styles.linkButton}>
          <Text style={styles.linkText}>Még nincs fiókod? <Text style={styles.linkBold}>Regisztrálj</Text></Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  inner: { flex: 1, padding: 30, justifyContent: 'center' },
  logoContainer: { alignItems: 'center', marginBottom: 50 },
  logoText: { fontSize: 40, fontWeight: '900', color: '#ff4757' },
  welcomeText: { fontSize: 22, fontWeight: '700', color: '#2f3542', marginBottom: 30, textAlign: 'center' },
  input: {
    backgroundColor: '#f1f2f6',
    padding: 18,
    borderRadius: 15,
    fontSize: 16,
    marginBottom: 15,
  },
  loginButton: {
    backgroundColor: '#2f3542',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  loginButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  linkButton: { marginTop: 30, alignItems: 'center' },
  linkText: { color: '#747d8c', fontSize: 15 },
  linkBold: { color: '#ff4757', fontWeight: 'bold' }
});