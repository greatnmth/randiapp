import { Ionicons } from "@expo/vector-icons";
import {
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type Props = {
  onOpenProfile: () => void;
  styles: any;
};

export default function DiscoveryView({
  onOpenProfile,
  styles,
}: Props) {
  return (
    <>
      <View style={styles.discoveryHeader}>
        <Text style={styles.discoveryTitle}>Felfedezés</Text>

        <TouchableOpacity
          style={styles.profileIconButton}
          onPress={onOpenProfile}
        >
          <Ionicons name="person-outline" size={24} color="#2f3542" />
        </TouchableOpacity>
      </View>

      <View style={styles.emptyState}>
        <Ionicons name="flame-outline" size={56} color="#ff4757" />
        <Text style={styles.placeholderText}>
          Itt jelennek majd meg a felfedezhető profilok.
        </Text>
      </View>
    </>
  );
}