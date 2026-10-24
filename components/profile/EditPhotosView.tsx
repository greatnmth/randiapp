import { ActivityIndicator, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useEditPhotos } from "../../hooks/useEditPhotos";

type Props = ReturnType<typeof useEditPhotos>;
const color = "#ff4757";

export default function EditPhotosView({ photos, loading, saving, pickPhotos, removePhoto, movePhoto, save, goBack }: Props) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
        <TouchableOpacity onPress={goBack} disabled={saving} accessibilityLabel="Vissza" style={{ marginBottom: 20 }}>
          <Ionicons name="arrow-back" size={27} color="#2f3542" />
        </TouchableOpacity>
        <Text style={{ fontSize: 25, fontWeight: "700", color: "#2f3542" }}>Profilképek szerkesztése</Text>
        <Text style={{ color: "#747d8c", marginTop: 8, marginBottom: 20 }}>
          Legalább 1, legfeljebb 8 kép. Az első kép lesz a fő profilképed.
        </Text>
        {loading ? <ActivityIndicator size="large" color={color} /> : (
          <>
            <Text style={{ marginBottom: 12, fontWeight: "600" }}>{photos.length}/8 kép</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
              {photos.map((uri, index) => (
                <View key={`${uri}-${index}`} style={{ width: "47%", borderRadius: 12, overflow: "hidden", borderWidth: 1, borderColor: "#e5e5e5" }}>
                  <Image source={{ uri }} style={{ width: "100%", height: 170 }} resizeMode="cover" />
                  <Text style={{ textAlign: "center", paddingTop: 7, fontWeight: "600" }}>{index === 0 ? "Fő kép" : `${index + 1}. kép`}</Text>
                  <View style={{ flexDirection: "row", justifyContent: "space-evenly", paddingVertical: 9 }}>
                    <TouchableOpacity disabled={saving || index === 0} onPress={() => movePhoto(index, -1)} accessibilityLabel="Kép előrébb">
                      <Ionicons name="arrow-back-circle-outline" size={28} color={index === 0 ? "#ccc" : "#2f3542"} />
                    </TouchableOpacity>
                    <TouchableOpacity disabled={saving || index === photos.length - 1} onPress={() => movePhoto(index, 1)} accessibilityLabel="Kép hátrébb">
                      <Ionicons name="arrow-forward-circle-outline" size={28} color={index === photos.length - 1 ? "#ccc" : "#2f3542"} />
                    </TouchableOpacity>
                    <TouchableOpacity disabled={saving} onPress={() => removePhoto(index)} accessibilityLabel="Kép eltávolítása">
                      <Ionicons name="trash-outline" size={25} color={color} />
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>
            <TouchableOpacity onPress={pickPhotos} disabled={saving || photos.length >= 8} style={{ marginTop: 20, borderWidth: 1, borderColor: color, borderRadius: 12, padding: 15, alignItems: "center" }}>
              <Text style={{ color, fontWeight: "700" }}>+ Képek hozzáadása</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={save} disabled={saving || photos.length === 0} style={{ marginTop: 16, borderRadius: 12, padding: 17, alignItems: "center", backgroundColor: color, opacity: saving ? 0.6 : 1 }}>
              {saving ? <ActivityIndicator color="#fff" /> : <Text style={{ color: "#fff", fontWeight: "700" }}>Változtatások mentése</Text>}
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
