import { ActivityIndicator, Text, TextInput, TouchableOpacity, View } from "react-native";

type RegisterFormProps = {
  email: string;
  setEmail: (value: string) => void;
  password: string;
  setPassword: (value: string) => void;
  confirmPassword: string;
  setConfirmPassword: (value: string) => void;
  loading: boolean;
  onSubmit: () => void;
  styles: any;
};
export default function RegisterForm({
  email,
  setEmail,
  password,
  setPassword,
  confirmPassword,
  setConfirmPassword,
  loading,
  onSubmit,
  styles
}:RegisterFormProps) {
  return (
    <View style={styles.innerContainer}>
      <Text style={styles.title}>Regisztráció:</Text>

      <View style={styles.inputContainer}>
        <TextInput value={email} onChangeText={setEmail} style={styles.input} placeholder="Email" />
        <TextInput value={password} onChangeText={setPassword} secureTextEntry style={styles.input} placeholder="Jelszó" />
        <TextInput value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry style={styles.input} placeholder="Megerősítés" />
      </View>

      <TouchableOpacity onPress={onSubmit} disabled={loading} style={styles.mainButton}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>REGISZTRÁCIÓ</Text>}
      </TouchableOpacity>
    </View>
  );
}