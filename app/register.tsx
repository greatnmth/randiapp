import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useColorScheme // Beépített hook a téma lekérdezéséhez
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { auth } from "../firebaseConfig";
// Importáljuk a külső stíluskezelőt
import { getGlobalStyles } from "../constants/GlobalStyles";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  
  const router = useRouter();
  const theme = useColorScheme() ?? 'light'; // 'light' vagy 'dark'
  const styles = getGlobalStyles(theme);    // Generáljuk a stílusokat a témához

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
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.innerContainer}>
            <Text style={styles.title}>Regisztráció:</Text>
            <Text style={styles.subtitle}>Ismerkedj még ma!</Text>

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
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>REGISZTRÁCIÓ</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push("/login")} style={styles.linkButton}>
              <Text style={styles.linkText}>
                Van már fiókod? <Text style={styles.linkBold}>Belépés</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}