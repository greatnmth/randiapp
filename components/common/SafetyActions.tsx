import { useState } from "react";
import { ActivityIndicator, Modal, Pressable, Text, TextInput, View } from "react-native";
import { blockUser, reportReasons, reportUser, type ReportReason } from "../../services/safetyService";

type Props = { userId: string; name: string; onBlocked?: () => void; compact?: boolean; externalOpen?: boolean; onExternalClose?: () => void; hideTrigger?: boolean };
export default function SafetyActions({ userId, name, onBlocked, compact = false, externalOpen, onExternalClose, hideTrigger = false }: Props) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"menu" | "block" | "report">("menu");
  const [reason, setReason] = useState<ReportReason>("harassment");
  const [details, setDetails] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const close = () => { if (!busy) { setOpen(false); onExternalClose?.(); setMode("menu"); setError(""); } };
  const perform = async () => {
    if (busy) return;
    setBusy(true); setError("");
    try {
      if (mode === "block") { await blockUser(userId); setOpen(false); onExternalClose?.(); onBlocked?.(); }
      if (mode === "report") { await reportUser(userId, reason, details); setOpen(false); onExternalClose?.(); }
      setMode("menu");
    } catch (e) { setError(e instanceof Error ? e.message : "A művelet sikertelen."); }
    finally { setBusy(false); }
  };
  return <>
    {!hideTrigger && <Pressable accessibilityRole="button" accessibilityLabel={`${name} biztonsági lehetőségei`}
      onPress={() => setOpen(true)} style={{ padding: compact ? 10 : 14 }}>
      <Text style={{ color: "#57606f", fontWeight: "700" }}>{compact ? "⋮" : "⋮  Tiltás / jelentés"}</Text>
    </Pressable>}
    <Modal visible={externalOpen ?? open} transparent animationType="fade" onRequestClose={close}>
      <View style={{ flex: 1, justifyContent: "center", padding: 24, backgroundColor: "rgba(0,0,0,0.55)" }}>
        <View style={{ backgroundColor: "white", borderRadius: 18, padding: 22, gap: 12 }}>
          <Text style={{ fontSize: 20, fontWeight: "700" }}>{mode === "menu" ? `${name} – lehetőségek` : mode === "block" ? "Felhasználó tiltása?" : "Felhasználó jelentése"}</Text>
          {mode === "menu" ? <>
            <Pressable onPress={() => setMode("block")} style={{ padding: 12 }}><Text style={{ color: "#c0392b" }}>Felhasználó tiltása…</Text></Pressable>
            <Pressable onPress={() => setMode("report")} style={{ padding: 12 }}><Text>Felhasználó jelentése…</Text></Pressable>
          </> : mode === "block" ? <Text style={{ lineHeight: 22 }}>Biztosan letiltod {name} felhasználót? Nem fogtok egymásnak megjelenni, és a beszélgetés megszűnik. A tiltás később feloldható, de a korábbi match nem áll vissza automatikusan.</Text> : <>
            <Text>Válaszd ki a jelentés okát:</Text>
            {reportReasons.map(item => <Pressable key={item.value} onPress={() => setReason(item.value)} style={{ padding: 8, backgroundColor: reason === item.value ? "#ffe3e6" : "#f4f5f7", borderRadius: 8 }}><Text>{reason === item.value ? "◉" : "○"} {item.label}</Text></Pressable>)}
            <TextInput value={details} onChangeText={setDetails} maxLength={500} multiline placeholder="További részletek (nem kötelező)" style={{ minHeight: 70, borderWidth: 1, borderColor: "#ddd", borderRadius: 10, padding: 10 }} />
          </>}
          {error ? <Text style={{ color: "#c0392b" }}>{error}</Text> : null}
          {mode !== "menu" ? <Pressable disabled={busy} onPress={() => void perform()} style={{ backgroundColor: "#c0392b", borderRadius: 10, padding: 14, alignItems: "center" }}>
            {busy ? <ActivityIndicator color="white" /> : <Text style={{ color: "white", fontWeight: "700" }}>{mode === "block" ? "Igen, letiltom" : "Jelentés elküldése"}</Text>}
          </Pressable> : null}
          <Pressable disabled={busy} onPress={close} style={{ backgroundColor: "#f1f2f6", borderRadius: 10, padding: 14, alignItems: "center" }}><Text style={{ fontWeight: "700" }}>Mégse</Text></Pressable>
        </View>
      </View>
    </Modal>
  </>;
}
