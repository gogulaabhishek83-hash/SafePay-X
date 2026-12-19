export const languages = [
  { code: "en", name: "English", native: "English" },
  { code: "te", name: "Telugu", native: "తెలుగు" },
  { code: "hi", name: "Hindi", native: "हिन्दी" },
  { code: "ta", name: "Tamil", native: "தமிழ்" },
  { code: "kn", name: "Kannada", native: "ಕನ್ನಡ" },
  { code: "ml", name: "Malayalam", native: "മലയാളം" },
  { code: "mr", name: "Marathi", native: "मराठी" },
  { code: "bn", name: "Bengali", native: "বাংলা" },
  { code: "gu", name: "Gujarati", native: "ગુજરાતી" },
  { code: "pa", name: "Punjabi", native: "ਪੰਜਾਬੀ" },
  { code: "or", name: "Odia", native: "ଓଡ଼ିଆ" },
  { code: "as", name: "Assamese", native: "অসমীয়া" },
  { code: "ur", name: "Urdu", native: "اردو" },
  { code: "sa", name: "Sanskrit", native: "संस्कृतम्" },
  { code: "ks", name: "Kashmiri", native: "कॉशुर" },
  { code: "kok", name: "Konkani", native: "कोंकणी" },
  { code: "mni", name: "Manipuri", native: "মৈতৈলোন্" },
  { code: "ne", name: "Nepali", native: "नेपाली" },
  { code: "sd", name: "Sindhi", native: "سنڌي" },
  { code: "doi", name: "Dogri", native: "डोगरी" },
  { code: "brx", name: "Bodo", native: "बर’" },
  { code: "sat", name: "Santali", native: "ᱥᱟᱱᱛᱟᱲᱤ" }
];

export const translations = {
  en: {
    title: "Easy Mode",
    subtitle: "Digital safety made simple for everyone.",
    start: "Start Learning",
    pause: "Pause. Verify. Then proceed.",
    never: "Never share your OTP or UPI PIN.",
    safe: "Stay safe while making digital payments."
  },

  te: {
    title: "సులభమైన విధానం",
    subtitle: "ప్రతి ఒక్కరికీ సులభమైన డిజిటల్ భద్రత.",
    start: "నేర్చుకోవడం ప్రారంభించండి",
    pause: "ఆగండి. తనిఖీ చేయండి. తర్వాత ముందుకు వెళ్లండి.",
    never: "మీ OTP లేదా UPI PIN ఎవరితోనూ పంచుకోవద్దు.",
    safe: "డిజిటల్ చెల్లింపులు చేసేటప్పుడు సురక్షితంగా ఉండండి."
  },

  hi: {
    title: "आसान तरीका",
    subtitle: "हर किसी के लिए आसान डिजिटल सुरक्षा।",
    start: "सीखना शुरू करें",
    pause: "रुकें। जाँचें। फिर आगे बढ़ें।",
    never: "अपना OTP या UPI PIN किसी के साथ साझा न करें।",
    safe: "डिजिटल भुगतान करते समय सुरक्षित रहें।"
  }
};

export function getTranslation(language, key) {
  return translations[language]?.[key] || translations.en[key] || key;
}