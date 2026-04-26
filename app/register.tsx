import { useRouter } from "expo-router";
import { useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getGlobalStyles } from "../constants/GlobalStyles";

import RegisterForm from "../components/auth/RegisterForm";
import { useRegister } from "../hooks/useRegister";

export default function Register() {
  const router = useRouter();
  const theme = useColorScheme() ?? "light";
  const styles = getGlobalStyles(theme);

  const register = useRegister(() => {
    router.replace("/onboarding");
  });

  return (
    <SafeAreaView style={styles.container}>
      <RegisterForm {...register} styles={styles} onSubmit={register.handleRegister} 
      onNavigateLogin={() => router.push("/login")}/>
    </SafeAreaView>
  );
}