import { useCallback, useState } from "react";
import { useFocusEffect, useRouter } from "expo-router";
import { ActivityIndicator, Modal, Image, Pressable, ScrollView, Text, View } from "react-native";
import { getMyBlockedUserIds, unblockUser } from "../services/safetyService";
import { getUserById, type UserProfile } from "../services/userService";

export default function BlockedUsersScreen() {
  const router = useRouter();
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyUid, setBusyUid] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState<UserProfile | null>(null);
  useFocusEffect(useCallback(() => {
    let active = true;
    setLoading(true); setError("");
    void (async () => {
      try {
        const ids = await getMyBlockedUserIds();
        const profiles = await Promise.all(ids.map(id => getUserById(id)));
        if (active) setUsers(profiles.filter((p): p is UserProfile => Boolean(p)));
      } catch (e) { if (active) setError(e instanceof Error ? e.message : "Betöltési hiba."); }
      finally { if (active) setLoading(false); }
    })();
    return () => { active = false; };
  }, []));
  const confirmUnblock = (profile: UserProfile) => setPending(profile);
  const doUnblock = async () => {
    if (!pending || busyUid) return;
    const uid = pending.uid;
    setBusyUid(uid);
    try { await unblockUser(uid); setUsers(prev => prev.filter(p => p.uid !== uid)); setPending(null); }
    catch (e) { setError(e instanceof Error ? e.message : "Hiba történt."); }
    finally { setBusyUid(null); }
  };
  return <View style={{ flex: 1, backgroundColor: "#f7f8fa" }}>
    <Modal visible={pending !== null} transparent animationType="fade" onRequestClose={() => { if (!busyUid) setPending(null); }}>
      <View style={{ flex: 1, justifyContent: "center", padding: 24, backgroundColor: "rgba(0,0,0,0.55)" }}>
        <View style={{ padding: 22, backgroundColor: "white", borderRadius: 18, gap: 14 }}>
          <Text style={{ fontSize: 20, fontWeight: "700" }}>Tiltás feloldása?</Text>
          <Text>Feloldod {pending?.fullName} tiltását? A régi párosítás és chat nem áll vissza.</Text>
          <Pressable disabled={busyUid !== null} onPress={() => void doUnblock()} style={{ padding: 14, backgroundColor: "#ff4757", borderRadius: 10 }}><Text style={{ color: "white", textAlign: "center", fontWeight: "700" }}>{busyUid ? "Folyamatban…" : "Igen, feloldom"}</Text></Pressable>
          <Pressable disabled={busyUid !== null} onPress={() => setPending(null)} style={{ padding: 14, backgroundColor: "#f1f2f6", borderRadius: 10 }}><Text style={{ textAlign: "center" }}>Mégse</Text></Pressable>
        </View>
      </View>
    </Modal>
    <Pressable onPress={() => router.back()} style={{ padding: 18 }}><Text>‹ Vissza</Text></Pressable>
    <Text style={{ fontSize: 24, fontWeight: "700", marginHorizontal: 18, marginBottom: 14 }}>Tiltott felhasználók</Text>
    {loading ? <ActivityIndicator color="#ff4757" /> : <ScrollView contentContainerStyle={{ padding: 18, gap: 12 }}>
      {error ? <Text style={{ color: "#c0392b" }}>{error}</Text> : null}
      {!users.length ? <Text>Nincs tiltott felhasználód.</Text> : null}
      {users.map(user => <View key={user.uid} style={{ backgroundColor: "white", borderRadius: 14, padding: 14, flexDirection: "row", alignItems: "center", gap: 12 }}>
        {user.profileImageUrl?.[0] ? <Image source={{ uri: user.profileImageUrl[0] }} style={{ width: 48, height: 48, borderRadius: 24 }} /> : null}
        <Text style={{ flex: 1, fontWeight: "700" }}>{user.fullName}</Text>
        <Pressable disabled={busyUid !== null} onPress={() => confirmUnblock(user)} style={{ padding: 10, backgroundColor: "#f1f2f6", borderRadius: 10 }}>
          <Text style={{ color: "#c0392b" }}>{busyUid === user.uid ? "…" : "Feloldás"}</Text>
        </Pressable>
      </View>)}
    </ScrollView>}
  </View>;
}
