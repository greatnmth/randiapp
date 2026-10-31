import { Stack, useLocalSearchParams } from "expo-router";
import ChatView from "../../components/chat/ChatView";
import { useChat } from "../../hooks/useChat";
export default function ChatScreen() {
  const { matchId } = useLocalSearchParams<{ matchId: string }>();
  const chat = useChat(typeof matchId === "string" ? matchId : "");
  return <><Stack.Screen options={{ title: chat.partner?.fullName ?? "Beszélgetés", headerShown: true }} /><ChatView chat={chat} /></>;
}
