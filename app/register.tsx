import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { auth } from "../firebaseConfig";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  const router = useRouter(); // Ez felelős a navigációért

  const register = async () => {
    // Ellenőrzés: egyeznek-e a jelszavak
    if (password !== confirmPassword) {
      Alert.alert("Hiba", "A két jelszó nem egyezik meg!");
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      Alert.alert("Sikeres regisztráció!", "Most jelentkezz be.");
      router.replace("/login"); 
    } catch (error: any) {
      Alert.alert("Regisztrációs hiba", error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.label}>Email</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        style={styles.input}
      />

      <Text style={styles.label}>Jelszó</Text>
      <TextInput
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      <Text style={styles.label}>Jelszó megerősítése</Text>
      <TextInput
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
        style={styles.input}
      />

      <SafeAreaView style={styles.buttonContainer}>
        <Button title="Regisztráció" onPress={register} color="#2196F3" />
        
        {/* Ez az új gomb a navigációhoz */}
        <Button 
          title="Van már fiókod?  Bejelentkezés" 
          onPress={() => router.push("/login")} 
          color="#607D8B"
        />
      </SafeAreaView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 40,
    marginTop: 50,
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 20,
    borderRadius: 5
  },
  buttonContainer: {
    gap: 15, // Térköz a gombok között
  }
});