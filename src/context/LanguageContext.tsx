import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

export type LanguageCode = 'en' | 'te' | 'hi' | 'ta' | 'kn' | 'ml' | 'mr' | 'gu' | 'bn' | 'pa' | 'or' | 'as' | 'ur' | 'ne';

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  nativeName: string;
  speechLang: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English', speechLang: 'en-IN' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', speechLang: 'te-IN' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी', speechLang: 'hi-IN' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', speechLang: 'ta-IN' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', speechLang: 'kn-IN' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', speechLang: 'mr-IN' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', speechLang: 'bn-IN' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', speechLang: 'gu-IN' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', speechLang: 'ml-IN' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', speechLang: 'pa-IN' },
  { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', speechLang: 'or-IN' },
  { code: 'as', name: 'Assamese', nativeName: 'অসমীয়া', speechLang: 'as-IN' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', speechLang: 'ur-IN' },
  { code: 'ne', name: 'Nepali', nativeName: 'नेपाली', speechLang: 'ne-IN' },
];

// Translations dictionary for core UI and Step Guidance
export const UI_TRANSLATIONS: Record<string, Partial<Record<LanguageCode, string>>> = {
  portal_title: {
    en: "NavaSetu AI Portal",
    te: "నవసేతు AI పోర్టల్",
    hi: "नवसेतु AI पोर्टल",
    ta: "நவஸேது AI போர்ட்டல்",
    kn: "ನವಸೇತು AI ಪೋರ್ಟಲ್",
    mr: "नवसेतु AI पोर्टल",
    bn: "নবসেতু AI পোর্টাল",
    gu: "નવસેતુ AI પોર્ટલ",
    ml: "നവസേതു AI പോർട്ടൽ",
    pa: "ਨਵਸੇਤੂ AI ਪੋਰਟਲ",
  },
  tagline: {
    en: "National Scheme Discovery & Eligibility Assistant",
    te: "జాతీయ పథకాల అన్వేషణ మరియు అర్హత సహాయకుడు",
    hi: "राष्ट्रीय योजना खोज एवं पात्रता सहायक",
    ta: "தேசிய திட்டங்களின் கண்டுபிடிப்பு மற்றும் தகுதி உதவியாளர்",
    kn: "ರಾಷ್ಟ್ರೀಯ ಯೋಜನೆಗಳ ಶೋಧನೆ ಮತ್ತು ಅರ್ಹತಾ ಸಹಾಯಕ",
    mr: "राष्ट्रीय योजना शोध आणि पात्रता सहाय्यक",
    bn: "জাতীয় প্রকল্প অনুসন্ধান ও যোগ্যতা সহকারী",
    gu: "રાષ્ટ્રીય યોજના શોધ અને પાત્રતા સહાયક",
    ml: "ദേശീയ പദ്ധതി കണ്ടെത്തലും യോഗ്യതാ അസിസ്റ്റന്റും",
    pa: "ਰਾਸ਼ਟਰੀ ਯੋਜਨਾ ਖੋਜ ਅਤੇ ਯੋਗਤਾ ਸਹਾਇਕ",
  },
  home: {
    en: "Home",
    te: "హోమ్",
    hi: "होम",
    ta: "முகப்பு",
    kn: "ಮುಖಪುಟ",
    mr: "मुख्यपृष्ठ",
    bn: "হোম",
    gu: "હોમ",
    ml: "ഹോം",
    pa: "ਹੋਮ",
  },
  schemes: {
    en: "Schemes",
    te: "పథకాలు",
    hi: "योजनाएं",
    ta: "திட்டங்கள்",
    kn: "ಯೋಜನೆಗಳು",
    mr: "योजना",
    bn: "প্রকল্প",
    gu: "યોજનાઓ",
    ml: "പദ്ധതികൾ",
    pa: "ਯੋਜਨਾਵਾਂ",
  },
  scholarships: {
    en: "Scholarships",
    te: "స్కాలర్‌షిప్‌లు",
    hi: "छात्रवृत्तियां",
    ta: "உதவித்தொகைகள்",
    kn: "ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು",
    mr: "शिष्यवृत्ती",
    bn: "স্কলারশিপ",
    gu: "શિષ્યવૃત્તિઓ",
    ml: "സ്കോളർഷിപ്പുകൾ",
    pa: "ਵਜ਼ੀਫ਼ੇ",
  },
  loans: {
    en: "Loans",
    te: "రుణాలు",
    hi: "ऋण एवं ऋण योजनाएं",
    ta: "கடன்கள்",
    kn: "ಸಾಲಗಳು",
    mr: "कर्ज",
    bn: "ঋণ",
    gu: "લોન",
    ml: "വായ്പകൾ",
    pa: "ਕਰਜ਼ੇ",
  },
  chatbot: {
    en: "AI Chatbot",
    te: "AI చాట్‌బాట్",
    hi: "AI चैटबॉट",
    ta: "AI சாட்பாட்",
    kn: "AI ಚಾಟ್‌ಬಾಟ್",
    mr: "AI चॅटबॉट",
    bn: "AI চ্যাটবট",
    gu: "AI ચેટબોટ",
    ml: "AI ചാറ്റ്ബോട്ട്",
    pa: "AI ਚੈਟਬੋਟ",
  },
  dashboard: {
    en: "Dashboard",
    te: "డాష్‌బోర్డ్",
    hi: "डैशबोर्ड",
    ta: "டேஷ்போர்டு",
    kn: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    mr: "डॅशबोर्ड",
    bn: "ড্যাশবোর্ড",
    gu: "ડેશબોર્ડ",
    ml: "ഡാഷ്‌ബോർഡ്",
    pa: "ਡੈਸ਼ਬੋਰਡ",
  },
  listen_guidance: {
    en: "Listen Step Guidance",
    te: "దశలవారీ మార్గదర్శకత్వం వినండి",
    hi: "चरण-दर-चरण मार्गदर्शन सुनें",
    ta: "படி வழிகாட்டலைக் கேட்கவும்",
    kn: "ಹಂತ ಹಂತದ ಮಾರ್ಗದರ್ಶನ ಆಲಿಸಿ",
    mr: "मार्गदर्शन ऐका",
    bn: "ধাপে ধাপে নির্দেশিকা শুনুন",
    gu: "માર્ગદર્શન સાંભળો",
    ml: "ഘട്ട മാർഗ്ഗനിർദ്ദേശം കേൾക്കുക",
    pa: "ਕਦਮ-ਦਰ-ਕਦਮ ਮਾਰਗਦਰਸ਼ਨ ਸੁਣੋ",
  },
  voice_assistant: {
    en: "NavaSetu AI Voice Assistant",
    te: "నవసేతు AI వాయిస్ అసిస్టెంట్",
    hi: "नवसेतु AI वॉयस असिस्टेंट",
    ta: "நவஸேது AI குரல் உதவியாளர்",
    kn: "ನವಸೇತು AI ಧ್ವನಿ ಸಹಾಯಕ",
    mr: "नवसेतु AI व्हॉइस असिस्टंट",
    bn: "নবসেতু AI ভয়েস সহকারী",
    gu: "નવસેતુ AI વોઇસ આસિસ્ટન્ટ",
    ml: "നവസേതു AI വോയ്സ് അസിസ്റ്റന്റ്",
    pa: "ਨਵਸੇਤੂ AI ਵੌਇਸ ਅਸਿਸਟੈਂਟ",
  },
  speaking: {
    en: "Speaking guidance...",
    te: "మార్గదర్శకత్వం చదువుతోంది...",
    hi: "मार्गदर्शन बोला जा रहा है...",
    ta: "வழிகாட்டல் பேசப்படுகிறது...",
    kn: "ಮಾರ್ಗದರ್ಶನ ಹೇಳಲಾಗುತ್ತಿದೆ...",
    mr: "मार्गदर्शन बोलत आहे...",
    bn: "নির্দেশিকা বলা হচ্ছে...",
    gu: "માર્ગદર્શન બોલાઈ રહ્યું છે...",
    ml: "മാർഗ്ഗനിർദ്ദേശം വായിക്കുന്നു...",
    pa: "ਮਾਰਗਦਰਸ਼ਨ ਬੋਲਿਆ ਜਾ ਰਿਹਾ ਹੈ...",
  },
  listening: {
    en: "Listening to your voice command...",
    te: "మీ వాయిస్ కమాండ్ వింటోంది...",
    hi: "आपकी आवाज़ सुनी जा रही है...",
    ta: "உங்கள் குரல் கட்டளையைக் கேட்கிறது...",
    kn: "ನಿಮ್ಮ ಧ್ವನಿ ಆದೇಶವನ್ನು ಆಲಿಸಲಾಗುತ್ತಿದೆ...",
    mr: "तुमचा आवाज ऐकत आहे...",
    bn: "আপনার ভয়েস নির্দেশ শোনা হচ্ছে...",
    gu: "તમારો અવાજ સાંભળી રહ્યો છે...",
    ml: "നിങ്ങളുടെ ശബ്ദം കേൾക്കുന്നു...",
    pa: "ਤੁਹਾਡੀ ਆਵਾਜ਼ ਸੁਣੀ ਜਾ ਰਹੀ ਹੈ...",
  },
  click_to_speak: {
    en: "Click to Speak Voice Command",
    te: "వాయిస్ కమాండ్ చెప్పడానికి క్లిక్ చేయండి",
    hi: "बोलने के लिए माइक्रोफोन पर क्लिक करें",
    ta: "பேச மைக்ரோஃபோனைக் கிளிக் செய்யவும்",
    kn: "ಮಾತನಾಡಲು ಮೈಕ್ರೋಫೋನ್ ಕ್ಲಿಕ್ ಮಾಡಿ",
    mr: "बोलण्यासाठी क्लिक करा",
    bn: "কথা বলতে ক্লিক করুন",
    gu: "બોલવા માટે ક્લિક કરો",
    ml: "സംസാരിക്കാൻ ക്ലിക്ക് ചെയ്യുക",
    pa: "ਬੋਲਣ ਲਈ ਕਲਿੱਕ ਕਰੋ",
  },
  stop: {
    en: "Stop Audio",
    te: "ఆడియో ఆపు",
    hi: "ऑडियो रोकें",
    ta: "ஆடியோவை நிறுத்து",
    kn: "ಆಡಿಯೋ ನಿಲ್ಲಿಸಿ",
    mr: "ऑडिओ थांबवा",
    bn: "অডিও থামান",
    gu: "ઑડિઓ અટકાવો",
    ml: "ഓഡിയോ നിർത്തുക",
    pa: "ਆਡੀਓ ਰੋਕੋ",
  },
  check_eligibility: {
    en: "Check My Eligibility",
    te: "నా అర్హతను పరిశీలించు",
    hi: "अपनी पात्रता जांचें",
    ta: "எனது தகுதியைச் சரிபார்க்கவும்",
    kn: "ನನ್ನ ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ",
    mr: "माझी पात्रता तपासा",
    bn: "আমার যোগ্যতা পরীক্ষা করুন",
    gu: "મારી પાત્રતા ચકાસો",
    ml: "എന്റെ യോഗ്യത പരിശോധിക്കുക",
    pa: "ਆਪਣੀ ਯੋਗਤਾ ਦੀ ਜਾਂਚ ਕਰੋ",
  },
  apply_now: {
    en: "Apply Direct via NavaSetu",
    te: "నవసేతు ద్వారా నేరుగా దరఖాస్తు చేసుకోండి",
    hi: "नवसेतु के माध्यम से सीधे आवेदन करें",
    ta: "நவஸேது மூலம் நேரடியாக விண்ணப்பிக்கவும்",
    kn: "ನವಸೇತು ಮೂಲಕ ನೇರವಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
    mr: "नवसेतु द्वारे थेट अर्ज करा",
    bn: "নবসেতুর মাধ্যমে সরাসরি আবেদন করুন",
    gu: "નવસેતુ દ્વારા સીધી અરજી કરો",
    ml: "നവസേതു വഴി നേരിട്ട് അപേക്ഷിക്കുക",
    pa: "ਨਵਸੇਤੂ ਰਾਹੀਂ ਸਿੱਧਾ ਅਪਲਾਈ ਕਰੋ",
  }
};

// Step Guidance Messages for Every Page / Route
export const ROUTE_STEP_GUIDANCE: Record<string, Partial<Record<LanguageCode, string>>> = {
  '/': {
    en: "Welcome to NavaSetu Government Portal! Step 1: Select your language at the top. Step 2: Click 'Check My Eligibility' to fill your citizen profile. Step 3: View instant AI recommendations for welfare schemes, scholarships, and low-interest loans.",
    te: "నవసేతు ప్రభుత్వ పోర్టల్‌కు స్వాగతం! దశ 1: పైన మీ భాషను ఎంచుకోండి. దశ 2: మీ ప్రొఫైల్ నమోదు చేయడానికి 'నా అర్హతను పరిశీలించు' క్లిక్ చేయండి. దశ 3: సంక్షేమ పథకాలు, స్కాలర్‌షిప్‌లు మరియు రుణాల కోసం ప్రత్యక్ష AI సిఫార్సులను పొందండి.",
    hi: "नवसेतु सरकारी पोर्टल में आपका स्वागत है! चरण 1: ऊपर अपनी भाषा चुनें। चरण 2: अपनी प्रोफ़ाइल भरने के लिए 'अपनी पात्रता जांचें' पर क्लिक करें। चरण 3: कल्याणकारी योजनाओं, छात्रवृत्ति और कम ब्याज वाले ऋणों के लिए त्वरित AI सिफारिशें देखें।",
    ta: "நவஸேது அரசு போர்ட்டலுக்கு வரவேற்கிறோம்! படி 1: மேலே உங்கள் மொழியைத் தேர்ந்தெடுக்கவும். படி 2: உங்கள் சுயவிவரத்தை நிரப்ப 'எனது தகுதியைச் சரிபார்க்கவும்' என்பதைக் கிளிக் செய்யவும்.",
    kn: "ನವಸೇತು ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗೆ ಸ್ವಾಗತ! ಹಂತ 1: ಮೇಲೆ ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಹಂತ 2: ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಲು 'ನನ್ನ ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ' ಕ್ಲಿಕ್ ಮಾಡಿ.",
    mr: "नवसेतु शासकीय पोर्टलवर आपले स्वागत आहे! पायरी १: वर तुमची भाषा निवडा. पायरी २: तुमची पात्रता तपासण्यासाठी 'माझी पात्रता तपासा' वर क्लिक करा.",
    bn: "নবসেতু সরকারি পোর্টালে স্বাগতম! ধাপ ১: উপরে আপনার ভাষা নির্বাচন করুন। ধাপ ২: 'আমার যোগ্যতা পরীক্ষা করুন' ক্লিক করে প্রোফাইল পূরণ করুন।",
    gu: "નવસેતુ સરકારી પોર્ટલમાં આપનું સ્વાગત છે! સ્ટેપ 1: ઉપર તમારી ભાષા પસંદ કરો. સ્ટેપ 2: 'મારી પાત્રતા ચકાસો' પર ક્લિક કરો.",
    ml: "നവസേതു സർക്കാർ പോർട്ടലിലേക്ക് സ്വാഗതം! ഘട്ടം 1: മുകളിൽ ഭാഷ തിരഞ്ഞെടുക്കുക. ഘട്ടം 2: പ്രൊഫൈൽ നൽകാൻ 'എന്റെ യോഗ്യത പരിശോധിക്കുക' ക്ലിക്ക് ചെയ്യുക.",
    pa: "ਨਵਸੇਤੂ ਸਰਕਾਰੀ ਪੋਰਟਲ 'ਤੇ ਤੁਹਾਡਾ ਸੁਆਗਤ ਹੈ! ਕਦਮ 1: ਉੱਪਰ ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ। ਕਦਮ 2: ਆਪਣੀ ਯੋਗਤਾ ਜਾਂਚਣ ਲਈ ਕਲਿੱਕ ਕਰੋ।",
  },
  '/schemes': {
    en: "Government Schemes Directory. Guidance: Use the category filter dropdown to narrow schemes by Agriculture, Women Welfare, Education, or Housing. Search by scheme name or state, and click 'View Full Eligibility' on any scheme card.",
    te: "ప్రభుత్వ పథకాల డైరెక్టరీ. మార్గదర్శకత్వం: వ్యవసాయం, మహిళా సంక్షేమం, విద్య లేదా గృహనిర్మాణం ఆధారంగా పథకాలను ఫిల్టర్ చేయండి. పథకం పేరు లేదా రాష్ట్రం ద్వారా శోధించండి మరియు పూర్తి వివరాల కోసం క్లిక్ చేయండి.",
    hi: "सरकारी योजना निर्देशिका। मार्गदर्शन: कृषि, महिला कल्याण, शिक्षा या आवास के अनुसार योजनाओं को फ़िल्टर करने के लिए श्रेणी ड्रॉपडाउन का उपयोग करें। योजना के नाम से खोजें और पूर्ण विवरण देखें।",
    ta: "அரசு திட்டங்களின் அடைவு. வழிகாட்டல்: விவசாயம், மகளிர் நலன், கல்வி அல்லது வீட்டுவசதி ஆகியவற்றின் அடிப்படையில் திட்டங்களை வடிகட்டவும்.",
    kn: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಡೈರೆಕ್ಟರಿ. ಮಾರ್ಗದರ್ಶನ: ಕೃಷಿ, ಮಹಿಳಾ ಕಲ್ಯಾಣ, ಶಿಕ್ಷಣ ಅಥವಾ ವಸತಿ ಆಧಾರದ ಮೇಲೆ ಯೋಜನೆಗಳನ್ನು ಫಿಲ್ಟರ್ ಮಾಡಿ.",
    mr: "शासकीय योजना निर्देशिका. मार्गदर्शन: शेती, महिला कल्याण, शिक्षण किंवा गृहनिर्माण यानुसार योजना फिल्टर करा.",
    bn: "সরকারি প্রকল্পের ডিরেক্টরি। নির্দেশিকা: কৃষি, মহিলা কল্যাণ, শিক্ষা বা আবাসন অনুযায়ী প্রকল্প ফিল্টার করুন।",
    gu: "સરકારી યોજના નિર્દેશિકા. માર્ગદર્શન: કૃષિ, મહિલા કલ્યાણ, શિક્ષણ અથવા આવાસ અનુસાર યોજનાઓ ફિલ્ટર કરો.",
    ml: "സർക്കാർ പദ്ധതി ഡയറക്ടറി. മാർഗ്ഗനിർദ്ദേശം: കൃഷി, വനിതാ ക്ഷേമം, വിദ്യാഭ്യാസം എന്നിവ പ്രകാരം പദ്ധതികൾ തിരഞ്ഞെടുക്കുക.",
    pa: "ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ ਦੀ ਡਾਇਰੈਕਟਰੀ। ਮਾਰਗਦਰਸ਼ਨ: ਖੇਤੀਬਾੜੀ, ਮਹਿਲਾ ਭਲਾਈ, ਜਾਂ ਸਿੱਖਿਆ ਅਨੁਸਾਰ ਯੋਜਨਾਵਾਂ ਫਿਲਟਰ ਕਰੋ।",
  },
  '/scholarships': {
    en: "Student & Higher Education Scholarships. Guidance: Explore scholarships for school, undergraduate, postgraduate, and doctoral studies. Filter by study level or financial aid criteria and submit direct applications.",
    te: "విద్యార్థుల స్కాలర్‌షిప్‌లు. మార్గదర్శకత్వం: పాఠశాల, డిగ్రీ, పీజీ మరియు పరిశోధన విద్యార్థుల కోసం స్కాలర్‌షిప్‌లను అన్వేషించండి. మీ చదువు స్థాయి ఆధారంగా ఫిల్టర్ చేసి దరఖాస్తు చేసుకోండి.",
    hi: "छात्रवृत्ति पोर्टल। मार्गदर्शन: स्कूली, स्नातक, स्नातकोत्तर और अनुसंधान अध्ययन के लिए छात्रवृत्तियों की खोज करें। पात्रता जांचें और सीधे आवेदन करें।",
    ta: "மாணவர் உதவித்தொகை போர்ட்டல். வழிகாட்டல்: பள்ளி, பட்டப்படிப்பு மற்றும் உயர் கல்விக்கான உதவித்தொகைகளைக் கண்டறியவும்.",
    kn: "ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್. ಮಾರ್ಗದರ್ಶನ: ಶಾಲಾ ಮತ್ತು ಉನ್ನತ ಶಿಕ್ಷಣಕ್ಕಾಗಿ ಲಭ್ಯವಿರುವ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ಶೋಧಿಸಿ.",
    mr: "विद्यार्थी शिष्यवृत्ती पोर्टल. मार्गदर्शन: शालेय व उच्च शिक्षणासाठी उपलब्ध शिष्यवृत्ती शोधा आणि अर्ज करा.",
    bn: "ছাত্রবৃত্তি সংক্রান্ত তথ্য। নির্দেশিকা: স্কুল এবং উচ্চশিক্ষার জন্য স্কলারশিপের তালিকা থেকে বেছে নিয়ে আবেদন করুন।",
    gu: "વિદ્યાર્થી શિષ્યવૃત્તિ પોર્ટલ. માર્ગદર્શન: શાળા અને ઉચ્ચ શિક્ષણ માટે શિષ્યવૃત્તિઓ શોધો અને અરજી કરો.",
    ml: "വിദ്യാർത്ഥി സ്കോളർഷിപ്പ് പോർട്ടൽ. മാർഗ്ഗനിർദ്ദേശം: സ്കൂൾ, ഉന്നത വിദ്യാഭ്യാസ സ്കോളർഷിപ്പുകൾ കണ്ടെത്തുക.",
    pa: "ਵਿਦਿਆਰਥੀ ਵਜ਼ੀਫ਼ਾ ਪੋਰਟਲ। ਮਾਰਗਦਰਸ਼ਨ: ਸਕੂਲ ਅਤੇ ਉੱਚ ਸਿੱਖਿਆ ਲਈ ਵਜ਼ੀਫ਼ੇ ਲੱਭੋ ਅਤੇ ਅਪਲਾਈ ਕਰੋ।",
  },
  '/loans': {
    en: "Government Credit & Loan Programs. Guidance: Discover MUDRA micro-business credit, PM Vidya Lakshmi education loans, and Stand-Up India entrepreneurship schemes with low interest rates.",
    te: "ప్రభుత్వ రుణాలు మరియు క్రెడిట్ పథకాలు. మార్గదర్శకత్వం: ముద్రా మైక్రో-బిజినెస్ రుణాలు, పిఎం విద్యా లక్ష్మి విద్యా రుణాలు మరియు తక్కువ వడ్డీ రుణ పథకాలను చూడండి.",
    hi: "सरकारी ऋण योजनाएं। मार्गदर्शन: मुद्रा सूक्ष्म व्यवसाय ऋण, पीएम विद्या लक्ष्मी शिक्षा ऋण और रियायती ब्याज दरों वाले ऋण खोजें।",
    ta: "அரசு கடன் திட்டங்கள். வழிகாட்டல்: முத்ரா சிறு தொழில் கடன்கள் மற்றும் பிஎம் வித்யா லக்ஷ்மி கல்வி கடன்களை ஆராயுங்கள்.",
    kn: "ಸರ್ಕಾರಿ ಸಾಲ ಯೋಜನೆಗಳು. ಮಾರ್ಗದರ್ಶನ: ಮುದ್ರಾ ಉದ್ಯಮ ಸಾಲಗಳು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿ ಸಾಲಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
    mr: "शासकीय कर्ज योजना. मार्गदर्शन: मुद्रा कर्ज आणि शैक्षणिक कर्जाची माहिती मिळवा.",
    bn: "সরকারি ঋণ প্রকল্প। নির্দেশিকা: মুদ্রা ব্যবসা ঋণ এবং শিক্ষাগত ঋণ সম্পর্কে জানুন।",
    gu: "સરકારી લોન યોજનાઓ. માર્ગદર્શન: મુદ્રા બિઝનેસ લોન અને એજ્યુકેશન લોન મેળવો.",
    ml: "സർക്കാർ വായ്പാ പദ്ധതികൾ. മാർഗ്ഗനിർദ്ദേശം: മുദ്ര വായ്പകളും വിദ്യാഭ്യാസ വായ്പകളും കണ്ടെത്തുക.",
    pa: "ਸਰਕਾਰੀ ਕਰਜ਼ਾ ਯੋਜਨਾਵਾਂ। ਮਾਰਗਦਰਸ਼ਨ: ਮੁਦਰਾ ਅਤੇ ਵਿਦਿਆਰਥੀ ਕਰਜ਼ਿਆਂ ਦੀ ਜਾਣਕਾਰੀ ਲਓ।",
  },
  '/complete-profile': {
    en: "Citizen Profile & Eligibility Engine. Guidance: Step 1: Select your State and District. Step 2: Enter your Age and Annual Household Income. Step 3: Choose your Category, Gender, and Occupation. Step 4: Click 'Save Profile' to unlock AI matching.",
    te: "పౌరుల ప్రొఫైల్ మరియు అర్హత యంత్రం. మార్గదర్శకత్వం: దశ 1: మీ రాష్ట్రం మరియు జిల్లాను ఎంచుకోండి. దశ 2: మీ వయస్సు మరియు వార్షిక రాబడి నమోదు చేయండి. దశ 3: మీ వర్గం మరియు వృత్తిని ఎంచుకుని ప్రొఫైల్ సేవ్ చేయండి.",
    hi: "नागरिक प्रोफ़ाइल और पात्रता इंजन। मार्गदर्शन: चरण 1: अपना राज्य और जिला चुनें। चरण 2: अपनी आयु और वार्षिक आय दर्ज करें। चरण 3: अपनी श्रेणी और व्यवसाय चुनकर सहेजें।",
    ta: "குடிமகன் சுயவிவரம் மற்றும் தகுதி இயந்திரம். வழிகாட்டல்: படி 1: உங்கள் மாநிலத்தைத் தேர்ந்தெடுக்கவும். படி 2: உங்கள் வயது மற்றும் வருமானத்தை உள்ளிடவும்.",
    kn: "ನಾಗರಿಕ ಪ್ರೊಫೈಲ್ ಮತ್ತು ಅರ್ಹತಾ ಸಿಸ್ಟಮ್. ಮಾರ್ಗದರ್ಶನ: ಹಂತ 1: ನಿಮ್ಮ ರಾಜ್ಯ ಆಯ್ಕೆಮಾಡಿ. ಹಂತ 2: ವಯಸ್ಸು ಮತ್ತು ಆದಾಯವನ್ನು ನಮೂದಿಸಿ.",
    mr: "नागरिक प्रोफाइल आणि पात्रता इंजिन. मार्गदर्शन: पायरी १: तुमचे राज्य निवडा. पायरी २: वय आणि वार्षिक उत्पन्न प्रविष्ट करा.",
    bn: "নাগরিক প্রোফাইল ও যোগ্যতা পরীক্ষা। নির্দেশিকা: ধাপ ১: রাজ্য নির্বাচন করুন। ধাপ ২: বয়স ও বার্ষিক আয় প্রবেশ করান।",
    gu: "નાગરિક પ્રોફાઇલ અને પાત્રતા એન્જિન. માર્ગદર્શન: સ્ટેપ 1: તમારું રાજ્ય પસંદ કરો. સ્ટેપ 2: ઉંમર અને વાર્ષિક આવક દાખલ કરો.",
    ml: "പൗര പ്രൊഫൈലും യോഗ്യതാ എൻജിനും. മാർഗ്ഗനിർദ്ദേശം: ഘട്ടം 1: നിങ്ങളുടെ സംസ്ഥാനം തിരഞ്ഞെടുക്കുക. ഘട്ടം 2: വയസ്സും വരുമാനവും നൽകുക.",
    pa: "ਨਾਗਰਿਕ ਪ੍ਰੋਫਾਈਲ ਅਤੇ ਯੋਗਤਾ ਇੰਜਣ। ਮਾਰਗਦਰਸ਼ਨ: ਕਦਮ 1: ਆਪਣਾ ਰਾਜ ਚੁਣੋ। ਕਦਮ 2: ਉਮਰ ਅਤੇ ਆਮਦਨ ਦਰਜ ਕਰੋ।",
  },
  '/dashboard': {
    en: "Citizen Dashboard. Guidance: View your matching schemes score, review recommended welfare programs, and track the status of your submitted digital applications.",
    te: "పౌరుల డాష్‌బోర్డ్. మార్గదర్శకత్వం: మీ అర్హత సాధించిన పథకాలను చూడండి, సిఫార్సు చేయబడిన సంక్షేమ కార్యక్రమాలను సమీక్షించండి మరియు మీ దరఖాస్తు స్థితిని ట్రాక్ చేయండి.",
    hi: "नागरिक डैशबोर्ड। मार्गदर्शन: अपनी पात्र योजनाओं का स्कोर देखें, अनुशंसित कार्यक्रमों की समीक्षा करें और अपने आवेदनों की स्थिति ट्रैक करें।",
    ta: "குடிமகன் டேஷ்போர்டு. வழிகாட்டல்: உங்களுக்கான தகுதியுள்ள திட்டங்களைக் கண்டு, உங்கள் விண்ணப்பங்களின் நிலையைக் கண்காணிக்கவும்.",
    kn: "ನಾಗರಿಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್. ಮಾರ್ಗದರ್ಶನ: ನಿಮ್ಮ ಅರ್ಹ ಯೋಜನಾ ಫಲಿತಾಂಶಗಳನ್ನು ನೋಡಿ ಮತ್ತು ಅರ್ಜಿ ಸ್ಥಿತಿಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ.",
    mr: "नागरिक डॅशबोर्ड. मार्गदर्शन: तुमच्या पात्र योजनांची यादी पहा आणि अर्जाची स्थिती ट्रॅक करा.",
    bn: "নাগরিক ড্যাশবোর্ড। নির্দেশিকা: আপনার যোগ্য প্রকল্প তালিকা দেখুন এবং আবেদনের বর্তমান অবস্থা ট্র্যাক করুন।",
    gu: "નાગરિક ડેશબોર્ડ. માર્ગદર્શન: તમારી પાત્ર યોજનાઓ જુઓ અને અરજીની સ્થિતિ ટ્રૅક કરો.",
    ml: "പൗര ഡാഷ്‌ബോർഡ്. മാർഗ്ഗനിർദ്ദേശം: നിങ്ങൾക്ക് യോഗ്യമായ പദ്ധതികൾ കാണുക, അപേക്ഷാ സ്ഥിതി പരിശോധിക്കുക.",
    pa: "ਨਾਗਰਿਕ ਡੈਸ਼ਬੋਰਡ। ਮਾਰਗਦਰਸ਼ਨ: ਆਪਣੀਆਂ ਯੋਗ ਯੋਜਨਾਵਾਂ ਦੇਖੋ ਅਤੇ ਅਰਜ਼ੀਆਂ ਦੀ ਸਥਿਤੀ ਟ੍ਰੈਕ ਕਰੋ।",
  },
  '/applications': {
    en: "My Submitted Applications. Guidance: Review your application tracking codes, submission timestamps, and click 'Download Receipt Slip' for official proof.",
    te: "నా దరఖాస్తులు. మార్గదర్శకత్వం: మీ దరఖాస్తు ట్రాకింగ్ కోడ్‌లు మరియు సమర్పణ సమయాన్ని చూడండి. అధికారిక రశీదు కోసం 'రశీదు స్లిప్ డౌన్‌లోడ్ చేయి' క్లిక్ చేయండి.",
    hi: "मेरे सबमिट किए गए आवेदन। मार्गदर्शन: अपने आवेदन ट्रैकिंग कोड और सबमिशन समय की समीक्षा करें और आधिकारिक रसीद डाउनलोड करें।",
    ta: "எனது விண்ணப்பங்கள். வழிகாட்டல்: உங்கள் விண்ணப்பக் குறியீடுகளைப் பார்வையிட்டு அதிகாரப்பூர்வ ரசீதைப் பதிவிறக்கவும்.",
    kn: "ನನ್ನ ಅರ್ಜಿಗಳು. ಮಾರ್ಗದರ್ಶನ: ನಿಮ್ಮ ಅರ್ಜಿ ಟ್ರ್ಯಾಕಿಂಗ್ ಕೋಡ್‌ಗಳನ್ನು ವೀಕ್ಷಿಸಿ ಮತ್ತು ರಸೀದಿಯನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.",
    mr: "माझे सबमिट केलेले अर्ज. मार्गदर्शन: तुमचे अर्ज ट्रॅकिंग कोड पहा आणि पावती डाउनलोड करा.",
    bn: "আমার জমা দেওয়া আবেদনপত্র। নির্দেশিকা: ট্র্যাকিং কোড দেখুন এবং অফিশিয়াল রসিদ ডাউনলোড করুন।",
    gu: "મારી અરજીઓ. માર્ગદર્શન: તમારા અરજી ટ્રેકિંગ કોડ જુઓ અને સત્તાવાર રસીદ ડાઉનલોડ કરો.",
    ml: "എന്റെ അപേക്ഷകൾ. മാർഗ്ഗനിർദ്ദേശം: അപേക്ഷാ ട്രാക്കിംഗ് കോഡുകൾ കാണുക, രസീത് ഡൗൺലോഡ് ചെയ്യുക.",
    pa: "ਮੇਰੀਆਂ ਅਰਜ਼ੀਆਂ। ਮਾਰਗਦਰਸ਼ਨ: ਆਪਣੇ ਅਰਜ਼ੀ ਟ੍ਰੈਕਿੰਗ ਕੋਡ ਦੇਖੋ ਅਤੇ ਸਰਕਾਰੀ ਰਸੀਦ ਡਾਊਨਲੋਡ ਕਰੋ।",
  },
  '/chatbot': {
    en: "NavaSetu AI Assistant. Guidance: Speak or type any query in Telugu, English, or Hindi. Ask about PM Kisan, MUDRA loans, NSP scholarships, or document requirements.",
    te: "నవసేతు AI అసిస్టెంట్. మార్గదర్శకత్వం: తెలుగు, ఇంగ్లీష్ లేదా హిందీలో మాట్లాడండి లేదా టైప్ చేయండి. పిఎం కిసాన్, ముద్రా రుణాలు, స్కాలర్‌షిప్‌లు లేదా అవసరమైన పత్రాల గురించి అడగండి.",
    hi: "नवसेतु AI सहायक। मार्गदर्शन: तेलुगु, हिंदी या अंग्रेजी में बोलें या टाइप करें। पीएम किसान, मुद्रा ऋण या आवश्यक दस्तावेजों के बारे में पूछें।",
    ta: "நவஸேது AI உதவியாளர். வழிகாட்டல்: தமிழ், தெலுங்கு அல்லது ஆங்கிலத்தில் பேசுங்கள் அல்லது தட்டச்சு செய்யுங்கள்.",
    kn: "ನವಸೇತು AI ಸಹಾಯಕ. ಮಾರ್ಗದರ್ಶನ: ಕನ್ನಡ, ತೆಲುಗು ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಮಾತನಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.",
    mr: "नवसेतु AI सहाय्यक. मार्गदर्शन: मराठी, हिंदी किंवा इंग्रजीमध्ये बोला किंवा टाइप करा.",
    bn: "নবসেতু AI সহকারী। নির্দেশিকা: বাংলা, হিন্দি বা ইংরেজিতে কথা বলুন বা টাইপ করুন।",
    gu: "નવસેતુ AI સહાયક. માર્ગદર્શન: ગુજરાતી, હિન્દી અથવા અંગ્રેજીમાં બોલો અથવા ટાઇપ કરો.",
    ml: "നവസേതു AI അസിസ്റ്റന്റ്. മാർഗ്ഗനിർദ്ദേശം: മലയാളം, തെലുങ്ക് അല്ലെങ്കിൽ ഇംഗ്ലീഷിൽ സംസാരിക്കുക അല്ലെങ്കിൽ ടൈപ്പ് ചെയ്യുക.",
    pa: "ਨਵਸੇਤੂ AI ਸਹਾਇਕ। ਮਾਰਗਦਰਸ਼ਨ: ਪੰਜਾਬੀ, ਹਿੰਦੀ ਜਾਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਬੋਲੋ ਜਾਂ ਟਾਈਪ ਕਰੋ।",
  },
  '/fraud-detection': {
    en: "AI Scheme Fraud Detection Portal. Guidance: Paste any suspicious scheme name, WhatsApp message, or link. If it is flagged as a fraud scam, a warning alarm siren will sound and caution you NOT to click Apply Now.",
    te: "నకిలీ పథకాల ఫ్రాడ్ డిటెక్టర్. మార్గదర్శకత్వం: ఏదైనా సందేహాస్పదమైన పథకం పేరు లేదా వాట్సాప్ లింక్ పేస్ట్ చేసి ఫ్రాడ్ సరిచూడండి. ఫ్రాడ్ అని తేలితే అలారం మోగుతుంది, ఎట్టి పరిస్థితుల్లోనూ Apply Now క్లిక్ చేయకండి.",
    hi: "फ़्रॉड योजना डिटेक्शन पोर्टल। मार्गदर्शन: किसी भी संदिग्ध संदेश या लिंक को पेस्ट करके जांचें। फ़्रॉड होने पर अलार्म बजेगा, Apply Now पर क्लिक न करें।",
    ta: "போலி திட்ட மோசடி கண்டறிதல் போர்ட்டல். எச்சரிக்கை: சந்தேகத்திற்குரிய இணைப்புகளைச் சரிபார்க்கவும். மோசடி என்றால் அலாரம் ஒலிக்கும், Apply Now என்பதைக் கிளিক செய்ய வேண்டாம்.",
    kn: "ನಕಲಿ ಯೋಜನೆ ವಂಚನೆ ಪತ್ತೆ ಪೋರ್ಟಲ್. ಮಾರ್ಗದರ್ಶನ: ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶ ಅಥವಾ ಲಿಂಕ್ ಪರಿಶೀಲಿಸಿ. ವಂಚನೆಯಾಗಿದ್ದರೆ ಅಲಾರಾಂ ಮೊಳಗುತ್ತದೆ, Apply Now ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ.",
    mr: "फसवणूक योजना शोध पोर्टल. मार्गदर्शन: संशयास्पद संदेश किंवा लिंक तपासा. फसवणूक असल्यास अलार्म वाgroups, Apply Now वर क्लिक करू नका.",
    bn: "ভুয়ো প্রকল্প ফ্রড সনাক্তকরণ পোর্টাল। নির্দেশিকা: সন্দেহজনক তথ্য পরীক্ষা করুন। ফ্রড প্রমাণিত হলে অ্যালার্ম বাজবে, Apply Now এ ক্লিক করবেন না।",
    gu: "ફ્રોડ યોજના ડિટેક્શન પોર્ટલ. માર્ગદર્શન: શંકાસ્પદ સંદેશ અથવા લિંક ચકાસો. ફ્રોડ હોવા પર એલાર્મ વાગશે, Apply Now પર ક્લિક કરશો નહીં.",
    ml: "വ്യാജ പദ്ധതി ഫ്രോഡ് ഡിറ്റക്ഷൻ പോർട്ടൽ. മുന്നറിയിപ്പ്: സംശയമുള്ള ലിങ്കുകൾ പരിശോധിക്കുക. ഫ്രോഡ് ആണെങ്കിൽ അലാറം മുഴങ്ങും, Apply Now ക്ലിക്ക് ചെയ്യരുത്.",
    pa: "ਫ਼ਰਾਡ ਯੋਜਨਾ ਪਛਾਣ ਪੋਰਟਲ। ਮਾਰਗਦਰਸ਼ਨ: ਸ਼ੱਕੀ ਸੁਨੇਹਾ ਜਾਂ ਲਿੰਕ ਦੀ ਜਾਂਚ ਕਰੋ। ਫ਼ਰਾਡ ਹੋਣ 'ਤੇ ਅਲਾਰਮ ਵੱਜੇਗਾ, Apply Now 'ਤੇ ਕਲਿੱਕ ਨਾ ਕਰੋ।",
  },
};

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  languageOption: LanguageOption;
  t: (key: string) => string;
  getStepGuidance: (route: string) => string;
  isSpeaking: boolean;
  isListening: boolean;
  speakText: (text: string, customLang?: LanguageCode, onEnd?: () => void) => void;
  stopSpeaking: () => void;
  startListening: (onResult: (transcript: string) => void, customLang?: string, onError?: (error: string) => void) => void;
  stopListening: () => void;
  autoVoiceEnabled: boolean;
  setAutoVoiceEnabled: (enabled: boolean) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    const saved = localStorage.getItem('navasetu_language');
    return (saved as LanguageCode) || 'te'; // Default to Telugu or user choice
  });

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [autoVoiceEnabled, setAutoVoiceEnabled] = useState<boolean>(() => {
    return localStorage.getItem('navasetu_autovoice') === 'true';
  });

  const recognitionRef = useRef<any>(null);
  const remoteAudioRef = useRef<HTMLAudioElement | null>(null);

  const languageOption: LanguageOption = SUPPORTED_LANGUAGES.find(l => l.code === language) ?? SUPPORTED_LANGUAGES[1] ?? SUPPORTED_LANGUAGES[0];

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    localStorage.setItem('navasetu_language', lang);
    stopSpeaking();
  };

  useEffect(() => {
    localStorage.setItem('navasetu_autovoice', String(autoVoiceEnabled));
  }, [autoVoiceEnabled]);

  const t = (key: string): string => {
    if (UI_TRANSLATIONS[key] && UI_TRANSLATIONS[key][language]) {
      return UI_TRANSLATIONS[key][language] as string;
    }
    if (UI_TRANSLATIONS[key] && UI_TRANSLATIONS[key]['en']) {
      return UI_TRANSLATIONS[key]['en'] as string;
    }
    return key;
  };

  const getStepGuidance = (route: string): string => {
    // Normalize path
    let normalizedPath = route;
    if (route.startsWith('/schemes/') && route !== '/schemes') normalizedPath = '/schemes';

    const routeGuide = ROUTE_STEP_GUIDANCE[normalizedPath];
    const homeGuide = ROUTE_STEP_GUIDANCE['/'];

    if (routeGuide) {
      return routeGuide[language] ?? routeGuide.en ?? homeGuide?.[language] ?? homeGuide?.en ?? 'Welcome to NavaSetu';
    }

    return homeGuide?.[language] ?? homeGuide?.en ?? 'Welcome to NavaSetu';
  };

  // Text-to-Speech Engine
  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (remoteAudioRef.current) {
      remoteAudioRef.current.pause();
      remoteAudioRef.current.currentTime = 0;
      remoteAudioRef.current = null;
    }
    setIsSpeaking(false);
  };

  const prepareSpeechText = (text: string, targetLanguage: LanguageCode): string => {
    if (targetLanguage !== 'te') return text;

    return text
      .replace(/\b1\b/g, 'మొదటి')
      .replace(/\b2\b/g, 'రెండవ')
      .replace(/\b3\b/g, 'మూడవ')
      .replace(/\bAI\b/gi, 'ఏఐ');
  };

  const splitSpeechText = (text: string, maxLength = 180): string[] => {
    const words = text.trim().split(/\s+/);
    const chunks: string[] = [];
    let currentChunk = '';

    words.forEach((word) => {
      const nextChunk = currentChunk ? `${currentChunk} ${word}` : word;
      if (nextChunk.length > maxLength && currentChunk) {
        chunks.push(currentChunk);
        currentChunk = word;
      } else {
        currentChunk = nextChunk;
      }
    });

    if (currentChunk) chunks.push(currentChunk);
    return chunks;
  };

  const speakText = (text: string, customLang?: LanguageCode, onEnd?: () => void) => {
    if (!('speechSynthesis' in window)) {
      if (onEnd) onEnd();
      return;
    }

    stopSpeaking();

    const targetLangCode = customLang ?? language;
    const langConfig: LanguageOption = SUPPORTED_LANGUAGES.find(l => l.code === targetLangCode) ?? languageOption;
    const speechLang: string = langConfig.speechLang ?? 'en-IN';

    const utterance = new SpeechSynthesisUtterance(prepareSpeechText(text, targetLangCode));
    utterance.lang = speechLang;
    utterance.rate = 0.95; // Slightly slower for clear government guidance
    utterance.pitch = 1.0;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => {
      setIsSpeaking(false);
      if (onEnd) onEnd();
    };
    utterance.onerror = (err) => {
      console.warn('Speech synthesis error/cancelled:', err);
      setIsSpeaking(false);
      if (onEnd) onEnd();
    };

    // Try to find matching voice on system
    const voices = window.speechSynthesis.getVoices();
    const matchingVoice = voices.find(v => v.lang.toLowerCase().replace('_', '-').startsWith(langConfig.speechLang.toLowerCase()));

    // Use a real regional-language audio fallback when the browser has no matching voice installed.
    if (!matchingVoice && targetLangCode !== 'en') {
      const speechChunks = splitSpeechText(prepareSpeechText(text, targetLangCode));
      const playChunk = (chunkIndex: number) => {
        if (chunkIndex >= speechChunks.length) {
          remoteAudioRef.current = null;
          setIsSpeaking(false);
          if (onEnd) onEnd();
          return;
        }

        const audioUrl = `/api/voice?lang=${encodeURIComponent(speechLang)}&text=${encodeURIComponent(speechChunks[chunkIndex])}`;
        const audio = new Audio(audioUrl);
        remoteAudioRef.current = audio;
        audio.onplay = () => setIsSpeaking(true);
        audio.onended = () => playChunk(chunkIndex + 1);
        audio.onerror = () => {
          console.warn('Regional voice playback failed for chunk', chunkIndex);
          remoteAudioRef.current = null;
          setIsSpeaking(false);
          if (onEnd) onEnd();
        };
        audio.play().catch((error) => {
          console.warn('Regional voice playback failed:', error);
          remoteAudioRef.current = null;
          setIsSpeaking(false);
          if (onEnd) onEnd();
        });
      };

      playChunk(0);
      return;
    }

    if (matchingVoice) {
      utterance.voice = matchingVoice;
    }

    window.speechSynthesis.speak(utterance);
  };

  // Speech Recognition (Voice Command Input)
  const startListening = (onResult: (transcript: string) => void, customLang?: string, onError?: (error: string) => void) => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      const msg = language === 'te' 
        ? 'మీ బ్రౌజర్‌లో మైక్రోఫోన్ వాయిస్ సపోర్ట్ లేదు. దయచేసి Google Chrome లేదా Microsoft Edge వాడండి.'
        : 'Speech Recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge.';
      alert(msg);
      if (onError) onError('not-supported');
      return;
    }

    try {
      stopSpeaking();

      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (e) {
          // Ignore
        }
      }

      const instance = new SpeechRecognition();
      recognitionRef.current = instance;

      const recognitionLang: string = customLang ?? languageOption.speechLang ?? 'en-IN';
      instance.lang = recognitionLang;
      instance.interimResults = false;
      instance.maxAlternatives = 1;

      instance.onstart = () => setIsListening(true);
      instance.onend = () => setIsListening(false);
      instance.onerror = (e: any) => {
        console.error('Speech recognition error:', e.error || e);
        setIsListening(false);
        if (onError) {
          onError(e.error || 'error');
        }
      };

      instance.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          onResult(transcript);
        }
        setIsListening(false);
      };

      instance.start();
    } catch (err) {
      console.error('Failed to start speech recognition:', err);
      setIsListening(false);
      if (onError) onError('start-failed');
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        // Ignore
      }
    }
    setIsListening(false);
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        languageOption,
        t,
        getStepGuidance,
        isSpeaking,
        isListening,
        speakText,
        stopSpeaking,
        startListening,
        stopListening,
        autoVoiceEnabled,
        setAutoVoiceEnabled
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
