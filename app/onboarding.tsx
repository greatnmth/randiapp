import { useRouter } from "expo-router";
import { ScrollView, Text, View } from "react-native";

import OnboardingForm from "../components/onboarding/OnboardingForm";
import { getGlobalStyles } from "../constants/GlobalStyles";
import { useOnboarding } from "../hooks/UseOnboarding";

export default function OnboardingScreen() {
  const router = useRouter();
  const styles = getGlobalStyles("light");

  const onboarding = useOnboarding(
    () => router.replace("/(tabs)"),
    () => router.replace("/login")
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{
        flexGrow: 1,
        paddingBottom: 50,
      }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View
        style={{
          width: "100%",
          maxWidth: 600,
          alignSelf: "center",
          paddingHorizontal: 20,
        }}
      >
        <Text
          style={{
            fontSize: 30,
            fontWeight: "800",
            marginTop: 20,
            marginBottom: 8,
            color: "#2f3542",
          }}
        >
          Profil létrehozása
        </Text>

        <Text
          style={{
            color: "#747d8c",
            marginBottom: 25,
          }}
        >
          Készítsd el a profilodat, hogy megtalálhasd a
          hozzád illő embereket.
        </Text>

        <OnboardingForm
          step={onboarding.step}
          totalSteps={onboarding.totalSteps}
          nextStep={onboarding.nextStep}
          previousStep={onboarding.previousStep}

          fullName={onboarding.fullName}
          setFullName={onboarding.setFullName}

          birthDate={onboarding.birthDate}
          setBirthDate={onboarding.setBirthDate}

          gender={onboarding.gender}
          setGender={onboarding.setGender}

          interest={onboarding.interest}
          setInterest={onboarding.setInterest}

          bio={onboarding.bio}
          setBio={onboarding.setBio}

          city={onboarding.city}
          setCity={onboarding.setCity}

          height={onboarding.height}
          setHeight={onboarding.setHeight}

          relationshipGoal={onboarding.relationshipGoal}
          setRelationshipGoal={
            onboarding.setRelationshipGoal
          }

          smoking={onboarding.smoking}
          setSmoking={onboarding.setSmoking}

          drinking={onboarding.drinking}
          setDrinking={onboarding.setDrinking}

          hasChildren={onboarding.hasChildren}
          setHasChildren={onboarding.setHasChildren}

          wantsChildren={onboarding.wantsChildren}
          setWantsChildren={
            onboarding.setWantsChildren
          }

          pets={onboarding.pets}
          setPets={onboarding.setPets}

          education={onboarding.education}
          setEducation={onboarding.setEducation}

          job={onboarding.job}
          setJob={onboarding.setJob}

          interests={onboarding.interests}
          setInterests={onboarding.setInterests}

          minAge={onboarding.minAge}
          setMinAge={onboarding.setMinAge}

          maxAge={onboarding.maxAge}
          setMaxAge={onboarding.setMaxAge}

          images={onboarding.images}
          pickImage={onboarding.pickImage}
          removeImage={onboarding.removeImage}

          loading={onboarding.loading}
          onSubmit={onboarding.saveProfile}

          styles={styles}
          theme="light"
        />
      </View>
    </ScrollView>
  );
}