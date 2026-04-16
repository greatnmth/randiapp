import { StyleSheet } from "react-native";
import { Colors } from "./Colors";

export const getGlobalStyles = (theme: 'light' | 'dark') => {
  const colors = Colors[theme];
  const activePrimary = '#ff4757'; 
  const activeSecondary = '#2f3542'; // A sötétszürke színed a login gombhoz
  const activeGray = '#747d8c';
  const activeInputBg = theme === 'light' ? '#f1f2f6' : '#25282a';

  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    scrollContainer: { flexGrow: 1 },
    innerContainer: { 
      paddingHorizontal: 30,
      paddingTop: 50, 
      paddingBottom: 100, 
      flexGrow: 1,
},
    contentWrapper: {
      flex: 1,
      justifyContent: 'center', // Itt már biztonságosabb, ha nem a fő konténeren van
    },
    
    imagePickerContainer: {
      alignSelf: 'center',
      width: 140,
      height: 140,
      borderRadius: 70,
      backgroundColor: activeInputBg,
      marginBottom: 40,
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
    },
    label: {
      fontSize: 12,
      fontWeight: '800',
      color: activeGray,
      marginBottom: 8,
      marginLeft: 5,
      textTransform: 'uppercase'
    },
    
    // Header & Logo
    header: { alignItems: 'center', marginBottom: 40 },
    logo: { fontSize: 50, marginBottom: 10 },
    
    title: { 
      fontSize: 32, 
      fontWeight: '800', 
      color: theme === 'light' ? activeSecondary : colors.text 
    },
    subtitle: { fontSize: 16, color: activeGray, marginBottom: 30 },

    // Inputok
    inputContainer: { gap: 15, marginBottom: 25 },
    input: { 
      backgroundColor: activeInputBg, 
      padding: 18, 
      borderRadius: 15, 
      fontSize: 16,
      color: colors.text
    },

    // Gombok (kétféle színnel)
    mainButton: { 
      backgroundColor: activePrimary, 
      padding: 18, 
      borderRadius: 15, 
      alignItems: 'center' 
    },
    secondaryButton: { 
      backgroundColor: activeSecondary, 
      padding: 18, 
      borderRadius: 15, 
      alignItems: 'center' 
    },
    buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },

    // Linkek
    linkButton: { marginTop: 30, alignItems: 'center' },
    linkText: { color: activeGray },
    linkBold: { color: activePrimary, fontWeight: 'bold' }
  });
};