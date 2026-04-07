import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { auth, db } from "../firebaseConfig";

export default function Home() {
  const router = useRouter();
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Felhasználói adatok lekérése a Firestore-ból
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
          console.error("Hiba az adatok lekérésekor:", error);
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
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#ff4757" />
      </View>
    );
  }

  return (
      <>
  <Stack.Screen options={{ headerShown: false }} />

    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Profilom</Text>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Ionicons name="log-out-outline" size={24} color="#ff4757" />
        </TouchableOpacity>
      </View>

      <View style={styles.profileCard}>
        {/* Profilkép megjelenítése */}
        <View style={styles.imageContainer}>
          {userData?.profileImageUrl ? (
            <Image 
              source={{ uri: userData.profileImageUrl }} 
              style={styles.profileImage} 
            />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Ionicons name="person" size={50} color="#a4b0be" />
            </View>
          )}
        </View>

        <Text style={styles.name}>{userData?.fullName}, {userData?.age}</Text>
        <Text style={styles.email}>{auth.currentUser?.email}</Text>
        
        <View style={styles.infoRow}>
          <View style={styles.infoTag}>
            <Text style={styles.tagText}>
              {userData?.gender === 'male' ? 'Férfi' : 'Nő'}
            </Text>
          </View>
          <View style={[styles.infoTag, { backgroundColor: '#e1f5fe' }]}>
            <Text style={[styles.tagText, { color: '#03a9f4' }]}>
              Érdeklődés: {userData?.interest === 'female' ? 'Nők' : userData?.interest === 'male' ? 'Férfiak' : 'Mindenki'}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.placeholderSection}>
        <Ionicons name="sparkles" size={40} color="#dfe4ea" />
        <Text style={styles.placeholderText}>Itt fognak megjelenni majd a matcheid!</Text>
      </View>
    </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    paddingHorizontal: 20,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#2d3436",
  },
  logoutButton: {
    padding: 8,
    backgroundColor: "#fff",
    borderRadius: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
  },
  profileCard: {
    backgroundColor: "#fff",
    borderRadius: 30,
    padding: 25,
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
  },
  imageContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: "#ff4757",
    padding: 3,
    marginBottom: 15,
  },
  profileImage: {
    width: "100%",
    height: "100%",
    borderRadius: 60,
  },
  imagePlaceholder: {
    width: "100%",
    height: "100%",
    borderRadius: 60,
    backgroundColor: "#f1f2f6",
    justifyContent: "center",
    alignItems: "center",
  },
  name: {
    fontSize: 24,
    fontWeight: "800",
    color: "#2d3436",
  },
  email: {
    fontSize: 14,
    color: "#a4b0be",
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: "row",
    gap: 10,
  },
  infoTag: {
    backgroundColor: "#fff0f0",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  tagText: {
    color: "#ff4757",
    fontWeight: "700",
    fontSize: 12,
  },
  placeholderSection: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 40,
  },
  placeholderText: {
    color: "#a4b0be",
    textAlign: "center",
    marginTop: 10,
    fontSize: 16,
  },
});