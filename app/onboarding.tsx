import { Ionicons } from '@expo/vector-icons';
import { Picker } from "@react-native-picker/picker";
import * as ImagePicker from 'expo-image-picker';
import { Stack, useRouter } from "expo-router";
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
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useColorScheme
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { getGlobalStyles } from "../constants/GlobalStyles"; // Ellenőrizd az elérési utat!
import { auth, db } from "../firebaseConfig";

export default function Onboarding() {
  const [fullName, setFullName] = useState<string>("");
  const [age, setAge] = useState<string>("");
  const [gender, setGender] = useState<'male' | 'female' | 'other'>("male");
  const [interest, setInterest] = useState<'male' | 'female' | 'both'>("female");
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  
  const router = useRouter();
  
  // Dinamikus stílusok lekérése a rendszer témája alapján
  const theme = useColorScheme() ?? 'light';
  const styles = getGlobalStyles(theme);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) router.replace("/login");
    });
    return unsubscribe;
  }, []);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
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
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        fullName: fullName.trim(),
        age: parseInt(age),
        gender,
        interest,
        profileImageUrl: image,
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
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"} 
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        <ScrollView 
          contentContainerStyle={[styles.innerContainer, { flexGrow: 1 }]} 
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          
          <View style={styles.header}>
            <Text style={styles.title}>Kezdjük el! ✨</Text>
            <Text style={styles.subtitle}>Mesélj magadról egy kicsit, hogy megtaláljuk a párod.</Text>
          </View>

          {/* PROFILKÉP SZEKCIÓ */}
          <TouchableOpacity style={styles.imagePickerContainer} onPress={pickImage}>
            {image ? (
              <Image source={{ uri: image }} style={{ width: '100%', height: '100%', borderRadius: 70 }} />
            ) : (
              <View style={{ alignItems: 'center' }}>
                <Ionicons name="camera" size={40} color="#ff4757" />
                <Text style={{ fontSize: 12, color: '#ff4757', fontWeight: 'bold', marginTop: 5 }}>
                  Fotó hozzáadása
                </Text>
              </View>
            )}
            <View style={{
                position: 'absolute', bottom: 5, right: 5, backgroundColor: '#ff4757',
                width: 30, height: 30, borderRadius: 15, justifyContent: 'center',
                alignItems: 'center', borderWidth: 3, borderColor: theme === 'light' ? '#fff' : '#25282a'
            }}>
              <Ionicons name="add" size={20} color="#fff" />
            </View>
          </TouchableOpacity>

          <View style={styles.inputContainer}>
            <View>
              <Text style={styles.label}>TELJES NÉV</Text>
              <TextInput 
                value={fullName} 
                onChangeText={setFullName} 
                style={styles.input} 
                placeholder="Pl. Nagy Éva"
                placeholderTextColor={theme === 'light' ? '#a4b0be' : '#747d8c'}
              />
            </View>

            <View style={{ flexDirection: 'row' }}>
                <View style={{ flex: 1, marginRight: 10 }}>
                    <Text style={styles.label}>KOR</Text>
                    <TextInput 
                        value={age} 
                        onChangeText={setAge} 
                        keyboardType="numeric" 
                        style={styles.input} 
                        placeholder="22"
                        placeholderTextColor={theme === 'light' ? '#a4b0be' : '#747d8c'}
                    />
                </View>

                <View style={{ flex: 2 }}>
                    <Text style={styles.label}>TE VAGY</Text>
                    <View style={{ 
                        backgroundColor: styles.input.backgroundColor, 
                        borderRadius: 15, 
                        overflow: 'hidden' 
                    }}>
                        <Picker
                            selectedValue={gender}
                            onValueChange={(v) => setGender(v)}
                            style={{ height: 55, color: styles.input.color }}
                            dropdownIconColor={styles.input.color as string}
                        >
                            <Picker.Item label="Férfi" value="male" />
                            <Picker.Item label="Nő" value="female" />
                        </Picker>
                    </View>
                </View>
            </View>

            <View>
              <Text style={styles.label}>KI ÉRDEKEL?</Text>
              <View style={{ 
                  backgroundColor: styles.input.backgroundColor, 
                  borderRadius: 15, 
                  overflow: 'hidden' 
              }}>
                <Picker
                  selectedValue={interest}
                  onValueChange={(v) => setInterest(v)}
                  style={{ height: 55, color: styles.input.color }}
                  dropdownIconColor={styles.input.color as string}
                >
                  <Picker.Item label="Nők" value="female" />
                  <Picker.Item label="Férfiak" value="male" />
                  <Picker.Item label="Mindenki" value="both" />
                </Picker>
              </View>
            </View>

            <TouchableOpacity 
              style={[styles.mainButton, loading && { opacity: 0.6 }]} 
              onPress={saveProfile}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>KÉSZ VAGYOK!</Text>
              )}
            </TouchableOpacity>
          </View>
          
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}