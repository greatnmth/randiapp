import { ActivityIndicator, Text, TextInput, TouchableOpacity, View } from "react-native";

type LoginFormProps = {
  email: string;
  setEmail: (v: string) => void;
  password: string;
  setPassword: (v: string) => void;
  loading: boolean;
  onSubmit: () => void;
  onNavigateRegister: () => void;
  styles: any;
};

export default function LoginForm({
  email,
  setEmail,
  password,
  setPassword,
  loading,
  onSubmit,
  onNavigateRegister,
  styles
}: LoginFormProps) {
  return (
    <View style={[styles.innerContainer, { justifyContent: "center" }]}>
      <Text style={styles.title}>Bejelentkezés:</Text>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Email"
          placeholderTextColor="#999"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          style={styles.input}
          keyboardType="email-address"
        />
        <TextInput
          placeholder="Jelszó"
          placeholderTextColor="#999"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
        />
      </View>

      <TouchableOpacity style={styles.secondaryButton} onPress={onSubmit} disabled={loading}>
        {loading
          ? <ActivityIndicator color="#fff" />
          : <Text style={styles.buttonText}>BEJELENTKEZÉS</Text>}
      </TouchableOpacity>

      <TouchableOpacity onPress={onNavigateRegister} style={styles.linkButton}>
        <Text style={styles.linkText}>
          Még nincs fiókod? <Text style={styles.linkBold}>Regisztrálj!</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}