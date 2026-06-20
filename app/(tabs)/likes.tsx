import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  View,
} from "react-native";

import { useColorScheme } from "react-native";
import { getGlobalStyles } from "../../constants/GlobalStyles";
import { useMatches } from "../../hooks/useMatches";

export default function LikesScreen() {
  const theme = useColorScheme() ?? "light";
  const styles = getGlobalStyles(theme);

  const { matches, loading } = useMatches();

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#ff4757" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.discoveryHeader}>
        <Text style={styles.discoveryTitle}>Párok</Text>
      </View>

      {matches.map((match) => (
        <View
          key={match.uid}
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 16,
            marginHorizontal: 20,
            marginBottom: 16,
            padding: 16,
            backgroundColor: "#fff",
            borderRadius: 20,
          }}
        >
          <Image
            source={{ uri: match.profileImageUrl?.[0] }}
            style={{
              width: 70,
              height: 70,
              borderRadius: 35,
            }}
          />

          <Text
            style={{
              fontSize: 18,
              fontWeight: "700",
            }}
          >
            {match.fullName}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}