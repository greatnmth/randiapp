import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  useColorScheme
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getGlobalStyles } from "../constants/GlobalStyles";
import { auth, db } from "../firebaseConfig";

export default function Home() {
  const router = useRouter();
  const theme = useColorScheme() ?? 'light';
  const globalStyles = getGlobalStyles(theme);
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      const user = auth.currentUser;
      if (user) {
        try {
          const docRef = doc(db, "users", user.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setUserData(docSnap.data());
          }
        } catch (error) {
          console.error("Hiba:", error);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchUserData();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.replace("/login");
    } catch (error: any) {
      Alert.alert("Hiba", "Nem sikerült a kijelentkezés.");
    }
  };

  if (loading) {
    return (
      <View style={globalStyles.loaderContainer}>
        <ActivityIndicator size="large" color="#ff4757" />
      </View>
    );
  }

  // Megnézzük, van-e képtömb, vagy csak egy régi profilkép string
  const userImages = Array.isArray(userData?.profileImageUrl) 
    ? userData.profileImageUrl 
    : (userData?.profileImageUrl ? [userData.profileImageUrl] : []);

  return (
    <SafeAreaView style={[globalStyles.container, { paddingHorizontal: 20 }]}>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={globalStyles.header}>
        <Text style={[globalStyles.title, { fontSize: 28 }]}>Profilom</Text>
        <TouchableOpacity onPress={handleLogout} style={globalStyles.logoutButton}>
          <Ionicons name="log-out-outline" size={24} color="#ff4757" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={globalStyles.profileCard}>
          
          {/* FOTÓGALÉRIA (Vízszintesen görgethető) */}
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            contentContainerStyle={globalStyles.galleryContainer}
          >
            {userImages.length > 0 ? (
              userImages.map((uri: string, index: number) => (
                <Image 
                  key={index}
                  source={{ uri }} 
                  style={globalStyles.galleryImage} 
                />
              ))
            ) : (
              <View style={globalStyles.imagePlaceholder}>
                <Ionicons name="person" size={50} color="#a4b0be" />
              </View>
            )}
          </ScrollView>

          <View style={globalStyles.infoContent}>
            <Text style={globalStyles.name}>{userData?.fullName}, {userData?.age}</Text>
            <Text style={globalStyles.email}>{auth.currentUser?.email}</Text>
            
            <View style={globalStyles.infoRow}>
              <View style={globalStyles.infoTag}>
                <Text style={globalStyles.tagText}>
                  {userData?.gender === 'male' ? 'Férfi' : 'Nő'}
                </Text>
              </View>
              <View style={[globalStyles.infoTag, { backgroundColor: '#e1f5fe' }]}>
                <Text style={[globalStyles.tagText, { color: '#03a9f4' }]}>
                  {userData?.interest === 'female' ? 'Nők' : userData?.interest === 'male' ? 'Férfiak' : 'Mindenki'}
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={globalStyles.placeholderSection}>
          <Ionicons name="sparkles" size={40} color="#dfe4ea" />
          <Text style={globalStyles.placeholderText}>Itt fognak megjelenni majd a matcheid!</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}