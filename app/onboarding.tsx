import { Ionicons } from '@expo/vector-icons'; // Expo alapból tartalmazza
import { Picker } from "@react-native-picker/picker";
import * as ImagePicker from 'expo-image-picker'; // Fontos import!
import { useRouter } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { auth, db } from "../firebaseConfig";

export default function Onboarding() {
  const [fullName, setFullName] = useState<string>("");
  const [age, setAge] = useState<string>("");
  const [gender, setGender] = useState<'male' | 'female' | 'other'>("male");
  const [interest, setInterest] = useState<'male' | 'female' | 'both'>("female");
  const [image, setImage] = useState<string | null>(null); // Profilkép állapota
  const [loading, setLoading] = useState<boolean>(false);
  
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) router.replace("/login");
    });
    return unsubscribe;
  }, []);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const saveProfile = async () => {
    const user = auth.currentUser;
    if (!user) return;

    if (!fullName.trim() || !age.trim() || !image) {
      Alert.alert("Hoppá!", "Kérlek, tölts ki mindent és válassz egy profilképet is!");
      return;
    }

    try {
      setLoading(true);
      // Itt most a 'image' változóban a helyi URI van. 
      // Ha lesz Storage-od, ide jön a feltöltési logika!
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        fullName: fullName.trim(),
        age: parseInt(age),
        gender,
        interest,
        profileImageUrl: image, // Egyelőre a helyi URI-t mentjük tesztnek
        profileCompleted: true,
        createdAt: new Date(),
      });

      router.replace("/home"); 
    } catch (error: any) {
      Alert.alert("Hiba", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
          
          <View style={styles.header}>
            <Text style={styles.title}>Kezdjük el! ✨</Text>
            <Text style={styles.subtitle}>Mesélj magadról egy kicsit, hogy megtaláljuk a párod.</Text>
          </View>

          {/* PROFILKÉP SZEKCIÓ */}
          <TouchableOpacity style={styles.imagePickerContainer} onPress={pickImage}>
            {image ? (
              <Image source={{ uri: image }} style={styles.profileImage} />
            ) : (
              <View style={styles.imagePlaceholder}>
                <Ionicons name="camera" size={40} color="#ff4757" />
                <Text style={styles.imagePlaceholderText}>Fotó hozzáadása</Text>
              </View>
            )}
            <View style={styles.plusIcon}>
              <Ionicons name="add" size={20} color="#fff" />
            </View>
          </TouchableOpacity>

          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>TELJES NÉV</Text>
              <TextInput 
                value={fullName} 
                onChangeText={setFullName} 
                style={styles.input} 
                placeholder="Pl. Nagy Éva"
                placeholderTextColor="#a4b0be"
              />
            </View>

            <View style={styles.row}>
                <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
                    <Text style={styles.label}>KOR</Text>
                    <TextInput 
                        value={age} 
                        onChangeText={setAge} 
                        keyboardType="numeric" 
                        style={styles.input} 
                        placeholder="22"
                    />
                </View>

                <View style={[styles.inputGroup, { flex: 2 }]}>
                    <Text style={styles.label}>TE VAGY</Text>
                    <View style={styles.pickerWrapper}>
                        <Picker
                            selectedValue={gender}
                            onValueChange={(v) => setGender(v)}
                            style={styles.picker}
                        >
                            <Picker.Item label="Férfi" value="male" />
                            <Picker.Item label="Nő" value="female" />
                        </Picker>
                    </View>
                </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>KI ÉRDEKEL?</Text>
              <View style={styles.pickerWrapper}>
                <Picker
                  selectedValue={interest}
                  onValueChange={(v) => setInterest(v)}
                  style={styles.picker}
                >
                  <Picker.Item label="Nők" value="female" />
                  <Picker.Item label="Férfiak" value="male" />
                  <Picker.Item label="Mindenki" value="both" />
                </Picker>
              </View>
            </View>

            <TouchableOpacity 
              style={[styles.mainButton, loading && styles.buttonDisabled]} 
              onPress={saveProfile}
              disabled={loading}
            >
              {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.mainButtonText}>KÉSZ VAGYOK!</Text>}
            </TouchableOpacity>
          </View>
          
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f8f9fa' },
  container: { padding: 25 },
  header: { marginBottom: 30, alignItems: 'center' },
  title: { fontSize: 32, fontWeight: "900", color: '#2d3436' },
  subtitle: { fontSize: 15, color: '#636e72', textAlign: 'center', marginTop: 8 },
  
  imagePickerContainer: {
    alignSelf: 'center',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#fff',
    marginBottom: 40,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 10,
    position: 'relative',
    borderWidth: 4,
    borderColor: '#fff'
  },
  profileImage: { width: '100%', height: '100%', borderRadius: 70 },
  imagePlaceholder: { alignItems: 'center' },
  imagePlaceholderText: { fontSize: 12, color: '#ff4757', fontWeight: 'bold', marginTop: 5 },
  plusIcon: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: '#ff4757',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#fff'
  },

  form: { width: '100%' },
  row: { flexDirection: 'row', width: '100%' },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 12, fontWeight: '800', color: '#a4b0be', marginBottom: 8, marginLeft: 5 },
  input: { 
    backgroundColor: '#fff', 
    padding: 16, 
    borderRadius: 18, 
    fontSize: 16,
    color: '#2d3436',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2
  },
  pickerWrapper: {
    backgroundColor: '#fff',
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2
  },
  picker: { height: 55 },
  
  mainButton: {
    backgroundColor: '#ff4757',
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    marginTop: 15,
    shadowColor: "#ff4757",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  buttonDisabled: { backgroundColor: '#fab1a0' },
  mainButtonText: { color: '#fff', fontSize: 18, fontWeight: '900', letterSpacing: 1 },
});