import { useRouter } from "expo-router";
import { useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import DiscoveryView from "../../components/discovery/DiscoveryView";
import { getGlobalStyles } from "../../constants/GlobalStyles";
import { useDiscovery } from "../../hooks/useDiscovery";

export default function DiscoveryScreen() {
  const router = useRouter();
  const theme = useColorScheme() ?? "light";
  const styles = getGlobalStyles(theme);
const {
  profiles,
  loading,
  error,
  handleLike,
  handleDislike,
  matchVisible,
  matchedUser,
  myProfile,
  closeMatchModal,
} = useDiscovery();
  

  return (
    <SafeAreaView style={styles.container}>
            <DiscoveryView
        styles={styles}
        profiles={profiles}
        loading={loading}
        error={error}
        onOpenProfile={() => router.push("/home")}
        onLike={handleLike}
        onDislike={handleDislike}
        matchVisible={matchVisible}
        matchedUser={matchedUser}
        myProfile={myProfile}
  onCloseMatchModal={closeMatchModal}
/>
    </SafeAreaView>
  );
}