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
  paddingHorizontal: 20,
  paddingTop: 20,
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
    imageGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
      marginBottom: 20,
},
    imageWrapper: {
      width: '32%',
      aspectRatio: 1,
      marginBottom: 10,
      position: "relative"
},

    gridImage: {
      width: '100%',
      height: '100%',
      borderRadius: 15,
      backgroundColor: '#f1f2f6',
    },
    removeBadge: {
      position: 'absolute',
      top: -5,
      right: -5,
      backgroundColor: '#ff4757',
      borderRadius: 12,
      width: 24,
      height: 24,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 2,
      borderColor: '#fff',
    },
    addImageCard: {
      width: '30%',
      aspectRatio: 1,
      borderRadius: 15,
      backgroundColor: theme === 'light' ? '#f1f2f6' : '#25282a',
      borderStyle: 'dashed',
      borderWidth: 2,
      borderColor: theme === 'light' ? '#a4b0be' : '#454d55',
      justifyContent: 'center',
      alignItems: 'center',
    },
    addImageText: {
      fontSize: 12,
      color: theme === 'light' ? '#a4b0be' : '#747d8c',
      marginTop: 4,
    },
    
    // Header & Logo
    header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 20,
  },
    logo: { fontSize: 50, marginBottom: 10 },
    
    title: { 
      fontSize: 32, 
      fontWeight: '800', 
      marginBottom: 70,
      color: theme === 'light' ? activeSecondary : colors.text 
    },
    subtitle: { fontSize: 16, color: activeGray, marginBottom: 70 },

    // Inputok
    inputContainer: { gap: 12, marginBottom: 10 },
    input: { 
       backgroundColor: "#f1f2f6",
        paddingHorizontal: 16,
        paddingVertical: 16,
        borderRadius: 12,
        fontSize: 15,
        marginBottom: 12,
    },
    formCard: {
      backgroundColor: "#fff",
      borderRadius: 25,
      padding: 20,
      shadowColor: "#000",
      shadowOpacity: 0.08,
      shadowRadius: 20,
      elevation: 5,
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
    linkBold: { color: activePrimary, fontWeight: 'bold' },

    loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  
  logoutButton: {
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
  },
  profileCard: {
    backgroundColor: "#fff",
    borderRadius: 30,
    overflow: "hidden", // Fontos a kép levágása miatt
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    marginBottom: 20,
  },
  galleryContainer: {
    padding: 15,
    flexDirection: 'row',
    gap: 12,
  },
  galleryImage: {
    width: 280,   
    height: 380,  
    borderRadius: 20,
    backgroundColor: '#f1f2f6',
  },
  imagePlaceholder: {
    width: 280,
    height: 380,
    borderRadius: 20,
    backgroundColor: theme === 'light' ? '#f1f2f6' : '#1e1e1e',
    justifyContent: "center",
    alignItems: "center",
    alignSelf: 'center',
  },
  infoContent: {
    padding: 20,
    alignItems: "center",
  },
  name: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text,
  },
  email: {
    fontSize: 14,
    color: "#a4b0be",
    marginBottom: 15,
  },
  infoRow: {
    flexDirection: "row",
    gap: 10,
    justifyContent: 'center'
  },
  infoTag: {
    backgroundColor: "#fff0f0",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  tagText: {
    color: "#ff4757",
    fontWeight: "700",
    fontSize: 12,
  },
  placeholderSection: {
    paddingVertical: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    color: "#a4b0be",
    textAlign: "center",
    marginTop: 10,
    fontSize: 16,
  },
  onboardingWrapper: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  headerBlock: {
    marginBottom: 20,
    },
  progress: {
    fontSize: 14,
    color: "#a4b0be",
    marginTop: 5,
},
onboardingContainer: {
  paddingHorizontal: 20,
  paddingTop: 20,
  paddingBottom: 40,
},

onboardingHeader: {
  marginBottom: 20,
},
discoveryHeader: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  paddingHorizontal: 20,
  paddingTop: 15,
  marginBottom: 10,
},

discoveryTitle: {
  fontSize: 32,
  fontWeight: "800",
  color: theme === "light" ? "#2f3542" : colors.text,
},

profileIconButton: {
  width: 46,
  height: 46,
  borderRadius: 23,
  backgroundColor: "#fff",
  justifyContent: "center",
  alignItems: "center",
  elevation: 4,
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.12,
  shadowRadius: 8,
},

emptyState: {
  flex: 1,
  justifyContent: "center",
  alignItems: "center",
  paddingHorizontal: 30,
},
profileHeader: {
  paddingHorizontal: 20,
  paddingTop: 10,
  marginBottom: 10,
},

backButton: {
  width: 46,
  height: 46,
  borderRadius: 23,
  backgroundColor: "#fff",
  justifyContent: "center",
  alignItems: "center",
  elevation: 4,

  shadowColor: "#000",
  shadowOffset: {
    width: 0,
    height: 2,
  },
  shadowOpacity: 0.12,
  shadowRadius: 8,
},
discoveryContent: {
  paddingHorizontal: 20,
  paddingBottom: 120,
},

discoveryCard: {
  backgroundColor: "#fff",
  borderRadius: 28,
  overflow: "hidden",
  marginBottom: 25,
  elevation: 6,
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 8 },
  shadowOpacity: 0.12,
  shadowRadius: 18,
},

discoveryImage: {
  width: "100%",
  height: 430,
  backgroundColor: "#f1f2f6",
},

discoveryImagePlaceholder: {
  width: "100%",
  height: 430,
  backgroundColor: "#f1f2f6",
  justifyContent: "center",
  alignItems: "center",
},

discoveryInfo: {
  paddingHorizontal: 20,
  paddingTop: 18,
  alignItems: "center",
},

discoveryName: {
  fontSize: 26,
  fontWeight: "800",
  color: "#2f3542",
},

discoveryMeta: {
  fontSize: 14,
  color: "#747d8c",
  marginTop: 6,
},

discoveryActions: {
  flexDirection: "row",
  justifyContent: "center",
  gap: 28,
  paddingVertical: 22,
},

dislikeButton: {
  width: 68,
  height: 68,
  borderRadius: 34,
  backgroundColor: "#fff",
  justifyContent: "center",
  alignItems: "center",
  elevation: 5,
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.12,
  shadowRadius: 10,
},

likeButton: {
  width: 68,
  height: 68,
  borderRadius: 34,
  backgroundColor: "#fff",
  justifyContent: "center",
  alignItems: "center",
  elevation: 5,
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.12,
  shadowRadius: 10,
}

  });
};