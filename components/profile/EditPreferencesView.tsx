import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { Interest, UserPreferences } from "../../services/userService";

type Props = {
  interest: Interest;
  setInterest: (value: Interest) => void;
  minAge: string;
  setMinAge: (value: string) => void;
  maxAge: string;
  setMaxAge: (value: string) => void;
  smoking: NonNullable<UserPreferences["smoking"]>;
  setSmoking: (v: NonNullable<UserPreferences["smoking"]>) => void;
  hasChildren: NonNullable<UserPreferences["hasChildren"]>;
  setHasChildren: (v: NonNullable<UserPreferences["hasChildren"]>) => void;
  pets: NonNullable<UserPreferences["pets"]>;
  setPets: (v: NonNullable<UserPreferences["pets"]>) => void;
  loading: boolean;
  saving: boolean;
  save: () => void;
  goBack: () => void;
};

function ChoiceGroup<T extends string>({ title, value, onChange, options }: {
  title: string;
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <View style={{ marginBottom: 24 }}>
      <Text style={{ fontSize: 17, fontWeight: "600", marginBottom: 12, color: "#2f3542" }}>{title}</Text>
      <View style={{ gap: 8 }}>
        {options.map(option => (
          <TouchableOpacity key={option.value} onPress={() => onChange(option.value)}
            accessibilityRole="radio" accessibilityState={{ checked: value === option.value }}
            style={{ borderWidth: 1, borderColor: value === option.value ? "#ff4757" : "#dfe4ea",
              backgroundColor: value === option.value ? "#fff0f2" : "#fff",
              padding: 13, borderRadius: 12 }}>
            <Text style={{ color: value === option.value ? "#ff4757" : "#2f3542", fontWeight: "600" }}>{option.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const choices: { value: Interest; label: string }[] = [
  { value: "male", label: "Férfiak" },
  { value: "female", label: "Nők" },
  { value: "both", label: "Mindkettő" },
];

export default function EditPreferencesView({ interest, setInterest, minAge, setMinAge, maxAge, setMaxAge, smoking, setSmoking, hasChildren, setHasChildren, pets, setPets, loading, saving, save, goBack }: Props) {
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
              <Text style={{ fontSize: 20, fontWeight: "700", marginBottom: 16, color: "#2f3542" }}>További szűrők</Text>
              <ChoiceGroup title="Dohányzás" value={smoking} onChange={setSmoking} options={[
                { value: "any", label: "Nem számít" },
                { value: "never", label: "Csak nemdohányzók" },
              ]} />
              <ChoiceGroup title="Van gyermeke?" value={hasChildren} onChange={setHasChildren} options={[
                { value: "any", label: "Nem számít" },
                { value: "yes", label: "Csak akinek van gyermeke" },
                { value: "no", label: "Csak akinek nincs gyermeke" },
              ]} />
              <ChoiceGroup title="Háziállatok" value={pets} onChange={setPets} options={[
                { value: "any", label: "Nem számít" },
                { value: "no_cats", label: "Macskások kizárása" },
                { value: "no_dogs", label: "Kutyások kizárása" },
              ]} />
              <Text style={{ color: "#747d8c", marginBottom: 20 }}>
                A szigorú szűrőknél a hiányzó profiladatokat is kizárjuk, mert nem tudjuk ellenőrizni a feltételt.
              </Text>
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
