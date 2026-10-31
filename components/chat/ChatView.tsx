import { ActivityIndicator, FlatList, KeyboardAvoidingView, Platform, Pressable, Text, TextInput, View } from "react-native";
import type { ReturnTypeUseChat } from "../../hooks/chatTypes";

export default function ChatView({ chat }: { chat: ReturnTypeUseChat }) {
  return <KeyboardAvoidingView style={{ flex: 1, backgroundColor: "#f7f8fa" }} behavior={Platform.OS === "ios" ? "padding" : undefined} keyboardVerticalOffset={90}>
    <View style={{ padding: 16, backgroundColor: "white", borderBottomWidth: 1, borderColor: "#eee" }}><Text style={{ fontSize: 20, fontWeight: "700" }}>{chat.partner?.fullName ?? "Beszélgetés"}</Text></View>
    {chat.loading ? <ActivityIndicator style={{ flex: 1 }} color="#ff4757" /> : <FlatList data={chat.messages} keyExtractor={item => item.id} contentContainerStyle={{ padding: 16, flexGrow: 1, justifyContent: "flex-end" }}
      ListEmptyComponent={chat.error ? null : <Text style={{ textAlign: "center", color: "#777" }}>Még nincsenek üzenetek. Írj elsőként!</Text>}
      renderItem={({ item }) => { const mine = item.senderId === chat.myUid; return <View style={{ alignSelf: mine ? "flex-end" : "flex-start", backgroundColor: mine ? "#ff4757" : "#e8e9ee", padding: 12, borderRadius: 16, maxWidth: "82%", marginBottom: 10 }}><Text style={{ color: mine ? "white" : "#222", fontSize: 16 }}>{item.text}</Text></View>; }} />}
    {chat.error ? <Text style={{ color: "#c0392b", paddingHorizontal: 16, paddingVertical: 8 }}>{chat.error}</Text> : null}
    <View style={{ flexDirection: "row", alignItems: "flex-end", padding: 12, backgroundColor: "white", gap: 8 }}>
      <TextInput accessibilityLabel="Üzenet" value={chat.text} onChangeText={chat.setText} placeholder="Üzenet írása..." multiline maxLength={1000} editable={chat.authorized && !chat.sending} style={{ flex: 1, minHeight: 42, maxHeight: 110, backgroundColor: "#f2f3f5", borderRadius: 20, paddingHorizontal: 14, paddingVertical: 10 }} />
      <Pressable accessibilityRole="button" disabled={!chat.authorized || chat.sending || !chat.text.trim()} onPress={() => void chat.send()} style={{ backgroundColor: "#ff4757", borderRadius: 20, paddingHorizontal: 16, paddingVertical: 12, opacity: !chat.authorized || chat.sending || !chat.text.trim() ? 0.5 : 1 }}><Text style={{ color: "white", fontWeight: "700" }}>Küldés</Text></Pressable>
    </View>
  </KeyboardAvoidingView>;
}
