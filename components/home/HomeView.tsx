import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { calculateAge } from "../../utils/calculateAge";

type Props = {
  userData: any;
  loading: boolean;
  userImages: string[];
  onLogout: () => void;
  styles: any;
  email?: string | null;
};

export default function HomeView({
  userData,
  loading,
  userImages,
  onLogout,
  styles,
  email,
}: Props) {
  const router = useRouter();

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#ff4757" />
      </View>
    );
  }

  return (
    <>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.push("/(tabs)")}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color="#2f3542" />
        </TouchableOpacity>

        <Text style={[styles.title, { fontSize: 28, marginBottom: 0 }]}>
          Profilom
        </Text>

        <TouchableOpacity onPress={onLogout} style={styles.logoutButton}>
          <Ionicons name="log-out-outline" size={24} color="#ff4757" />
        </TouchableOpacity>
      </View>

      <ScrollView>
        <View style={styles.profileCard}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {userImages.length > 0 ? (
              userImages.map((uri, i) => (
                <Image key={i} source={{ uri }} style={styles.galleryImage} />
              ))
            ) : (
              <View style={styles.imagePlaceholder}>
                <Ionicons name="person" size={50} />
              </View>
            )}
          </ScrollView>

          <View style={styles.infoContent}>
            <Text style={styles.name}>
              {userData?.fullName}
              {userData?.birthDate
                ? `, ${calculateAge(userData.birthDate)}`
                : ""}
            </Text>

            <Text style={styles.email}>{email}</Text>

            <View style={styles.infoRow}>
              <View style={styles.infoTag}>
                <Text style={styles.tagText}>
                  {userData?.gender === "male" ? "Férfi" : "Nő"}
                </Text>
              </View>

              <View style={[styles.infoTag, { backgroundColor: "#e1f5fe" }]}>
                <Text style={[styles.tagText, { color: "#03a9f4" }]}>
                  {userData?.interest === "female"
                    ? "Nők"
                    : userData?.interest === "male"
                    ? "Férfiak"
                    : "Mindenki"}
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={{ marginTop: 22, marginBottom: 30, gap: 12 }}>
          <Text style={{ fontSize: 20, fontWeight: "700", color: "#2f3542", marginBottom: 4 }}>
            Profil szerkesztése
          </Text>
          {([
            { title: "Profiladatok", icon: "person-outline", route: "/edit-profile" },
            { title: "Profilképek", icon: "images-outline", route: "/edit-photos" },
            { title: "Keresési preferenciák", icon: "options-outline", route: "/edit-preferences" },
            { title: "Tiltott felhasználók", icon: "ban-outline", route: "/blocked-users" },
          ] as const).map((item) => (
            <TouchableOpacity
              key={item.route}
              onPress={() => router.push(item.route)}
              accessibilityRole="button"
              style={{
                backgroundColor: "#fff", borderRadius: 14, padding: 16,
                flexDirection: "row", alignItems: "center", gap: 12,
                borderWidth: 1, borderColor: "#e5e5e5",
              }}
            >
              <Ionicons name={item.icon} size={23} color="#ff4757" />
              <Text style={{ flex: 1, fontSize: 16, fontWeight: "600", color: "#2f3542" }}>
                {item.title}
              </Text>
              <Ionicons name="chevron-forward" size={20} color="#747d8c" />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </>
  );
}