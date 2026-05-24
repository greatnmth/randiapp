import { Stack, useRouter } from "expo-router";
import { ScrollView, Text, useColorScheme, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getGlobalStyles } from "../constants/GlobalStyles";

import OnboardingForm from "../components/onboarding/OnboardingForm";
import { useOnboarding } from "../hooks/UseOnboarding";

export default function Onboarding() {
  const router = useRouter();
  const theme = useColorScheme() ?? "light";
  const styles = getGlobalStyles(theme);

  const onboarding = useOnboarding(
    () => router.replace("/(tabs)"),
    () => router.replace("/login")
  );

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView
        contentContainerStyle={styles.onboardingContainer}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.onboardingHeader}>
          <Text style={styles.title}>Kezdjük el ✨</Text>
          <Text style={styles.progress}>
            {onboarding.images.length} / 8 kép
          </Text>
        </View>

        <View style={styles.formCard}>
          <OnboardingForm
              {...onboarding}
              onSubmit={onboarding.saveProfile}
              styles={styles}
              theme={theme}/>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}