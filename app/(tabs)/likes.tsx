import { useState } from "react";
import { ActivityIndicator, Modal, View, useColorScheme } from "react-native";
import DiscoveryProfileDetails from "../../components/discovery/DiscoveryProfileDetails";
import MatchesView from "../../components/matches/MatchesView";
import { getGlobalStyles } from "../../constants/GlobalStyles";
import { useMatches } from "../../hooks/useMatches";
import type { UserProfile } from "../../services/userService";

export default function LikesScreen() {
  const theme = useColorScheme() ?? "light";
  const styles = getGlobalStyles(theme);
  const { matches, loading } = useMatches();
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
      <MatchesView
        matches={matches}
        styles={styles}
        onOpenProfile={setSelectedProfile}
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
