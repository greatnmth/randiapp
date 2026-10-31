import { useRouter } from "expo-router";
import type { Timestamp } from "firebase/firestore";
import { ActivityIndicator, FlatList, Image, Pressable, Text, View } from "react-native";
import type { ConversationItem } from "../../hooks/useConversations";

type Props = { items: ConversationItem[]; loading: boolean; error: string | null; myUid: string };

function formatMessageTime(timestamp: Timestamp | null): string {
  if (!timestamp) return "";
  const date = timestamp.toDate();
  const now = new Date();
  const sameDay = date.toDateString() === now.toDateString();
  return sameDay
    ? date.toLocaleTimeString("hu-HU", { hour: "2-digit", minute: "2-digit" })
    : date.toLocaleDateString("hu-HU", { month: "2-digit", day: "2-digit" });
}

export default function ConversationsView({ items, loading, error, myUid }: Props) {
  const router = useRouter();
  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" color="#ff4757" />;
  return <View style={{ flex: 1, backgroundColor: "#f7f8fa", padding: 16 }}>
    <Text style={{ fontSize: 26, fontWeight: "700", marginBottom: 20 }}>Üzenetek</Text>
    {error ? <Text style={{ color: "#c0392b", marginBottom: 12 }}>{error}</Text> : null}
    <FlatList data={items} keyExtractor={item => item.id}
      ListEmptyComponent={<Text>Még nincs párod, akivel beszélgethetnél.</Text>}
      renderItem={({ item }) => <Pressable
        onPress={() => router.push({ pathname: "/chat/[matchId]", params: { matchId: item.id } })}
        style={{ flexDirection: "row", alignItems: "center", backgroundColor: "white", borderRadius: 16, padding: 14, marginBottom: 12 }}>
        {item.profile?.profileImageUrl?.[0]
          ? <Image source={{ uri: item.profile.profileImageUrl[0] }} style={{ width: 56, height: 56, borderRadius: 28, marginRight: 14 }} />
          : <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: "#eee", marginRight: 14 }} />}
        <View style={{ flex: 1, gap: 4 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <Text numberOfLines={1} style={{ fontSize: 18, fontWeight: "600", flex: 1 }}>{item.profile?.fullName ?? "Felhasználó"}</Text>
            <Text style={{ color: "#777", fontSize: 12, marginLeft: 8 }}>{formatMessageTime(item.lastMessage?.createdAt ?? null)}</Text>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <Text numberOfLines={1} style={{ color: item.unreadCount ? "#222" : "#777", fontWeight: item.unreadCount ? "700" : "400", flex: 1 }}>
            {item.lastMessage
              ? `${item.lastMessage.senderId === myUid ? "Te: " : ""}${item.lastMessage.text}`
              : "Még nincs üzenet – írj elsőként!"}
          </Text>
          {item.unreadCount > 0 ? <View style={{ minWidth: 24, height: 24, paddingHorizontal: 6, borderRadius: 12, backgroundColor: "#ff4757", justifyContent: "center", alignItems: "center" }}><Text style={{ color: "white", fontWeight: "700", fontSize: 12 }}>{item.unreadCount > 99 ? "99+" : item.unreadCount}</Text></View> : null}
          </View>
        </View>
      </Pressable>} />
  </View>;
}
