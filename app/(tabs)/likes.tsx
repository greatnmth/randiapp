import { useState } from "react";
import { ActivityIndicator, Modal, Text, View, useColorScheme } from "react-native";
import ConfirmUnmatchModal from "../../components/common/ConfirmUnmatchModal";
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
  const [pendingUnmatch, setPendingUnmatch] = useState<UserProfile | null>(null);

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
        onUnmatch={setPendingUnmatch}
      />
      <ConfirmUnmatchModal
        visible={pendingUnmatch !== null}
        partnerName={pendingUnmatch?.fullName ?? "a partner"}
        busy={endingUid !== null}
        onCancel={() => setPendingUnmatch(null)}
        onConfirm={() => {
          if (!pendingUnmatch) return;
          const uid = pendingUnmatch.uid;
          void unmatch(uid).then(() => {
            setPendingUnmatch(null);
            setSelectedProfile(null);
          }).catch(() => {});
        }}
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
