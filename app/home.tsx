import { useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import { Alert, Button, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { auth } from "../firebaseConfig";

export default function Home() {
  const router = useRouter();
  
  // A jelenleg bejelentkezett felhasználó adatai
  const user = auth.currentUser;

  const handleLogout = async () => {
    try {
      await signOut(auth);
      Alert.alert("Kijelentkezve", "Sikeresen kijelentkeztél.");
      
      // Visszairányítás a login oldalra

      router.replace("/login");

    } catch (error: any) {
      Alert.alert("Hiba", "Nem sikerült a kijelentkezés.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.welcome}>Üdvözlünk a főoldalon!</Text>
      
      {user ? (
        <View style={styles.userInfo}>
          <Text style={styles.label}>Bejelentkezve mint:</Text>
          <Text style={styles.email}>{user.email}</Text>
        </View>
      ) : (
        <Text>Nincs bejelentkezett felhasználó.</Text>
      )}

      <SafeAreaView style={{ marginTop: 30, width: '100%' }}>
        <Button 
          title="Kijelentkezés" 
          onPress={handleLogout} 
          color="#f44336" 
        />
      </SafeAreaView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  welcome: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  userInfo: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
    elevation: 3, // Árnyék Androidon
    shadowColor: "#000", // Árnyék iOS-en
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    alignItems: "center",
    width: '100%'
  },
  label: {
    color: "#666",
    fontSize: 14,
  },
  email: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 5,
    color: "#333",
  },
});