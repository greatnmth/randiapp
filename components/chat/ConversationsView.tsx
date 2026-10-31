import { ActivityIndicator, FlatList, Image, Pressable, Text, View } from "react-native";
import { useRouter } from "expo-router";
import type { ConversationItem } from "../../hooks/useConversations";

type Props = { items: ConversationItem[]; loading: boolean; error: string | null };
export default function ConversationsView({ items, loading, error }: Props) {
  const router = useRouter();
  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" color="#ff4757" />;
  return <View style={{ flex: 1, backgroundColor: "#f7f8fa", padding: 16 }}>
    <Text style={{ fontSize: 26, fontWeight: "700", marginBottom: 20 }}>Üzenetek</Text>
    {error ? <Text style={{ color: "#c0392b", marginBottom: 12 }}>{error}</Text> : null}
    <FlatList data={items} keyExtractor={item => item.id} ListEmptyComponent={<Text>Még nincs párod, akivel beszélgethetnél.</Text>}
      renderItem={({ item }) => <Pressable onPress={() => router.push({ pathname: "/chat/[matchId]", params: { matchId: item.id } })}
        style={{ flexDirection: "row", alignItems: "center", backgroundColor: "white", borderRadius: 16, padding: 14, marginBottom: 12 }}>
        {item.profile?.profileImageUrl?.[0] ? <Image source={{ uri: item.profile.profileImageUrl[0] }} style={{ width: 56, height: 56, borderRadius: 28, marginRight: 14 }} /> : <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: "#eee", marginRight: 14 }} />}
        <View><Text style={{ fontSize: 18, fontWeight: "600" }}>{item.profile?.fullName ?? "Felhasználó"}</Text><Text style={{ color: "#777" }}>Beszélgetés megnyitása</Text></View>
      </Pressable>} />
  </View>;
}
