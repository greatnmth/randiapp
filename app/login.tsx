import { Stack, useRouter } from "expo-router";
import { KeyboardAvoidingView, Platform, ScrollView, useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import LoginForm from "../components/auth/LoginForm";
import { getGlobalStyles } from "../constants/GlobalStyles";
import { useLogin } from "../hooks/useLogin";


export default function Login() {
  const router = useRouter();
  const theme = useColorScheme() ?? "light";
  const styles = getGlobalStyles(theme);

  const login = useLogin((path) => router.replace("/(tabs)"));

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContainer}
            keyboardShouldPersistTaps="handled"
            bounces={false}
          >
            <LoginForm
              {...login}
              onSubmit={login.handleLogin}
              onNavigateRegister={() => router.push("/register")}
              styles={styles}
            />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
}