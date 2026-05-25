import { Ionicons } from "@expo/vector-icons";
import {
    ActivityIndicator,
    Image,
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
  onLike: (uid: string) => void;
  onDislike: (uid: string) => void;
  styles: any;
};

export default function DiscoveryView({
  profiles,
  loading,
  error,
  onOpenProfile,
  onLike,
  onDislike,
  styles,
}: Props) {
  const currentProfile = profiles[0];
  const imageUri = currentProfile?.profileImageUrl?.[0];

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
      ) : !currentProfile ? (
        <View style={styles.emptyState}>
          <Ionicons name="flame-outline" size={56} color="#ff4757" />
          <Text style={styles.placeholderText}>
            Jelenleg nincs több felfedezhető profil.
          </Text>
        </View>
      ) : (
        <View style={styles.discoveryContent}>
          <View style={styles.discoveryCard}>
            {imageUri ? (
              <Image
                source={{ uri: imageUri }}
                style={styles.discoveryImage}
              />
            ) : (
              <View style={styles.discoveryImagePlaceholder}>
                <Ionicons name="person" size={70} color="#a4b0be" />
              </View>
            )}

            <View style={styles.discoveryInfo}>
              <Text style={styles.discoveryName}>
                {currentProfile.fullName}, {currentProfile.age}
              </Text>

              <Text style={styles.discoveryMeta}>
                {currentProfile.gender === "male" ? "Férfi" : "Nő"} •{" "}
                {currentProfile.interest === "female"
                  ? "Nők"
                  : currentProfile.interest === "male"
                  ? "Férfiak"
                  : "Mindenki"}
              </Text>
            </View>

            <View style={styles.discoveryActions}>
              <TouchableOpacity
                style={styles.dislikeButton}
                onPress={() => onDislike(currentProfile.uid)}
              >
                <Ionicons name="close" size={34} color="#ff4757" />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.likeButton}
                onPress={() => onLike(currentProfile.uid)}
              >
                <Ionicons name="heart" size={34} color="#2ed573" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </>
  );
}