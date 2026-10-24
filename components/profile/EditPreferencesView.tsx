import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { Interest } from "../../services/userService";

type Props = {
  interest: Interest;
  setInterest: (value: Interest) => void;
  minAge: string;
  setMinAge: (value: string) => void;
  maxAge: string;
  setMaxAge: (value: string) => void;
  loading: boolean;
  saving: boolean;
  save: () => void;
  goBack: () => void;
};

const choices: { value: Interest; label: string }[] = [
  { value: "male", label: "Férfiak" },
  { value: "female", label: "Nők" },
  { value: "both", label: "Mindkettő" },
];

export default function EditPreferencesView({ interest, setInterest, minAge, setMinAge, maxAge, setMaxAge, loading, saving, save, goBack }: Props) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
          <TouchableOpacity onPress={goBack} accessibilityRole="button" style={{ marginBottom: 20 }}>
            <Text style={{ color: "#ff4757", fontSize: 16 }}>← Vissza</Text>
          </TouchableOpacity>
          <Text style={{ fontSize: 25, fontWeight: "700", color: "#2f3542", marginBottom: 8 }}>Keresési preferenciák</Text>
          <Text style={{ color: "#747d8c", marginBottom: 24 }}>Állítsd be, kikkel szeretnél találkozni a Felfedezés oldalon.</Text>
          {loading ? <ActivityIndicator size="large" color="#ff4757" /> : (
            <>
              <Text style={{ fontSize: 17, fontWeight: "600", marginBottom: 12 }}>Kit keresel?</Text>
              <View style={{ flexDirection: "row", gap: 8, marginBottom: 26 }}>
                {choices.map((option) => (
                  <TouchableOpacity key={option.value} onPress={() => setInterest(option.value)}
                    accessibilityRole="radio" accessibilityState={{ checked: interest === option.value }}
                    style={{ flex: 1, borderWidth: 1, borderColor: interest === option.value ? "#ff4757" : "#dfe4ea", backgroundColor: interest === option.value ? "#fff0f2" : "#fff", paddingVertical: 13, borderRadius: 12, alignItems: "center" }}>
                    <Text style={{ fontWeight: "600", color: interest === option.value ? "#ff4757" : "#2f3542" }}>{option.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <Text style={{ fontSize: 17, fontWeight: "600", marginBottom: 12 }}>Preferált életkor</Text>
              <View style={{ flexDirection: "row", gap: 14 }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ marginBottom: 8, color: "#57606f" }}>Minimum</Text>
                  <TextInput value={minAge} onChangeText={setMinAge} keyboardType="number-pad" maxLength={3}
                    style={{ borderWidth: 1, borderColor: "#dfe4ea", borderRadius: 12, padding: 14, fontSize: 17, color: "#2f3542" }} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ marginBottom: 8, color: "#57606f" }}>Maximum</Text>
                  <TextInput value={maxAge} onChangeText={setMaxAge} keyboardType="number-pad" maxLength={3}
                    style={{ borderWidth: 1, borderColor: "#dfe4ea", borderRadius: 12, padding: 14, fontSize: 17, color: "#2f3542" }} />
                </View>
              </View>
              <Text style={{ color: "#747d8c", marginTop: 12, marginBottom: 28 }}>A Felfedezés csak akkor mutat egy profilt, ha mindkettőtök nemi és életkori preferenciái megfelelnek egymásnak. A már korábban kedvelt vagy elutasított profilok továbbra sem jelennek meg újra.</Text>
              <TouchableOpacity onPress={save} disabled={saving} accessibilityRole="button"
                style={{ backgroundColor: saving ? "#ff8b96" : "#ff4757", borderRadius: 14, padding: 17, alignItems: "center" }}>
                {saving ? <ActivityIndicator color="#fff" /> : <Text style={{ color: "#fff", fontWeight: "700", fontSize: 16 }}>Változtatások mentése</Text>}
              </TouchableOpacity>
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
