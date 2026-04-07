import { useRouter } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useColorScheme
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getGlobalStyles } from "../constants/GlobalStyles";
import { auth, db } from "../firebaseConfig";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  
  const router = useRouter();
  const theme = useColorScheme() ?? 'light';
  const styles = getGlobalStyles(theme);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Hiba", "Töltsd ki a mezőket!");
      return;
    }

    try {
      setLoading(true);
      const userCred = await signInWithEmailAndPassword(auth, email, password);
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
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"} 
      style={{ flex: 1 }}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
        bounces={false} // Megakadályozza a felesleges rugózást iOS-en
      >
        {/* Ez az extra View váltja ki a justifyContent-et stabil módon */}
        <View style={[styles.innerContainer, { justifyContent: 'center' }]}>
          
          <View style={styles.header}>
            <Text style={styles.logo}>❤️</Text>
            <Text style={styles.title}>Bejelentkezés:</Text>
          </View>

          <View style={styles.inputContainer}>
          <TextInput
            placeholder="Email"
            placeholderTextColor="#999"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            style={styles.input}
          />
          <TextInput
            placeholder="Jelszó"
            placeholderTextColor="#999"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={styles.input}
          />
        </View>

      
          <TouchableOpacity style={styles.secondaryButton} onPress={handleLogin}>
            <Text style={styles.buttonText}>BEJELENTKEZÉS</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push("/register")} style={styles.linkButton}>
            <Text style={styles.linkText}>
            Még nincs fiókod? <Text style={styles.linkBold}>Regisztrálj!</Text>
            </Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  </SafeAreaView>
);
};