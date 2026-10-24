import EditPreferencesView from "../components/profile/EditPreferencesView";
import { useEditPreferences } from "../hooks/useEditPreferences";

export default function EditPreferences() {
  const preferences = useEditPreferences();
  return <EditPreferencesView {...preferences} />;
}
