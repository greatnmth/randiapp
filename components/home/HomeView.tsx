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
      </ScrollView>
    </>
  );
}