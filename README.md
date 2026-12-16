# Randiapp – Társkereső mobilalkalmazás

**React Native (Expo) és Firebase technológiákra épülő társkereső mobilalkalmazás**

A Randiapp egy szakdolgozati projekt keretében fejlesztett mobilalkalmazás, amelynek célja egy korszerű, felhasználói preferenciákon alapuló online társkereső rendszer megvalósítása.

Az alkalmazás lehetőséget biztosít felhasználói profilok létrehozására, potenciális partnerek felfedezésére, kölcsönös kedvelések alapján párosítások kialakítására, valamint a párosított felhasználók közötti üzenetváltásra.

A projekt a **Szegedi Tudományegyetem Programtervező informatikus BSc szakán** készült szakdolgozat gyakorlati megvalósítása.

## Technológiai háttér

| Technológia | Felhasználás |
|---|---|
| React Native | Mobilalkalmazás felhasználói felülete |
| Expo SDK 54 | Fejlesztési környezet és eszközök |
| TypeScript | Típusbiztos alkalmazásfejlesztés |
| Expo Router | Fájlalapú navigáció |
| Firebase Authentication | Felhasználói hitelesítés |
| Cloud Firestore | Profilok, kedvelések, párosítások és üzenetek tárolása |
| Firebase Storage | Profilképek tárolása |
| Firebase Cloud Functions | Szerveroldali fióktörlési folyamat |
| AsyncStorage | Hitelesítési munkamenet megőrzése |

## Főbb funkciók

### Felhasználói fiókok és profilkezelés

- Regisztráció és bejelentkezés e-mail-címmel és jelszóval.
- Felhasználói profil létrehozása a kezdeti adatmegadási folyamat során.
- Profiladatok és bemutatkozás szerkesztése.
- Profilképek feltöltése, módosítása és eltávolítása.
- Keresési preferenciák beállítása.

A felhasználói profil többek között a születési dátumot, nemet, lakóhelyet, bemutatkozást, érdeklődési köröket, életmódbeli jellemzőket és kapcsolati célokat tartalmazhatja.

### Profilok felfedezése

Az alkalmazás a megadott keresési preferenciák alapján jeleníti meg a potenciális partnereket.

A szűrés figyelembe veszi:

- A keresett felhasználók nemét.
- A preferált életkori tartományt.
- A két felhasználó kölcsönös nemi és életkori preferenciáit.
- A dohányzással, gyermekvállalással és háziállatokkal kapcsolatos beállításokat.
- A korábbi kedveléseket, elutasításokat és tiltásokat.

A felhasználók egyenként megjelenített profilokról dönthetnek kedveléssel vagy elutasítással.

### Párosítás és üzenetküldés

Amennyiben két felhasználó kölcsönösen kedveli egymást, az alkalmazás párosítást hoz létre.

A párosításokhoz kapcsolódó funkciók:

- Új párosítás jelzése.
- Párosított felhasználók megtekintése.
- Valós idejű üzenetküldés a Firestore segítségével.
- Beszélgetések és olvasottsági állapotok kezelése.
- Párosítás megszüntetése.

### Biztonsági funkciók

A felhasználók védelmét az alábbi alkalmazásszintű funkciók támogatják:

- Felhasználók tiltása és tiltás feloldása.
- Nem megfelelő profilok jelentése.
- Párosítások megszüntetése.
- Fióktörlés kezdeményezése jelszavas újrahitelesítéssel.

A fióktörléshez Firebase Cloud Function készült, amely a kapcsolódó felhasználói adatok eltávolítását kezeli. A funkció működésének további ellenőrzése szükséges.

## Projektstruktúra

```text
randiapp/
├── app/                 # Expo Router képernyők és útvonalak
├── components/          # Felhasználói felület komponensei
│   ├── auth/            # Bejelentkezés és regisztráció
│   ├── chat/            # Beszélgetések
│   ├── discovery/       # Profilok felfedezése
│   ├── home/            # Saját profil
│   ├── matches/         # Párosítások
│   ├── onboarding/      # Kezdeti profilkitöltés
│   └── profile/         # Profilszerkesztés
├── hooks/               # Állapotkezelés és alkalmazáslogika
├── services/            # Firebase-adatműveletek
├── functions/           # Firebase Cloud Functions
├── constants/           # Stílusok és konstansok
├── utils/               # Segédfüggvények
├── assets/              # Képi erőforrások
├── firebaseConfig.ts    # Firebase klienskonfiguráció
├── app.json             # Expo-konfiguráció
└── package.json         # Függőségek és parancsok
```

Az alkalmazás a megjelenítési komponenseket, az üzleti logikát kezelő egyedi React hookokat és a Firebase-adatelérési műveleteket külön rétegekbe szervezi.

## Telepítés és futtatás

### Előfeltételek

- Node.js és npm
- Git
- Android Studio és Android-emulátor, vagy kompatibilis mobilos fejlesztési környezet
- Saját Firebase-projekt a szükséges szolgáltatásokkal

### 1. Repository klónozása

```bash
git clone https://github.com/greatnmth/randiapp.git
cd randiapp
```

### 2. Függőségek telepítése

```bash
npm install
```

### 3. Firebase beállítása

A Firebase-kapcsolat konfigurációja a `firebaseConfig.ts` fájlban található.

Saját Firebase-projekt használatához szükséges a megfelelő klienskonfiguráció megadása, az Authentication, Firestore és Storage szolgáltatások beállítása, valamint a hozzáférési szabályok konfigurálása.

A Firebase Cloud Functions használatához külön telepítés és telepítési jogosultság is szükséges lehet.

### 4. Az alkalmazás indítása

```bash
npx expo start
```

Android-emulátoron:

```bash
npm run android
```

A projekt fejlesztése és funkcionális tesztelése elsősorban Android Studio emulátorkörnyezetben történt.

**Megjegyzés:** a repository klónozása önmagában nem garantálja az összes funkció működését. A futtatáshoz megfelelő Firebase-konfiguráció, jogosultságok és szükség esetén telepített Cloud Functions szükséges.

## Tesztelés és ismert korlátozások

A fejlesztés során az alkalmazás funkcióinak ellenőrzése Android-emulátoron történt.

A szakdolgozatban dokumentált funkcionális tesztelés 10 tesztesetet tartalmazott, amelyek közül 9 sikeres volt.

Az ismert korlátozások:

- A fióktörlés teljes folyamata további javítást és ellenőrzést igényel.
- Az iOS-platformon, Expo Go környezetben indítási problémák jelentkeztek.
- Az alkalmazás szakdolgozati prototípus, nem éles üzemi használatra kész szolgáltatás.
- Az adatvédelmi és biztonsági beállításokat éles használat előtt külön felül kell vizsgálni.

## Továbbfejlesztési lehetőségek

A projekt későbbi bővítésének lehetséges irányai:

- Helyalapú és távolság szerinti keresés.
- Értesítések bevezetése.
- További profil- és keresési funkciók.
- Az adatvédelmi és biztonsági mechanizmusok megerősítése.
- Szélesebb körű automatizált és eszközspecifikus tesztelés.
- Az iOS-kompatibilitás fejlesztése.

## Szakdolgozati háttér

**Szakdolgozat címe:** Társkereső mobilalkalmazás fejlesztése React Native (Expo) és Firebase technológia alkalmazásával

**Készítette:** Németh Gréta  
**Intézmény:** Szegedi Tudományegyetem, Természettudományi és Informatikai Kar  
**Képzés:** Programtervező informatikus BSc  
**Témavezető:** Dr. Jász Judit  
**Év:** 2026

A repository a szakdolgozat gyakorlati megvalósításának forráskódját tartalmazza.

## Felhasználási megjegyzés

A projekt oktatási és demonstrációs célból készült.

A repository nyilvánosan megtekinthető és klónozható. A nyilvános elérhetőség önmagában nem jelent engedélyt a forráskód korlátlan újrafelhasználására vagy terjesztésére.

A projekt jelenleg nem tartalmaz külön licencfájlt.
