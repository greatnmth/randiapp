import { Ionicons } from "@expo/vector-icons";

import {
  ActivityIndicator,
  Image,
  Modal,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useState } from "react";
import { UserProfile } from "../../services/userService";
import { calculateAge } from "../../utils/calculateAge";
import DiscoveryProfileDetails from "./DiscoveryProfileDetails";

type DiscoveryViewProps = {
  styles: any;
  profiles: UserProfile[];
  loading: boolean;
  error: string;

  onOpenProfile: () => void;
  onLike: (uid: string) => void;
  onDislike: (uid: string) => void;

  matchVisible: boolean;
  matchedUser: UserProfile | null;
  myProfile: UserProfile | null;
  onCloseMatchModal: () => void;
};

export default function DiscoveryView({
  styles,
  profiles,
  loading,
  error,
  onOpenProfile,
  onLike,
  onDislike,
  matchVisible,
  matchedUser,
  myProfile,
  onCloseMatchModal,
}: DiscoveryViewProps) {
  const currentProfile = profiles[0];
  const [detailsVisible, setDetailsVisible] = useState(false);

  return (
    <>
      <Modal
        visible={detailsVisible && Boolean(currentProfile)}
        animationType="slide"
        onRequestClose={() => setDetailsVisible(false)}
      >
        {currentProfile ? (
          <DiscoveryProfileDetails
            profile={currentProfile}
            onClose={() => setDetailsVisible(false)}
          />
        ) : null}
      </Modal>
      <Modal
        visible={matchVisible}
        transparent
        animationType="fade"
        onRequestClose={onCloseMatchModal}
      >
        <Pressable
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.65)",
            justifyContent: "center",
            alignItems: "center",
            padding: 24,
          }}
          onPress={onCloseMatchModal}
        >
          <Pressable
            onPress={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "#fff",
              borderRadius: 28,
              padding: 24,
              alignItems: "center",
              width: "100%",
              maxWidth: 360,
            }}
          >
            <Text
              style={{
                fontSize: 30,
                fontWeight: "800",
                color: "#ff4757",
                marginBottom: 12,
                textAlign: "center",
              }}
            >
              🎉 Új párod van!
            </Text>

            <Text
              style={{
                fontSize: 16,
                color: "#747d8c",
                textAlign: "center",
                marginBottom: 28,
              }}
            >
              {matchedUser?.fullName
                ? `${matchedUser.fullName} szintén kedvel téged.`
                : "Kölcsönösen kedvelitek egymást."}
            </Text>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 16,
                marginBottom: 28,
              }}
            >
              {myProfile?.profileImageUrl?.[0] ? (
                <Image
                  source={{ uri: myProfile.profileImageUrl[0] }}
                  style={{
                    width: 100,
                    height: 100,
                    borderRadius: 50,
                    borderWidth: 4,
                    borderColor: "#ff4757",
                  }}
                />
              ) : (
                <View
                  style={{
                    width: 100,
                    height: 100,
                    borderRadius: 50,
                    borderWidth: 4,
                    borderColor: "#ff4757",
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "#f1f2f6",
                  }}
                >
                  <Ionicons
                    name="person"
                    size={42}
                    color="#a4b0be"
                  />
                </View>
              )}

              <Ionicons
                name="heart"
                size={38}
                color="#ff4757"
              />

              {matchedUser?.profileImageUrl?.[0] ? (
                <Image
                  source={{ uri: matchedUser.profileImageUrl[0] }}
                  style={{
                    width: 100,
                    height: 100,
                    borderRadius: 50,
                    borderWidth: 4,
                    borderColor: "#ff4757",
                  }}
                />
              ) : (
                <View
                  style={{
                    width: 100,
                    height: 100,
                    borderRadius: 50,
                    borderWidth: 4,
                    borderColor: "#ff4757",
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "#f1f2f6",
                  }}
                >
                  <Ionicons
                    name="person"
                    size={42}
                    color="#a4b0be"
                  />
                </View>
              )}
            </View>

            <TouchableOpacity
              onPress={onCloseMatchModal}
              activeOpacity={0.8}
              style={{
                backgroundColor: "#ff4757",
                paddingVertical: 14,
                paddingHorizontal: 40,
                borderRadius: 16,
              }}
            >
              <Text
                style={{
                  color: "#fff",
                  fontSize: 16,
                  fontWeight: "700",
                }}
              >
                Szuper!
              </Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>

      <View style={styles.discoveryHeader}>
        <Text style={styles.discoveryTitle}>Felfedezés</Text>

        <TouchableOpacity
          style={styles.profileIconButton}
          onPress={onOpenProfile}
        >
          <Ionicons
            name="person-outline"
            size={24}
            color="#2f3542"
          />
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#ff4757" />
        </View>
      ) : error ? (
        <View style={styles.emptyState}>
          <Text style={styles.placeholderText}>{error}</Text>
        </View>
      ) : !currentProfile ? (
        <View style={styles.emptyState}>
          <Ionicons
            name="flame-outline"
            size={60}
            color="#ff4757"
          />

          <Text style={styles.placeholderText}>
            Nincs több megjeleníthető profil.
          </Text>
        </View>
      ) : (
        <View style={styles.discoveryContent}>
          <View style={styles.discoveryCard}>
            {currentProfile.profileImageUrl?.[0] ? (
              <Image
                source={{ uri: currentProfile.profileImageUrl[0] }}
                style={styles.discoveryImage}
              />
            ) : (
              <View style={styles.discoveryImagePlaceholder}>
                <Ionicons
                  name="person"
                  size={80}
                  color="#a4b0be"
                />
              </View>
            )}

            <View style={styles.discoveryInfo}>
              <Text style={styles.discoveryName}>
                {currentProfile.fullName},{" "}
                {calculateAge(currentProfile.birthDate)}
              </Text>

              <Text style={styles.discoveryMeta}>
                {currentProfile.gender === "male"
                  ? "Férfi"
                  : currentProfile.gender === "female"
                  ? "Nő"
                  : "Egyéb"}
                {" • "}
                {currentProfile.interest === "male"
                  ? "Férfiak"
                  : currentProfile.interest === "female"
                  ? "Nők"
                  : "Mindenki"}
              </Text>
            </View>

            <TouchableOpacity
              accessibilityRole="button"
              onPress={() => setDetailsVisible(true)}
              style={{ paddingVertical: 12, alignItems: "center" }}
            >
              <Text style={{ color: "#ff4757", fontSize: 15, fontWeight: "700" }}>
                Részletes profil megtekintése
              </Text>
            </TouchableOpacity>

            <View style={styles.discoveryActions}>
              <TouchableOpacity
                style={styles.dislikeButton}
                onPress={() => onDislike(currentProfile.uid)}
              >
                <Ionicons
                  name="close"
                  size={34}
                  color="#ff4757"
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.likeButton}
                onPress={() => onLike(currentProfile.uid)}
              >
                <Ionicons
                  name="heart"
                  size={34}
                  color="#2ed573"
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </>
  );
}