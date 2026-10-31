import { useState } from "react";
import { ActivityIndicator, Alert, Modal, Text, View, useColorScheme } from "react-native";
import DiscoveryProfileDetails from "../../components/discovery/DiscoveryProfileDetails";
import MatchesView from "../../components/matches/MatchesView";
import { getGlobalStyles } from "../../constants/GlobalStyles";
import { useMatches } from "../../hooks/useMatches";
import type { UserProfile } from "../../services/userService";

export default function LikesScreen() {
  const theme = useColorScheme() ?? "light";
  const styles = getGlobalStyles(theme);
  const { matches, loading, error, endingUid, unmatch } = useMatches();
  const [selectedProfile, setSelectedProfile] = useState<UserProfile | null>(null);

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#ff4757" />
      </View>
    );
  }

  return (
    <>
      {error ? <View style={{ padding: 12 }}><Text style={{ color: "#c0392b" }}>{error}</Text></View> : null}
      <MatchesView
        matches={matches}
        styles={styles}
        onOpenProfile={setSelectedProfile}
        endingUid={endingUid}
        onUnmatch={profile => Alert.alert(
          "Párosítás megszüntetése",
          `Biztosan megszünteted a párosítást ${profile.fullName} felhasználóval? A beszélgetés többé nem lesz elérhető.`,
          [{ text: "Mégse", style: "cancel" }, { text: "Megszüntetés", style: "destructive", onPress: () => { void unmatch(profile.uid).catch(() => {}); } }]
        )}
      />
      <Modal
        visible={selectedProfile !== null}
        animationType="slide"
        onRequestClose={() => setSelectedProfile(null)}
      >
        {selectedProfile && (
          <DiscoveryProfileDetails
            profile={selectedProfile}
            onClose={() => setSelectedProfile(null)}
          />
        )}
      </Modal>
    </>
  );
}
