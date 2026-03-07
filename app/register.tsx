import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { auth } from "../firebaseConfig";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const router = useRouter();

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      Alert.alert("Hiba", "A két jelszó nem egyezik meg!");
      return;
    }
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      Alert.alert("Siker!", "Fiók létrehozva. Kérlek töltsd ki a profilod!", [
        { text: "Kitöltöm", onPress: () => router.replace("/onboarding") }
      ]);
    } catch (error: any) {
      Alert.alert("Hiba", "Regisztráció sikertelen. Próbáld újra!");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{flex: 1}}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.headerArea}>
            <Text style={styles.title}>Fiók létrehozása</Text>
            <Text style={styles.subtitle}>Gréta randiappja, fejlesztési fázisban</Text>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email cím</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              style={styles.input}
              placeholder="pelda@email.com"
              placeholderTextColor="#999"
            />

            <Text style={styles.label}>Jelszó</Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              style={styles.input}
              placeholder="Min. 6 karakter"
              placeholderTextColor="#999"
            />

            <Text style={styles.label}>Jelszó megerősítése</Text>
            <TextInput
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              style={styles.input}
              placeholder="Ismételd meg a jelszót"
              placeholderTextColor="#999"
            />
          </View>

          <TouchableOpacity style={styles.mainButton} onPress={handleRegister}>
            <Text style={styles.mainButtonText}>Regisztráció</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push("/login")} style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Van már fiókod? <Text style={{fontWeight: 'bold', color: '#ff4757'}}>Belépés</Text></Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollContainer: { padding: 30, justifyContent: 'center', flexGrow: 1 },
  headerArea: { marginBottom: 40 },
  title: { fontSize: 32, fontWeight: '800', color: '#2f3542' },
  subtitle: { fontSize: 16, color: '#747d8c', marginTop: 5 },
  inputContainer: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '#57606f', marginBottom: 8, marginLeft: 4 },
  input: {
    backgroundColor: '#f1f2f6',
    padding: 15,
    borderRadius: 15,
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#e1e2e6'
  },
  mainButton: {
    backgroundColor: '#ff4757', // Randi appos "korall/piros" szín
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: "#ff4757",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  mainButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  secondaryButton: { marginTop: 25, alignItems: 'center' },
  secondaryButtonText: { color: '#57606f', fontSize: 14 }
});