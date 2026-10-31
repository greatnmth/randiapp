import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { ActivityIndicator, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import type { UserProfile } from "../../services/userService";

type Props = {
  matches: UserProfile[];
  styles: any;
  onOpenProfile: (profile: UserProfile) => void;
  onUnmatch: (profile: UserProfile) => void;
  endingUid: string | null;
};

export default function MatchesView({ matches, styles, onOpenProfile, onUnmatch, endingUid }: Props) {
  const [menuUid, setMenuUid] = useState<string | null>(null);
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
        <View key={match.uid} style={{ marginHorizontal: 20, marginBottom: 16, backgroundColor: "#fff", borderRadius: 20 }}>
        <TouchableOpacity
          activeOpacity={0.75}
          accessibilityRole="button"
          accessibilityLabel={`${match.fullName} profiljának megtekintése`}
          onPress={() => onOpenProfile(match)}
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 16,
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
        <TouchableOpacity onPress={() => setMenuUid(menuUid === match.uid ? null : match.uid)}
          accessibilityRole="button" accessibilityLabel={`${match.fullName} további lehetőségei`}
          style={{ padding: 12, alignItems: "center", borderTopWidth: 1, borderTopColor: "#f1f2f6" }}>
          <Ionicons name="ellipsis-vertical" size={22} color="#747d8c" />
          <Text style={{ color: "#747d8c", fontSize: 12 }}>További lehetőségek</Text>
        </TouchableOpacity>
        {menuUid === match.uid ? (
          <TouchableOpacity disabled={endingUid !== null}
            onPress={() => { setMenuUid(null); onUnmatch(match); }}
            accessibilityRole="button" style={{ padding: 14, alignItems: "center", backgroundColor: "#fff5f5" }}>
            {endingUid === match.uid ? <ActivityIndicator color="#c0392b" /> :
              <Text style={{ color: "#c0392b", fontWeight: "700" }}>Párosítás megszüntetése…</Text>}
          </TouchableOpacity>
        ) : null}
        </View>
      ))}
    </ScrollView>
  );
}
