import { Stack, useRouter } from "expo-router";
import { useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getGlobalStyles } from "../constants/GlobalStyles";
import { auth } from "../firebaseConfig";

import HomeView from "../components/home/HomeView";
import { useHome } from "../hooks/useHome";

export default function Home() {
  const router = useRouter();
  const theme = useColorScheme() ?? "light";
  const styles = getGlobalStyles(theme);

  const home = useHome(() => router.replace("/login"));

  return (
    <SafeAreaView style={[styles.container, { paddingHorizontal: 20 }]}>
      <Stack.Screen options={{ headerShown: false }} />

      <HomeView
        {...home}
        onLogout={home.handleLogout}
        styles={styles}
        email={auth.currentUser?.email}
      />
    </SafeAreaView>
  );
}