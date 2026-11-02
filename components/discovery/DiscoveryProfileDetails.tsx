import { Ionicons } from "@expo/vector-icons";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import type { UserProfile } from "../../services/userService";
import { calculateAge } from "../../utils/calculateAge";
import SafetyActions from "../common/SafetyActions";

type Props = {
  profile: UserProfile;
  onClose: () => void;
};

const genderLabel = (gender: UserProfile["gender"]) =>
  gender === "male" ? "Férfi" : gender === "female" ? "Nő" : "Egyéb";

const frequencyLabel = (value?: string) =>
  value === "never" ? "Soha" : value === "sometimes" ? "Alkalmanként" : value === "regularly" ? "Rendszeresen" : undefined;

const relationshipLabel = (value?: string) => {
  switch (value) {
    case "long_term": return "Hosszú távú kapcsolat";
    case "short_term": return "Rövid távú kapcsolat";
    case "open_to_anything": return "Nyitott vagyok";
    case "friends": return "Barátság";
    default: return undefined;
  }
};

const yesNo = (value?: string) => value === "yes" ? "Igen" : value === "no" ? "Nem" : undefined;
const wantsChildrenLabel = (value?: string) => value === "maybe" ? "Talán" : yesNo(value);
const petLabels: Record<string, string> = { dog: "Kutya", cat: "Macska", other: "Egyéb" };

export default function DiscoveryProfileDetails({ profile, onClose }: Props) {
  const fields: Array<[string, string | number | undefined]> = [
    ["Nem", genderLabel(profile.gender)],
    ["Lakhely", profile.city],
    ["Magasság", profile.height ? `${profile.height} cm` : undefined],
    ["Tanulmányok", profile.education],
    ["Foglalkozás", profile.job],
    ["Kapcsolati cél", relationshipLabel(profile.relationshipGoal)],
    ["Dohányzás", frequencyLabel(profile.smoking)],
    ["Alkoholfogyasztás", frequencyLabel(profile.drinking)],
    ["Van gyermeke", yesNo(profile.hasChildren)],
    ["Szeretne gyermeket", wantsChildrenLabel(profile.wantsChildren)],
    ["Háziállatok", profile.pets?.map(p => petLabels[p] ?? p).join(", ")],
  ];
  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={{ flexDirection: "row", alignItems: "center", padding: 16, borderBottomWidth: 1, borderColor: "#f1f2f6" }}>
        <TouchableOpacity onPress={onClose} accessibilityLabel="Vissza" style={{ padding: 8, marginRight: 12 }}>
          <Ionicons name="arrow-back" size={24} color="#2f3542" />
        </TouchableOpacity>
        <Text style={{ fontSize: 20, fontWeight: "700", color: "#2f3542", flex: 1 }}>Részletes profil</Text>
        <SafetyActions userId={profile.uid} name={profile.fullName} compact onBlocked={onClose} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 36 }}>
        <Text style={{ fontSize: 26, fontWeight: "800", color: "#2f3542", marginBottom: 12 }}>
          {profile.fullName}, {calculateAge(profile.birthDate)}
        </Text>
        {profile.profileImageUrl?.length ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 20 }}>
            {profile.profileImageUrl.map((uri, i) => (
              <Image key={`${uri}-${i}`} source={{ uri }} style={{ width: 230, height: 280, borderRadius: 16, marginRight: 10 }} />
            ))}
          </ScrollView>
        ) : null}
        {profile.bio?.trim() ? (
          <View style={{ marginBottom: 18 }}>
            <Text style={{ fontWeight: "700", fontSize: 17, marginBottom: 6, color: "#2f3542" }}>Bemutatkozás</Text>
            <Text style={{ fontSize: 15, lineHeight: 23, color: "#57606f" }}>{profile.bio}</Text>
          </View>
        ) : null}
        {fields.filter(([, value]) => value !== undefined && value !== "").map(([label, value]) => (
          <View key={label} style={{ paddingVertical: 11, borderBottomWidth: 1, borderColor: "#f1f2f6" }}>
            <Text style={{ color: "#747d8c", fontSize: 13, marginBottom: 3 }}>{label}</Text>
            <Text style={{ color: "#2f3542", fontSize: 16 }}>{value}</Text>
          </View>
        ))}
        {profile.interests?.length ? (
          <View style={{ marginTop: 18 }}>
            <Text style={{ fontSize: 17, fontWeight: "700", color: "#2f3542", marginBottom: 8 }}>Érdeklődési körök</Text>
            <Text style={{ fontSize: 15, lineHeight: 24, color: "#57606f" }}>{profile.interests.join(" • ")}</Text>
          </View>
        ) : null}
      </ScrollView>
    </View>
  );
}
