import { Ionicons } from "@expo/vector-icons";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import type { UserProfile } from "../../services/userService";

type Props = {
  matches: UserProfile[];
  styles: any;
  onOpenProfile: (profile: UserProfile) => void;
};

export default function MatchesView({ matches, styles, onOpenProfile }: Props) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 24 }}>
      <View style={styles.discoveryHeader}>
        <Text style={styles.discoveryTitle}>Párok</Text>
      </View>

      {matches.length === 0 && (
        <Text style={{ marginHorizontal: 20, color: "#747d8c", fontSize: 16 }}>
          Még nincs párod. A kölcsönös kedvelések itt fognak megjelenni.
        </Text>
      )}

      {matches.map((match) => (
        <TouchableOpacity
          key={match.uid}
          activeOpacity={0.75}
          accessibilityRole="button"
          accessibilityLabel={`${match.fullName} profiljának megtekintése`}
          onPress={() => onOpenProfile(match)}
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 16,
            marginHorizontal: 20,
            marginBottom: 16,
            padding: 16,
            backgroundColor: "#fff",
            borderRadius: 20,
          }}
        >
          {match.profileImageUrl?.[0] ? (
            <Image
              source={{ uri: match.profileImageUrl[0] }}
              style={{ width: 70, height: 70, borderRadius: 35 }}
            />
          ) : (
            <View style={{ width: 70, height: 70, borderRadius: 35, backgroundColor: "#f1f2f6", alignItems: "center", justifyContent: "center" }}>
              <Ionicons name="person" size={30} color="#a4b0be" />
            </View>
          )}
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 18, fontWeight: "700", color: "#2f3542" }}>
              {match.fullName}
            </Text>
            <Text style={{ color: "#747d8c", marginTop: 4 }}>Profil megtekintése</Text>
          </View>
          <Ionicons name="chevron-forward" size={22} color="#747d8c" />
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
