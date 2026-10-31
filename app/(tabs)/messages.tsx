import ConversationsView from "../../components/chat/ConversationsView";
import { useConversations } from "../../hooks/useConversations";
export default function MessagesScreen() {
  const state = useConversations();
  return <ConversationsView {...state} />;
}
