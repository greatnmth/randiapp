import { useRouter } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { auth } from "../firebaseConfig";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    // Egyszerű ellenőrzés
    if (!email || !password) {
      Alert.alert("Hiba", "Kérlek töltsd ki az összes mezőt!");
      return;
    }

    try {
      // Firebase bejelentkezés
      await signInWithEmailAndPassword(auth, email, password);
      
      // Sikeres belépés után irány a főoldal
      // A "replace" azért jobb, hogy ne lehessen a "vissza" gombbal visszajönni ide
      router.replace("./home"); 
    } catch (error: any) {
      // Hibaüzenetek kezelése (pl. rossz jelszó)
      let errorMessage = "Hiba történt a bejelentkezés során.";
      
      if (error.code === 'auth/invalid-credential') {
        errorMessage = "Hibás email cím vagy jelszó!";
      }
      
      Alert.alert("Bejelentkezés sikertelen", errorMessage);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Bejelentkezés</Text>

      <Text>Email</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        style={styles.input}
        placeholder="pelda@email.com"
      />

      <Text>Jelszó</Text>
      <TextInput
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
        placeholder="******"
      />

      <SafeAreaView style={{ gap: 10 }}>
        <Button title="Belépés" onPress={handleLogin} color="#2196F3" />
        
        <Button 
          title="Még nincs fiókom (Regisztráció)" 
          onPress={() => router.push("/register")} 
          color="#607D8B"
        />
      </SafeAreaView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 40,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center'
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    marginTop: 5,
    marginBottom: 20,
    borderRadius: 8
  }
});