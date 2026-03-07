import { Picker } from "@react-native-picker/picker";
import { useRouter } from "expo-router";
import { doc, setDoc } from "firebase/firestore";
import { useState } from "react";
import { Alert, Button, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { auth, db } from "../firebaseConfig";

// Definíció, hogy mit tárolunk a felhasználóról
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
  
  const router = useRouter();

  const saveProfile = async () => {
    const user = auth.currentUser;

    if (!user) {
      Alert.alert("Hiba", "Nem vagy bejelentkezve!");
      return;
    }

    if (!fullName || !age) {
      Alert.alert("Hiba", "Kérlek, tölts ki minden mezőt!");
      return;
    }

    try {
      const profileData: UserProfile = {
        uid: user.uid,
        fullName,
        age: parseInt(age),
        gender,
        interest,
        profileCompleted: true,
        createdAt: new Date(),
      };

      await setDoc(doc(db, "users", user.uid), profileData);

      Alert.alert("Siker!", "Profil elmentve.");
      router.replace("/home"); 
    } catch (error: any) {
      Alert.alert("Hiba", error.message);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Pár adat rólad...</Text>
        
        <Text style={styles.label}>Hogy hívnak?</Text>
        <TextInput 
          value={fullName} 
          onChangeText={setFullName} 
          style={styles.input} 
          placeholder="Pl. Kovács Béla"
        />

        <Text style={styles.label}>Hány éves vagy?</Text>
        <TextInput 
          value={age} 
          onChangeText={setAge} 
          keyboardType="numeric" 
          style={styles.input} 
          placeholder="25"
        />

        <Text style={styles.label}>Te vagy:</Text>
        <Picker
          selectedValue={gender}
          onValueChange={(itemValue) => setGender(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label="Férfi" value="male" />
          <Picker.Item label="Nő" value="female" />
          <Picker.Item label="Egyéb" value="other" />
        </Picker>

        <Text style={styles.label}>Ki érdekel?</Text>
        <Picker
          selectedValue={interest}
          onValueChange={(itemValue) => setInterest(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label="Nők" value="female" />
          <Picker.Item label="Férfiak" value="male" />
          <Picker.Item label="Mindenki" value="both" />
        </Picker>

        <View style={{ marginTop: 20 }}>
          <Button title="Regisztráció befejezése" onPress={saveProfile} color="#21f3ec" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 30 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  label: { fontWeight: 'bold', marginTop: 15 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 12, borderRadius: 8, marginTop: 5 },
  picker: { backgroundColor: '#f0f0f0', marginTop: 5, borderRadius: 8 }
});