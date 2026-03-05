import { useRouter } from "expo-router"; // Vagy 'react-navigation' függően a projekttől
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";
import { auth } from "../firebaseConfig";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState(""); // Második jelszó állapota
  
  const router = useRouter(); // Navigációhoz

  const register = async () => {
    // 1. Ellenőrzés: Üres mezők
    if (!email || !password || !confirmPassword) {
      Alert.alert("Hiba", "Kérlek tölts ki minden mezőt!");
      return;
    }

    // 2. Ellenőrzés: Egyeznek-e a jelszavak
    if (password !== confirmPassword) {
      Alert.alert("Hiba", "A két jelszó nem egyezik meg!");
      return;
    }

    // 3. Regisztráció folyamata
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      Alert.alert("Sikeres regisztráció!", "Most jelentkezz be.");
      
      // Átirányítás a bejelentkező lapra (feltételezve, hogy 'login' a fájlneved)
      router.replace("/login"); 
    } catch (error: any) {
      Alert.alert("Regisztrációs hiba", error.message);
    }
  };

  return (
    <View style={{ padding: 50, marginTop: 50 }}>
      <Text>Email</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        style={styles.input}
      />

      <Text>Jelszó</Text>
      <TextInput
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      <Text>Jelszó megerősítése</Text>
      <TextInput
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
        style={styles.input}
      />

      <Button title="Regisztráció" onPress={register} />
      
      <Button 
        title="Már van fiókom" 
        onPress={() => router.push("/login")} 
        color="gray" 
      />
    </View>
  );
}

const styles = {
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 20,
    borderRadius: 5
  }
};