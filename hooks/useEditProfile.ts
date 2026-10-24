import { useEffect, useState } from "react";
import { Alert } from "react-native";
import { useRouter } from "expo-router";
import { auth } from "../firebaseConfig";
import { getUserById, updateUserProfile, type EditableProfileFields, type UserProfile } from "../services/userService";

export function useEditProfile() {
  const router = useRouter();
  const [initial, setInitial] = useState<UserProfile | null>(null);
  const [form, setForm] = useState<Partial<EditableProfileFields>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      const user = auth.currentUser;
      if (!user) { router.replace("/login"); return; }
      try {
        const profile = await getUserById(user.uid);
        if (!active) return;
        if (!profile) { Alert.alert("Hiányzó profil", "Nem található a profilod."); router.back(); return; }
        setInitial(profile);
        setForm({
          fullName: profile.fullName ?? "", bio: profile.bio ?? "", city: profile.city ?? "",
          height: profile.height, education: profile.education ?? "", job: profile.job ?? "",
          relationshipGoal: profile.relationshipGoal, smoking: profile.smoking, drinking: profile.drinking,
          hasChildren: profile.hasChildren, wantsChildren: profile.wantsChildren,
          pets: profile.pets ?? [], interests: profile.interests ?? [],
        });
      } catch (e) { Alert.alert("Hiba", "Nem sikerült betölteni a profilodat."); }
      finally { if (active) setLoading(false); }
    };
    void load();
    return () => { active = false; };
  }, [router]);

  const set = <K extends keyof EditableProfileFields>(key: K, value: EditableProfileFields[K] | undefined) => {
    setForm(prev => ({...prev, [key]: value}));
  };
  const save = async () => {
    const user = auth.currentUser;
    if (!user || saving) return;
    if (!form.fullName?.trim()) { Alert.alert("Hiányzó adat", "Add meg a neved!"); return; }
    if (!form.bio?.trim()) { Alert.alert("Hiányzó adat", "Írj bemutatkozást!"); return; }
    if (form.height !== undefined && (!Number.isInteger(form.height) || form.height < 100 || form.height > 250)) {
      Alert.alert("Érvénytelen magasság", "A magasság 100 és 250 cm közötti egész szám lehet."); return;
    }
    const changes: Partial<EditableProfileFields> = {
      ...form, fullName:form.fullName.trim(), bio:form.bio.trim(),
      city:form.city?.trim() || undefined, education:form.education?.trim() || undefined,
      job:form.job?.trim() || undefined,
    };
    setSaving(true);
    try { await updateUserProfile(user.uid, changes); Alert.alert("Sikeres mentés", "A profiladataid frissültek.", [{text:"Rendben",onPress:()=>router.back()}]); }
    catch (e) { Alert.alert("Mentési hiba", e instanceof Error ? e.message : "Nem sikerült menteni."); }
    finally { setSaving(false); }
  };
  return { initial, form, loading, saving, set, setForm, save };
}
