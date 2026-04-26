import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import { ActivityIndicator, Image, Text, TextInput, TouchableOpacity, View } from "react-native";

type Props = {
  fullName: string;
  setFullName: (v: string) => void;
  age: string;
  setAge: (v: string) => void;
  gender: string;
  setGender: (v: any) => void;
  interest: string;
  setInterest: (v: any) => void;
  images: string[];
  pickImage: () => void;
  removeImage: (i: number) => void;
  loading: boolean;
  onSubmit: () => void;
  styles: any;
  theme: string;
};

export default function OnboardingForm(props: Props) {
  const {
    fullName, setFullName,
    age, setAge,
    gender, setGender,
    interest, setInterest,
    images, pickImage, removeImage,
    loading, onSubmit,
    styles
  } = props;

  return (
    <View style={{ gap: 16 }}>
      
      {/* IMAGES */}
      <View style={styles.imageGrid}>
        {images.map((uri, i) => (
          <View key={i} style={styles.imageWrapper}>
            <Image source={{ uri }} style={styles.gridImage} />

            <TouchableOpacity
              style={styles.removeBadge}
              onPress={() => removeImage(i)}
            >
              <Ionicons name="close" size={14} color="#fff" />
            </TouchableOpacity>
          </View>
        ))}

        {images.length < 8 && (
          <TouchableOpacity
            style={styles.addImageCard}
            onPress={pickImage}
          >
            <Ionicons name="add" size={28} color="#a4b0be" />
            <Text style={styles.addImageText}>
              {images.length}/8
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* INPUTS */}
      <View style={styles.inputContainer}>
        <TextInput
          value={fullName}
          onChangeText={setFullName}
          placeholder="Teljes név"
          style={styles.input}
        />

        <TextInput
          value={age}
          onChangeText={setAge}
          placeholder="Kor"
          keyboardType="numeric"
          style={styles.input}
        />
      </View>

      {/* PICKERS */}
      <View style={{ gap: 10 }}>
        <Picker selectedValue={gender} onValueChange={setGender}>
          <Picker.Item label="Férfi" value="male" />
          <Picker.Item label="Nő" value="female" />
        </Picker>

        <Picker selectedValue={interest} onValueChange={setInterest}>
          <Picker.Item label="Nők" value="female" />
          <Picker.Item label="Férfiak" value="male" />
          <Picker.Item label="Mindenki" value="both" />
        </Picker>
      </View>

      {/* SUBMIT */}
      <TouchableOpacity
        style={styles.mainButton}
        onPress={onSubmit}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Folytatás</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}