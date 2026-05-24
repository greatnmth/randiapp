import { Ionicons } from "@expo/vector-icons";
import {
    ActivityIndicator,
    Image,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import type { UserProfile } from "../../services/userService";

type Props = {
  profiles: UserProfile[];
  loading: boolean;
  error: string;
  onOpenProfile: () => void;
  styles: any;
};

export default function DiscoveryView({
  profiles,
  loading,
  error,
  onOpenProfile,
  styles,
}: Props) {
  return (
    <>
      <View style={styles.discoveryHeader}>
        <Text style={styles.discoveryTitle}>Felfedezés</Text>

        <TouchableOpacity
          style={styles.profileIconButton}
          onPress={onOpenProfile}
        >
          <Ionicons name="person-outline" size={24} color="#2f3542" />
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.emptyState}>
          <ActivityIndicator size="large" color="#ff4757" />
        </View>
      ) : error ? (
        <View style={styles.emptyState}>
          <Text style={{ color: "#ff4757", textAlign: "center" }}>
            {error}
          </Text>
        </View>
      ) : profiles.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="flame-outline" size={56} color="#ff4757" />
          <Text style={styles.placeholderText}>
            Jelenleg nincs több felfedezhető profil.
          </Text>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.discoveryContent}>
          {profiles.map((profile) => (
            <View key={profile.uid} style={styles.discoveryCard}>
              <Image
                source={{ uri: profile.profileImageUrl?.[0] }}
                style={styles.discoveryImage}
              />

              <View style={styles.discoveryInfo}>
                <Text style={styles.discoveryName}>
                  {profile.fullName}, {profile.age}
                </Text>

                <Text style={styles.discoveryMeta}>
                  {profile.gender === "male" ? "Férfi" : "Nő"} •{" "}
                  {profile.interest === "female"
                    ? "Nők"
                    : profile.interest === "male"
                    ? "Férfiak"
                    : "Mindenki"}
                </Text>
              </View>
            </View>
          ))}
        </ScrollView>
      )}
    </>
  );
}