import React from "react";
import { ActivityIndicator, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Stack } from "expo-router";
import type { EditableProfileFields, UserProfile } from "../../services/userService";

type Choice = { label: string; value: string };
const options: { key: keyof EditableProfileFields; label: string; choices: Choice[] }[] = [
  { key: "relationshipGoal", label: "Kapcsolati cél", choices: [{label:"Hosszú távú kapcsolat",value:"long_term"},{label:"Rövid távú kapcsolat",value:"short_term"},{label:"Nyitott vagyok",value:"open_to_anything"},{label:"Barátság",value:"friends"}] },
  { key: "smoking", label: "Dohányzás", choices: [{label:"Soha",value:"never"},{label:"Alkalmanként",value:"sometimes"},{label:"Rendszeresen",value:"regularly"}] },
  { key: "drinking", label: "Alkoholfogyasztás", choices: [{label:"Soha",value:"never"},{label:"Alkalmanként",value:"sometimes"},{label:"Rendszeresen",value:"regularly"}] },
  { key: "hasChildren", label: "Van gyermeked?", choices: [{label:"Igen",value:"yes"},{label:"Nem",value:"no"}] },
  { key: "wantsChildren", label: "Szeretnél gyermeket?", choices: [{label:"Igen",value:"yes"},{label:"Nem",value:"no"},{label:"Talán",value:"maybe"}] },
];
const petOptions: Choice[] = [{label:"Kutya",value:"dog"},{label:"Macska",value:"cat"},{label:"Egyéb",value:"other"}];
const interestOptions = ["Utazás", "Sport", "Zene", "Film", "Olvasás", "Főzés", "Természet", "Játékok", "Művészet", "Tánc"];
const palette = { accent: "#ff4757", text: "#2f3542", muted: "#747d8c", border: "#dfe4ea" };

type Props = {
  initial: UserProfile | null;
  form: Partial<EditableProfileFields>;
  loading: boolean;
  saving: boolean;
  set: <K extends keyof EditableProfileFields>(key: K, value: EditableProfileFields[K] | undefined) => void;
  setForm: React.Dispatch<React.SetStateAction<Partial<EditableProfileFields>>>;
  save: () => Promise<void>;
};

export default function EditProfileView({ initial, form, loading, saving, set, setForm, save }: Props) {
  const field = (label: string, key: "fullName" | "bio" | "city" | "education" | "job", multiline = false) => (
    <View style={{marginBottom: 16}} key={key}>
      <Text style={{fontWeight:"600", color:palette.text, marginBottom:7}}>{label}</Text>
      <TextInput value={(form[key] as string) ?? ""} onChangeText={v=>set(key,v)}
        multiline={multiline} style={{borderWidth:1,borderColor:palette.border,borderRadius:10,padding:12,color:palette.text,minHeight:multiline?105:46,textAlignVertical:"top"}}
        placeholder={label} placeholderTextColor="#a4b0be" />
    </View>
  );
  const chip = (label: string, selected: boolean, onPress: () => void) => (
    <TouchableOpacity key={label} onPress={onPress} style={{borderWidth:1,borderColor:selected?palette.accent:palette.border,backgroundColor:selected?"#fff0f2":"#fff",borderRadius:20,paddingVertical:9,paddingHorizontal:13,marginRight:8,marginBottom:8}}>
      <Text style={{color:selected?palette.accent:palette.text}}>{label}</Text>
    </TouchableOpacity>
  );
  if (loading) return <View style={{flex:1,justifyContent:"center"}}><ActivityIndicator size="large" color={palette.accent}/></View>;
  if (!initial) return null;
  return <View style={{flex:1,backgroundColor:"#fff"}}>
    <Stack.Screen options={{headerShown:true,title:"Profiladatok szerkesztése"}} />
    <ScrollView contentContainerStyle={{padding:20,paddingBottom:48}} keyboardShouldPersistTaps="handled">
      <Text style={{fontSize:22,fontWeight:"700",color:palette.text,marginBottom:8}}>Személyes adatok</Text>
      <Text style={{color:palette.muted,marginBottom:20}}>A keresési beállításokat és a képeket külön oldalon módosíthatod.</Text>
      {field("Megjelenített név","fullName")}
      {field("Bemutatkozás","bio",true)}
      {field("Lakhely (város)","city")}
      <Text style={{fontWeight:"600",color:palette.text,marginBottom:7}}>Magasság (cm)</Text>
      <TextInput keyboardType="number-pad" value={form.height === undefined ? "" : String(form.height)}
        onChangeText={v=>set("height",v.trim()===""?undefined:Number(v))}
        placeholder="Pl. 170" style={{borderWidth:1,borderColor:palette.border,borderRadius:10,padding:12,marginBottom:16,color:palette.text}} />
      {field("Tanulmányok","education")}
      {field("Foglalkozás","job")}
      {options.map(o=><View key={o.key} style={{marginBottom:14}}>
        <Text style={{fontWeight:"600",color:palette.text,marginBottom:8}}>{o.label}</Text>
        <View style={{flexDirection:"row",flexWrap:"wrap"}}>
          {chip("Nincs megadva",form[o.key]===undefined,()=>setForm(prev=>({...prev,[o.key]:undefined})))}
          {o.choices.map(c=>chip(c.label,form[o.key]===c.value,()=>setForm(prev=>({...prev,[o.key]:c.value}))))}
        </View>
      </View>)}
      <Text style={{fontWeight:"600",color:palette.text,marginBottom:8}}>Háziállatok</Text>
      <View style={{flexDirection:"row",flexWrap:"wrap",marginBottom:12}}>{petOptions.map(o=>chip(o.label,(form.pets??[]).includes(o.value as "dog"|"cat"|"other"),()=>set("pets",(form.pets??[]).includes(o.value as "dog"|"cat"|"other")?(form.pets??[]).filter(v=>v!==o.value):[...(form.pets??[]),o.value as "dog"|"cat"|"other"])) )}</View>
      <Text style={{fontWeight:"600",color:palette.text,marginBottom:8}}>Érdeklődési körök</Text>
      <View style={{flexDirection:"row",flexWrap:"wrap",marginBottom:18}}>{interestOptions.map(o=>chip(o,(form.interests??[]).includes(o),()=>set("interests",(form.interests??[]).includes(o)?(form.interests??[]).filter(v=>v!==o):[...(form.interests??[]),o])))}</View>
      <TouchableOpacity disabled={saving} onPress={()=>void save()} style={{backgroundColor:palette.accent,padding:16,borderRadius:12,alignItems:"center",opacity:saving?0.6:1}}>
        {saving?<ActivityIndicator color="#fff"/>:<Text style={{color:"#fff",fontWeight:"700",fontSize:16}}>Változtatások mentése</Text>}
      </TouchableOpacity>
    </ScrollView>
  </View>;
}
