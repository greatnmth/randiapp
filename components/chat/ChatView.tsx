import { useRouter } from "expo-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator, FlatList, Image, KeyboardAvoidingView, Modal,
  Platform, Pressable, Text, TextInput, View,
} from "react-native";
import type { ReturnTypeUseChat } from "../../hooks/chatTypes";
import type { ChatMessage } from "../../services/chatService";
import ConfirmUnmatchModal from "../common/ConfirmUnmatchModal";
import SafetyActions from "../common/SafetyActions";
import DiscoveryProfileDetails from "../discovery/DiscoveryProfileDetails";

type ChatRow =
  | { kind: "date"; id: string; label: string }
  | { kind: "message"; id: string; message: ChatMessage };

function dayKey(date: Date): string {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

function dayLabel(date: Date): string {
  const today = new Date();
  if (dayKey(date) === dayKey(today)) return "Ma";
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  if (dayKey(date) === dayKey(yesterday)) return "Tegnap";
  return date.toLocaleDateString("hu-HU", { year: "numeric", month: "long", day: "numeric" });
}

function timeLabel(message: ChatMessage): string {
  return message.createdAt
    ? message.createdAt.toDate().toLocaleTimeString("hu-HU", { hour: "2-digit", minute: "2-digit" })
    : "Küldés…";
}

export default function ChatView({ chat }: { chat: ReturnTypeUseChat }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [safetyOpen, setSafetyOpen] = useState(false);
  const router = useRouter();
  const listRef = useRef<FlatList<ChatRow>>(null);
  const initialScrollDone = useRef(false);
  const lastMessageId = chat.messages[chat.messages.length - 1]?.id;

  const rows = useMemo<ChatRow[]>(() => {
    const result: ChatRow[] = [];
    let previousDay: string | null = null;
    for (const message of chat.messages) {
      if (message.createdAt) {
        const date = message.createdAt.toDate();
        const key = dayKey(date);
        if (key !== previousDay) {
          result.push({ kind: "date", id: `date-${message.id}`, label: dayLabel(date) });
          previousDay = key;
        }
      }
      result.push({ kind: "message", id: `message-${message.id}`, message });
    }
    return result;
  }, [chat.messages]);

  useEffect(() => {
    
    if (lastMessageId && initialScrollDone.current) {
      listRef.current?.scrollToEnd({ animated: true });
    }
  }, [lastMessageId]);

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: "#f7f8fa" }}
      behavior={Platform.OS === "ios" ? "padding" : undefined} keyboardVerticalOffset={90}>
      <View style={{ flexDirection: "row", alignItems: "center", backgroundColor: "white", borderBottomWidth: 1, borderColor: "#eee" }}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Beszélgetőpartner profiljának megtekintése"
          disabled={!chat.partner}
          onPress={() => setProfileOpen(true)}
          style={{ flex: 1, paddingHorizontal: 16, paddingVertical: 10, flexDirection: "row", alignItems: "center", gap: 12 }}>
          {chat.partner?.profileImageUrl?.[0]
            ? <Image source={{ uri: chat.partner.profileImageUrl[0] }} style={{ width: 44, height: 44, borderRadius: 22 }} />
            : <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: "#eee", alignItems: "center", justifyContent: "center" }}><Text>👤</Text></View>}
          <Text numberOfLines={1} style={{ fontSize: 20, fontWeight: "700", flex: 1 }}>{chat.partner?.fullName ?? "Beszélgetés"}</Text>
          <Text style={{ color: "#747d8c", fontSize: 12 }}>Profil ›</Text>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Beszélgetés további lehetőségei"
          onPress={() => setMenuOpen(v => !v)} style={{ padding: 18 }}>
          <Text style={{ fontSize: 24, fontWeight: "700", color: "#57606f" }}>⋮</Text>
        </Pressable>
      </View>
      {menuOpen && chat.authorized && chat.partner ? (
        <View style={{ backgroundColor: "white", borderBottomWidth: 1, borderColor: "#eee" }}>
          <Pressable accessibilityRole="button"
            onPress={() => { setMenuOpen(false); setConfirmOpen(true); }}
            style={{ padding: 16 }}>
            <Text style={{ color: "#c0392b", fontWeight: "700" }}>Párosítás és chat megszüntetése…</Text>
          </Pressable>
          <Pressable accessibilityRole="button"
            onPress={() => { setMenuOpen(false); setSafetyOpen(true); }}
            style={{ padding: 16 }}>
            <Text style={{ color: "#c0392b", fontWeight: "700" }}>Felhasználó tiltása / jelentése…</Text>
          </Pressable>
        </View>
      ) : null}
      {chat.partner ? (
        <SafetyActions userId={chat.partner.uid} name={chat.partner.fullName}
          hideTrigger externalOpen={safetyOpen} onExternalClose={() => setSafetyOpen(false)}
          onBlocked={() => router.replace("/(tabs)/messages")} />
      ) : null}
      <ConfirmUnmatchModal
        visible={confirmOpen}
        partnerName={chat.partner?.fullName ?? "a partner"}
        busy={chat.ending}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          void chat.unmatch().then(() => {
            setConfirmOpen(false);
            router.replace("/(tabs)/messages");
          }).catch(() => {});
        }}
      />
      <Modal visible={profileOpen && !!chat.partner} animationType="slide" onRequestClose={() => setProfileOpen(false)}>
        {chat.partner ? (
          <DiscoveryProfileDetails profile={chat.partner} onClose={() => setProfileOpen(false)} />
        ) : null}
      </Modal>

      {chat.loading ? <ActivityIndicator style={{ flex: 1 }} color="#ff4757" /> : (
        <FlatList
          ref={listRef}
          data={rows}
          keyExtractor={item => item.id}
          contentContainerStyle={{ padding: 16, flexGrow: 1, justifyContent: "flex-end" }}
          onContentSizeChange={() => {
            if (!initialScrollDone.current && rows.length > 0) {
              listRef.current?.scrollToEnd({ animated: false });
              initialScrollDone.current = true;
            }
          }}
          ListEmptyComponent={chat.error ? null : <Text style={{ textAlign: "center", color: "#777" }}>Még nincsenek üzenetek. Írj elsőként!</Text>}
          renderItem={({ item }) => {
            if (item.kind === "date") {
              return <View style={{ alignItems: "center", marginVertical: 14 }}>
                <Text style={{ color: "#747d8c", backgroundColor: "#e9ebef", paddingHorizontal: 12, paddingVertical: 5, borderRadius: 14, fontSize: 12 }}>{item.label}</Text>
              </View>;
            }
            const mine = item.message.senderId === chat.myUid;
            return <View style={{ alignSelf: mine ? "flex-end" : "flex-start", backgroundColor: mine ? "#ff4757" : "#e8e9ee", padding: 12, borderRadius: 16, maxWidth: "82%", marginBottom: 10 }}>
              <Text style={{ color: mine ? "white" : "#222", fontSize: 16 }}>{item.message.text}</Text>
              <Text style={{ color: mine ? "#ffe1e5" : "#666", fontSize: 11, marginTop: 5, textAlign: "right" }}>{timeLabel(item.message)}</Text>
            </View>;
          }}
        />
      )}

      {chat.error ? <Text style={{ color: "#c0392b", paddingHorizontal: 16, paddingVertical: 8 }}>{chat.error}</Text> : null}
      <View style={{ flexDirection: "row", alignItems: "flex-end", padding: 12, backgroundColor: "white", gap: 8 }}>
        <TextInput accessibilityLabel="Üzenet" value={chat.text} onChangeText={chat.setText} placeholder="Üzenet írása..." multiline maxLength={1000} editable={chat.authorized && !chat.sending} style={{ flex: 1, minHeight: 42, maxHeight: 110, backgroundColor: "#f2f3f5", borderRadius: 20, paddingHorizontal: 14, paddingVertical: 10 }} />
        <Pressable accessibilityRole="button" disabled={!chat.authorized || chat.sending || !chat.text.trim()} onPress={() => void chat.send()} style={{ backgroundColor: "#ff4757", borderRadius: 20, minWidth: 72, alignItems: "center", paddingHorizontal: 16, paddingVertical: 12, opacity: !chat.authorized || chat.sending || !chat.text.trim() ? 0.5 : 1 }}>
          {chat.sending ? <ActivityIndicator size="small" color="white" /> : <Text style={{ color: "white", fontWeight: "700" }}>Küldés</Text>}
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}
