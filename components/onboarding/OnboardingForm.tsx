import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useState } from "react";
import {
  ActivityIndicator,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import type {
  ChildrenPreference,
  Frequency,
  Gender,
  Interest,
  PetType,
  RelationshipGoal,
} from "../../services/userService";
import { calculateAge } from "../../utils/calculateAge";

type Props = {
  step: number;
  totalSteps: number;
  nextStep: () => void;
  previousStep: () => void;

  fullName: string;
  setFullName: (value: string) => void;

  birthDate: Date | null;
  setBirthDate: (value: Date | null) => void;

  gender: Gender;
  setGender: (value: Gender) => void;

  interest: Interest;
  setInterest: (value: Interest) => void;

  bio: string;
  setBio: (value: string) => void;

  city: string;
  setCity: (value: string) => void;

  height: string;
  setHeight: (value: string) => void;

  relationshipGoal?: RelationshipGoal;
  setRelationshipGoal: (
    value: RelationshipGoal | undefined
  ) => void;

  smoking?: Frequency;
  setSmoking: (value: Frequency | undefined) => void;

  drinking?: Frequency;
  setDrinking: (value: Frequency | undefined) => void;

  hasChildren?: "yes" | "no";
  setHasChildren: (
    value: "yes" | "no" | undefined
  ) => void;

  wantsChildren?: ChildrenPreference;
  setWantsChildren: (
    value: ChildrenPreference | undefined
  ) => void;

  pets: PetType[];
  setPets: (value: PetType[]) => void;

  education: string;
  setEducation: (value: string) => void;

  job: string;
  setJob: (value: string) => void;

  interests: string[];
  setInterests: (value: string[]) => void;

  minAge: string;
  setMinAge: (value: string) => void;

  maxAge: string;
  setMaxAge: (value: string) => void;

  images: string[];
  pickImage: () => Promise<void>;
  removeImage: (index: number) => void;

  loading: boolean;
  onSubmit: () => Promise<void>;

  styles: any;
  theme: string;
};

export default function OnboardingForm({
  step,
  totalSteps,
  nextStep,
  previousStep,

  fullName,
  setFullName,

  birthDate,
  setBirthDate,

  gender,
  setGender,

  interest,
  setInterest,

  bio,
  setBio,

  city,
  setCity,

  height,
  setHeight,

  relationshipGoal,
  setRelationshipGoal,

  smoking,
  setSmoking,

  drinking,
  setDrinking,

  hasChildren,
  setHasChildren,

  wantsChildren,
  setWantsChildren,

  pets,
  setPets,

  education,
  setEducation,

  job,
  setJob,

  interests,
  setInterests,

  minAge,
  setMinAge,

  maxAge,
  setMaxAge,

  images,
  pickImage,
  removeImage,

  loading,
  onSubmit,

  styles,
}: Props) {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const optionStyle = (selected: boolean) => [
    styles.input,
    {
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: selected ? "#ff4757" : "#fff",
      borderColor: selected ? "#ff4757" : "#dfe4ea",
      marginBottom: 10,
    },
  ];

  const optionTextStyle = (selected: boolean) => ({
    color: selected ? "#fff" : "#2f3542",
    fontWeight: "600" as const,
  });

  const togglePet = (pet: PetType) => {
    if (pets.includes(pet)) {
      setPets(pets.filter((item) => item !== pet));
    } else {
      setPets([...pets, pet]);
    }
  };

  const toggleInterest = (item: string) => {
    if (interests.includes(item)) {
      setInterests(
        interests.filter((interestItem) => interestItem !== item)
      );
    } else {
      setInterests([...interests, item]);
    }
  };

  const renderOption = <T extends string>(
  label: string,
  value: T,
  selectedValue: T | undefined,
  onPress: (value: T) => void
) => {
  const selected = selectedValue === value;

  return (
    <TouchableOpacity
      style={optionStyle(selected)}
      onPress={() => onPress(value)}
    >
      <Text style={optionTextStyle(selected)}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

  // ---------- 1/6 ALAPADATOK ----------

  const renderBasicData = () => {
  const formattedBirthDate = birthDate
    ? birthDate.toLocaleDateString("hu-HU")
    : "";

  const maximumDate = new Date();
  maximumDate.setFullYear(
    maximumDate.getFullYear() - 18
  );

  const minimumDate = new Date();
  minimumDate.setFullYear(
    minimumDate.getFullYear() - 100
  );

  return (
    <View>
      <Text
        style={{
          fontSize: 30,
          fontWeight: "800",
          color: "#2f3542",
          marginBottom: 8,
        }}
      >
        Hogy hívnak?
      </Text>

      <Text
        style={{
          fontSize: 15,
          color: "#747d8c",
          marginBottom: 28,
          lineHeight: 21,
        }}
      >
        Ezt a nevet fogják látni mások a profilodon.
      </Text>

      <Text
        style={{
          fontSize: 13,
          fontWeight: "700",
          color: "#747d8c",
          marginBottom: 8,
        }}
      >
        NÉV
      </Text>

      <TextInput
        value={fullName}
        onChangeText={setFullName}
        placeholder="Pl. Péter"
        autoCapitalize="words"
        style={styles.input}
      />

      <Text
        style={{
          fontSize: 30,
          fontWeight: "800",
          color: "#2f3542",
          marginTop: 40,
          marginBottom: 8,
        }}
      >
        Mikor születtél?
      </Text>

      <Text
        style={{
          fontSize: 15,
          color: "#747d8c",
          marginBottom: 20,
          lineHeight: 21,
        }}
      >
        Az életkorodat automatikusan kiszámítjuk.
      </Text>

      <TouchableOpacity
        onPress={() => setShowDatePicker(true)}
        style={[
          styles.input,
          {
            minHeight: 56,
            justifyContent: "center",
          },
        ]}
      >
        <Text
          style={{
            fontSize: 16,
            color: birthDate
              ? "#2f3542"
              : "#a4b0be",
          }}
        >
          {formattedBirthDate ||
            "Születési dátum kiválasztása"}
        </Text>
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          value={birthDate ?? maximumDate}
          mode="date"
          display="default"
          maximumDate={maximumDate}
          minimumDate={minimumDate}
          onChange={(_, selectedDate) => {
            setShowDatePicker(false);

            if (selectedDate) {
              setBirthDate(selectedDate);
            }
          }}
        />
      )}
    </View>
  );
};

  // ---------- 2/6 NEM ----------

  const renderGender = () => (
    <View>
      <Text style={styles.title}>
        Hogyan azonosítod magad?
      </Text>

      <Text style={{ marginBottom: 20, color: "#747d8c" }}>
        Válaszd ki a rád leginkább illő lehetőséget.
      </Text>

      {renderOption(
        "Nő",
        "female",
        gender,
        setGender
      )}

      {renderOption(
        "Férfi",
        "male",
        gender,
        setGender
      )}

      {renderOption(
        "Egyéb",
        "other",
        gender,
        setGender
      )}
    </View>
  );

  // ---------- 3/6 PREFERENCIÁK ----------

  const renderPreferences = () => (
    <View>
      <Text style={styles.title}>
        Kit szeretnél megismerni?
      </Text>

      <Text style={{ marginBottom: 15, color: "#747d8c" }}>
        Kik jelenjenek meg számodra?
      </Text>

      {renderOption(
        "Férfiak",
        "male",
        interest,
        setInterest
      )}

      {renderOption(
        "Nők",
        "female",
        interest,
        setInterest
      )}

      {renderOption(
        "Mindenki",
        "both",
        interest,
        setInterest
      )}

      <Text
        style={{
          fontSize: 18,
          fontWeight: "700",
          marginTop: 20,
          marginBottom: 10,
        }}
      >
        Preferált életkor
      </Text>

      <View
        style={{
          flexDirection: "row",
          gap: 12,
        }}
      >
        <TextInput
          value={minAge}
          onChangeText={setMinAge}
          placeholder="Minimum"
          keyboardType="number-pad"
          style={[styles.input, { flex: 1 }]}
        />

        <TextInput
          value={maxAge}
          onChangeText={setMaxAge}
          placeholder="Maximum"
          keyboardType="number-pad"
          style={[styles.input, { flex: 1 }]}
        />
      </View>
    </View>
  );

  // ---------- 4/6 PROFIL ----------

  const renderAbout = () => (
    <View>
      <Text style={styles.title}>
        Mutatkozz be
      </Text>

      <TextInput
        value={bio}
        onChangeText={setBio}
        placeholder="Írj néhány mondatot magadról..."
        multiline
        maxLength={500}
        style={[
          styles.input,
          {
            minHeight: 120,
            textAlignVertical: "top",
          },
        ]}
      />

      <Text
        style={{
          textAlign: "right",
          color: "#747d8c",
          marginBottom: 15,
        }}
      >
        {bio.length}/500
      </Text>

      <TextInput
        value={city}
        onChangeText={setCity}
        placeholder="Lakhely"
        style={styles.input}
      />

      <TextInput
        value={height}
        onChangeText={setHeight}
        placeholder="Magasság (cm)"
        keyboardType="number-pad"
        style={styles.input}
      />

      <TextInput
        value={education}
        onChangeText={setEducation}
        placeholder="Tanulmányok"
        style={styles.input}
      />

      <TextInput
        value={job}
        onChangeText={setJob}
        placeholder="Foglalkozás"
        style={styles.input}
      />

      <Text
        style={{
          fontSize: 18,
          fontWeight: "700",
          marginTop: 15,
          marginBottom: 10,
        }}
      >
        Mit keresel?
      </Text>

      {renderOption(
        "Hosszú távú kapcsolat",
        "long_term",
        relationshipGoal,
        setRelationshipGoal
      )}

      {renderOption(
        "Rövid távú kapcsolat",
        "short_term",
        relationshipGoal,
        setRelationshipGoal
      )}

      {renderOption(
        "Nyitott vagyok",
        "open_to_anything",
        relationshipGoal,
        setRelationshipGoal
      )}

      {renderOption(
        "Barátság",
        "friends",
        relationshipGoal,
        setRelationshipGoal
      )}

      <Text
        style={{
          fontSize: 18,
          fontWeight: "700",
          marginTop: 15,
          marginBottom: 10,
        }}
      >
        Dohányzás
      </Text>

      {renderOption(
        "Soha",
        "never",
        smoking,
        setSmoking
      )}

      {renderOption(
        "Alkalmanként",
        "sometimes",
        smoking,
        setSmoking
      )}

      {renderOption(
        "Rendszeresen",
        "regularly",
        smoking,
        setSmoking
      )}

      <Text
        style={{
          fontSize: 18,
          fontWeight: "700",
          marginTop: 15,
          marginBottom: 10,
        }}
      >
        Alkoholfogyasztás
      </Text>

      {renderOption(
        "Soha",
        "never",
        drinking,
        setDrinking
      )}

      {renderOption(
        "Alkalmanként",
        "sometimes",
        drinking,
        setDrinking
      )}

      {renderOption(
        "Rendszeresen",
        "regularly",
        drinking,
        setDrinking
      )}

      <Text
        style={{
          fontSize: 18,
          fontWeight: "700",
          marginTop: 15,
          marginBottom: 10,
        }}
      >
        Van gyermeked?
      </Text>

      {renderOption(
        "Igen",
        "yes",
        hasChildren,
        setHasChildren
      )}

      {renderOption(
        "Nincs",
        "no",
        hasChildren,
        setHasChildren
      )}

      <Text
        style={{
          fontSize: 18,
          fontWeight: "700",
          marginTop: 15,
          marginBottom: 10,
        }}
      >
        Szeretnél gyermeket?
      </Text>

      {renderOption(
        "Igen",
        "yes",
        wantsChildren,
        setWantsChildren
      )}

      {renderOption(
        "Nem",
        "no",
        wantsChildren,
        setWantsChildren
      )}

      {renderOption(
        "Talán",
        "maybe",
        wantsChildren,
        setWantsChildren
      )}

      <Text
        style={{
          fontSize: 18,
          fontWeight: "700",
          marginTop: 15,
          marginBottom: 10,
        }}
      >
        Háziállatok
      </Text>

      {[
        ["Kutya", "dog"],
        ["Macska", "cat"],
        ["Egyéb", "other"],
      ].map(([label, value]) => {
        const pet = value as PetType;
        const selected = pets.includes(pet);

        return (
          <TouchableOpacity
            key={pet}
            style={optionStyle(selected)}
            onPress={() => togglePet(pet)}
          >
            <Text style={optionTextStyle(selected)}>
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}

      <Text
        style={{
          fontSize: 18,
          fontWeight: "700",
          marginTop: 15,
          marginBottom: 10,
        }}
      >
        Érdeklődési körök
      </Text>

      {[
        "Utazás",
        "Sport",
        "Zene",
        "Filmek",
        "Gasztronómia",
        "Olvasás",
        "Gaming",
        "Állatok",
        "Technológia",
        "Művészet",
      ].map((item) => {
        const selected = interests.includes(item);

        return (
          <TouchableOpacity
            key={item}
            style={optionStyle(selected)}
            onPress={() => toggleInterest(item)}
          >
            <Text style={optionTextStyle(selected)}>
              {item}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );

  // ---------- 5/6 KÉPEK ----------

  const renderImages = () => (
    <View>
      <Text style={styles.title}>
        Mutasd meg magad
      </Text>

      <Text style={{ marginBottom: 20, color: "#747d8c" }}>
        Adj hozzá legalább egy képet. Maximum 8 képet
        tölthetsz fel.
      </Text>

      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 10,
        }}
      >
        {images.map((uri, index) => (
          <View
            key={`${uri}-${index}`}
            style={{
              position: "relative",
              width: "47%",
              aspectRatio: 0.8,
            }}
          >
            <Image
              source={{ uri }}
              style={{
                width: "100%",
                height: "100%",
                borderRadius: 16,
              }}
            />

            <TouchableOpacity
              onPress={() => removeImage(index)}
              style={{
                position: "absolute",
                top: 6,
                right: 6,
                backgroundColor: "#fff",
                borderRadius: 20,
                width: 32,
                height: 32,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons
                name="close"
                size={20}
                color="#ff4757"
              />
            </TouchableOpacity>
          </View>
        ))}

        {images.length < 8 && (
          <TouchableOpacity
            onPress={pickImage}
            style={{
              width: "47%",
              aspectRatio: 0.8,
              borderWidth: 2,
              borderStyle: "dashed",
              borderColor: "#ff4757",
              borderRadius: 16,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ionicons
              name="add"
              size={40}
              color="#ff4757"
            />

            <Text
              style={{
                color: "#ff4757",
                fontWeight: "600",
              }}
            >
              Kép hozzáadása
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  // ---------- 6/6 ELLENŐRZÉS ----------

  const renderReview = () => {
    const age = birthDate
  ? calculateAge(birthDate.toISOString().split("T")[0])
  : null;

    return (
      <View>
        <Text style={styles.title}>
          Készen állsz ✨
        </Text>

        <Text style={{ marginBottom: 20, color: "#747d8c" }}>
          Ellenőrizd a profilodat a befejezés előtt.
        </Text>

        {images[0] && (
          <Image
            source={{ uri: images[0] }}
            style={{
              width: "100%",
              aspectRatio: 0.8,
              borderRadius: 24,
              marginBottom: 20,
            }}
          />
        )}

        <Text
          style={{
            fontSize: 26,
            fontWeight: "800",
            marginBottom: 8,
          }}
        >
          {fullName}
          {age !== null ? `, ${age}` : ""}
        </Text>

        {city && (
          <Text
            style={{
              color: "#747d8c",
              marginBottom: 12,
            }}
          >
            📍 {city}
          </Text>
        )}

        <Text
          style={{
            fontSize: 16,
            lineHeight: 23,
            marginBottom: 20,
          }}
        >
          {bio}
        </Text>

        <Text
          style={{
            fontWeight: "700",
            marginBottom: 5,
          }}
        >
          Preferált életkor
        </Text>

        <Text>
          {minAge}–{maxAge} év
        </Text>
      </View>
    );
  };

  // ---------- AKTUÁLIS OLDAL ----------

  const renderStep = () => {
    switch (step) {
      case 1:
        return renderBasicData();

      case 2:
        return renderGender();

      case 3:
        return renderPreferences();

      case 4:
        return renderAbout();

      case 5:
        return renderImages();

      case 6:
        return renderReview();

      default:
        return null;
    }
  };

  return (
    <View>
      <View
        style={{
          height: 6,
          backgroundColor: "#f1f2f6",
          borderRadius: 10,
          marginBottom: 25,
          overflow: "hidden",
        }}
      >
        <View
          style={{
            width: `${(step / totalSteps) * 100}%`,
            height: "100%",
            backgroundColor: "#ff4757",
          }}
        />
      </View>

      <Text
        style={{
          color: "#747d8c",
          marginBottom: 15,
          fontWeight: "600",
        }}
      >
        {step} / {totalSteps}
      </Text>

      {renderStep()}

      <View
        style={{
          flexDirection: "row",
          gap: 12,
          marginTop: 30,
        }}
      >
        {step > 1 && (
          <TouchableOpacity
            onPress={previousStep}
            disabled={loading}
            style={[
              styles.mainButton,
              {
                flex: 1,
                backgroundColor: "#dfe4ea",
              },
            ]}
          >
            <Text
              style={[
                styles.buttonText,
                { color: "#2f3542" },
              ]}
            >
              Vissza
            </Text>
          </TouchableOpacity>
        )}

        {step < totalSteps ? (
          <TouchableOpacity
            onPress={nextStep}
            style={[
              styles.mainButton,
              { flex: 1 },
            ]}
          >
            <Text style={styles.buttonText}>
              Tovább
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={onSubmit}
            disabled={loading}
            style={[
              styles.mainButton,
              { flex: 1 },
            ]}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>
                Profil létrehozása
              </Text>
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}