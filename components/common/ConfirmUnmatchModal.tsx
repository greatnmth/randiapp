import { ActivityIndicator, Modal, Pressable, Text, View } from "react-native";

type Props = {
  visible: boolean;
  partnerName: string;
  busy: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function ConfirmUnmatchModal({
  visible, partnerName, busy, onCancel, onConfirm,
}: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={() => { if (!busy) onCancel(); }}>
      <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.55)", justifyContent: "center", padding: 24 }}>
        <View style={{ backgroundColor: "white", borderRadius: 20, padding: 24, gap: 16 }}>
          <Text style={{ fontSize: 21, fontWeight: "700", color: "#2f3542" }}>
            Párosítás megszüntetése?
          </Text>
          <Text style={{ fontSize: 15, color: "#57606f", lineHeight: 22 }}>
            Biztosan megszünteted a párosítást {partnerName} felhasználóval?
            A párosítás és a beszélgetés eltűnik mindkettőtök listájából.
            A korábbi üzenetek többé nem lesznek elérhetők.
          </Text>
          <Pressable accessibilityRole="button" disabled={busy} onPress={onCancel}
            style={{ padding: 14, borderRadius: 12, backgroundColor: "#f1f2f6", alignItems: "center" }}>
            <Text style={{ fontWeight: "700", color: "#2f3542" }}>Mégse – megtartom a párosítást</Text>
          </Pressable>
          <Pressable accessibilityRole="button" disabled={busy} onPress={onConfirm}
            style={{ padding: 14, borderRadius: 12, backgroundColor: "#c0392b", alignItems: "center", opacity: busy ? 0.5 : 1 }}>
            {busy ? <ActivityIndicator color="white" /> :
              <Text style={{ fontWeight: "700", color: "white" }}>Igen, párosítás megszüntetése</Text>}
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
