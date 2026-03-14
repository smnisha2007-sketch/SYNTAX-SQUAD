const TRANSLATIONS = {
  'en-IN': {
    greetingHTML: "<p>Hello! 👋 I'm your <strong>My Rights Assistant</strong>.</p><p>I can help you find government schemes. You can ask me questions like:</p><p>• 'Schemes for students'</p><p>• 'I am a 25 year old farmer from Tamil Nadu'</p><p>• 'Government schemes for women'</p><p>Or tap a suggestion button below! 👇</p>",
    greetingSpeech: "Hello! I am your My Rights Assistant. I can help you find government schemes. Tell me about yourself or ask about schemes for students, farmers, women, or any category.",
    thankHTML: "<p>You're welcome! 😊</p><p>Feel free to ask me anything else about government schemes. I'm always here to help!</p>",
    thankSpeech: "You're welcome! Feel free to ask me anything else about government schemes.",
    guideHTML: "<p><strong>📋 How to Find & Apply for Schemes:</strong></p><p><strong>Step 1:</strong> Tell me about yourself (age, gender, occupation, state)</p><p><strong>Step 2:</strong> I'll find matching schemes for you</p><p><strong>Step 3:</strong> Click on any scheme to view full details</p><p><strong>Step 4:</strong> Use the Apply Online link to apply on the official website</p>",
    guideSpeech: "Here is a step by step guide. Step 1, Tell me about yourself. Step 2, I will find matching schemes. Step 3, Click on any scheme for details. Step 4, Use the Apply Online link.",
    foundSchemes: (count) => `I found <strong>${count} scheme${count > 1 ? 's' : ''}</strong> for you! Here are the top results:`,
    moreSchemes: (count) => `...and ${count} more! Use the <strong>Eligibility Checker</strong> for complete results. 📋`,
    clickDetails: "🔍 <em>Click any scheme to view full details and apply!</em>",
    foundSpeech: (count, names) => `I found ${count} schemes for you. The top results include: ${names}. Click on any scheme for more details.`,
    noMatchHTML: "<p>I couldn't find exact matches based on your query. 😔</p><p>Try providing more details like:</p><p>• Your <strong>age</strong> (e.g. 'I am 25 years old')</p><p>• Your <strong>occupation</strong> (student, farmer, self-employed)</p><p>• Your <strong>state</strong> (e.g. 'from Tamil Nadu')</p>",
    noMatchSpeech: "I couldn't find exact matches. Try providing more details like your age, occupation, or state.",
    fallbackHTML: "<p>I'd love to help! 🤝</p><p>Please tell me about yourself so I can find the best schemes. For example:</p><p>• <em>'I am a 30 year old farmer from Tamil Nadu'</em></p><p>• <em>'Schemes for women entrepreneurs'</em></p>",
    fallbackSpeech: "Please tell me about yourself. For example, say: I am a 30 year old farmer from Tamil Nadu. Or you can ask about schemes.",
    listening: "🔴 Listening...",
    thinking: "Thinking...",
    readyToHelp: "Ready to help",
    speaking: "🔊 Speaking...",
    noSupport: "⚠️ Sorry, your browser does not support voice recognition. Please type your question.",
    noSpeech: "No speech detected. Try again.",
    micDenied: "Microphone access denied",
    micWarning: "⚠️ Please allow microphone access in your browser settings to use voice input.",
    micError: "Error occurred. Try again.",
    inputPlaceholder: "Type or speak your question...",
    stopBtn: "⏹ Stop",
    listeningText: "Listening...",
    welcomeHTML: "<p>Namaste! I'm your <strong>My Rights Voice Assistant</strong>. 🎙️</p><p>Ask me about government schemes using your voice or text.</p>",
    suggestions: [
      {text: "Schemes for students", label: "Student Schemes", icon: "🎓"},
      {text: "Schemes for farmers", label: "Farmer Schemes", icon: "🌾"},
      {text: "Schemes for women", label: "Women Schemes", icon: "👩"},
      {text: "Health insurance", label: "Health Schemes", icon: "🏥"}
    ]
  },
  'ta-IN': {
    greetingHTML: "<p>வணக்கம்! 👋 நான் உங்கள் <strong>My Rights உதவியாளர்</strong>.</p><p>அரசு திட்டங்களை கண்டறிய நான் உதவுகிறேன். நீங்கள் இவ்வாறு கேட்கலாம்:</p><p>• 'மாணவர்களுக்கான திட்டங்கள்'</p><p>• 'நான் தமிழ்நாட்டைச் சேர்ந்த 25 வயது விவசாயி'</p><p>• 'பெண்களுக்கான அரசு திட்டங்கள்'</p><p>அல்லது கீழே ஒரு பரிந்துரையைத் தேர்ந்தெடுக்கவும்! 👇</p>",
    greetingSpeech: "வணக்கம்! நான் உங்கள் அமைப்பின் உதவியாளர். திட்டங்களை கண்டறிய நான் உதவுகிறேன். உங்களைப் பற்றி சொல்லுங்கள் அல்லது மாணவர், விவசாயி திட்டங்களை பற்றி கேளுங்கள்.",
    thankHTML: "<p>நன்றி! 😊</p><p>அரசு திட்டங்கள் பற்றி வேறெதேனும் கேட்க விரும்பினால் தாராளமாக கேட்கலாம். நான் உதவ காத்திருக்கிறேன்!</p>",
    thankSpeech: "நன்றி! திட்டங்கள் பற்றி வேறெதேனும் கேட்க விரும்பினால் கேட்கலாம்.",
    guideHTML: "<p><strong>📋 திட்டங்களை கண்டுபிடித்து விண்ணப்பிப்பது எப்படி:</strong></p><p><strong>படி 1:</strong> உங்களைப் பற்றி சொல்லுங்கள் (வயது, பாலினம், தொழில்)</p><p><strong>படி 2:</strong> உங்களுக்கு பொருத்தமான திட்டங்களை நான் கண்டறிவேன்</p><p><strong>படி 3:</strong> முழு விவரங்களை காண எந்த ஒரு திட்டத்தையும் கிளிக் செய்யவும்</p><p><strong>படி 4:</strong> அதிகாரப்பூர்வ இணையதளத்தில் விண்ணப்பிக்க இணைப்பை பயன்படுத்தவும்</p>",
    guideSpeech: "இதோ ஒரு வழிகாட்டி. படி 1, உங்களைப் பற்றி சொல்லுங்கள். படி 2, உங்களுக்கு பொருத்தமான திட்டங்களை நான் கண்டறிவேன். படி 3, விவரங்களுக்கு திட்டத்தை கிளிக் செய்யவும்.",
    foundSchemes: (count) => `உங்களுக்காக <strong>${count} திட்டங்களை</strong> கண்டறிந்துள்ளேன்! இதோ சிறந்த முடிவுகள்:`,
    moreSchemes: (count) => `...மற்றும் ${count} திட்டங்கள்! முழுமையான முடிவுகளுக்கு தகுதி சரிபார்ப்பான்-ஐ பயன்படுத்தவும். 📋`,
    clickDetails: "🔍 <em>முழு விவரங்களை காணவும் விண்ணப்பிக்கவும் எந்த ஒரு திட்டத்தையும் கிளிக் செய்யவும்!</em>",
    foundSpeech: (count, names) => `உங்களுக்காக ${count} திட்டங்களை கண்டறிந்துள்ளேன். சிறந்த முடிவுகள்: ${names}. மேலும் விவரங்களுக்கு திட்டத்தை கிளிக் செய்யவும்.`,
    noMatchHTML: "<p>உங்கள் தகவலுக்கு சரியான திட்டங்கள் கிடைக்கவில்லை. 😔</p><p>மேலும் தகவல்களை வழங்க முயற்சிக்கவும்:</p><p>• உங்கள் <strong>வயது</strong> (உ.தா: 'எனக்கு 25 வயது')</p><p>• உங்கள் <strong>தொழில்</strong> (மாணவர், விவசாயி)</p><p>• உங்கள் <strong>மாநிலம்</strong></p>",
    noMatchSpeech: "சரியான திட்டங்கள் கிடைக்கவில்லை. உங்கள் வயது, தொழில் அல்லது மாநிலம் போன்ற மேலும் தகவல்களை வழங்க முயற்சிக்கவும்.",
    fallbackHTML: "<p>நான் உதவ விரும்புகிறேன்! 🤝</p><p>உங்களுக்கு சிறந்த திட்டங்களை கண்டறிய உங்களைப் பற்றி சொல்லுங்கள். உதாரணமாக:</p><p>• <em>'நான் தமிழ்நாட்டைச் சேர்ந்த 30 வயது விவசாயி'</em></p>",
    fallbackSpeech: "உங்களைப் பற்றி சொல்லுங்கள். உதாரணமாக: நான் தமிழ்நாட்டைச் சேர்ந்த 30 வயது விவசாயி என்று சொல்லலாம். அல்லது திட்டங்கள் பற்றி கேட்கலாம்.",
    listening: "🔴 கேட்கிறது...",
    thinking: "சிந்திக்கிறது...",
    readyToHelp: "உதவ தயார்",
    speaking: "🔊 பேசுகிறது...",
    noSupport: "⚠️ மன்னிக்கவும், உங்கள் உலாவி குரல் ஏற்பை ஆதரிக்கவில்லை. தட்டச்சு செய்யவும்.",
    noSpeech: "குரல் கேட்கவில்லை. மீண்டும் முயற்சிக்கவும்.",
    micDenied: "மைக்ரோஃபோன் அணுகல் மறுக்கப்பட்டது",
    micWarning: "⚠️ குரல் உள்ளீட்டைப் பயன்படுத்த உலாவி அமைப்புகளில் மைக்ரோஃபோன் அணுகலை அனுமதிக்கவும்.",
    micError: "பிழை ஏற்பட்டது. மீண்டும் முயற்சிக்கவும்.",
    inputPlaceholder: "உங்கள் கேள்வியை தட்டச்சு செய்யவும் அல்லது பேசவும்...",
    stopBtn: "⏹ நிறுத்து",
    listeningText: "கேட்கிறது...",
    welcomeHTML: "<p>வணக்கம்! நான் உங்கள் <strong>குரல் உதவியாளர்</strong>. 🎙️</p><p>குரல் அல்லது உரை மூலம் அரசு திட்டங்கள் பற்றி கேளுங்கள்.</p>",
    suggestions: [
      {text: "மாணவர்களுக்கான திட்டங்கள்", label: "மாணவர் திட்டங்கள்", icon: "🎓"},
      {text: "விவசாயிகளுக்கான திட்டங்கள்", label: "விவசாய திட்டங்கள்", icon: "🌾"},
      {text: "பெண்களுக்கான திட்டங்கள்", label: "பெண்கள் திட்டங்கள்", icon: "👩"},
      {text: "சுகாதார திட்டங்கள்", label: "சுகாதார திட்டங்கள்", icon: "🏥"}
    ]
  },
  'hi-IN': {
    greetingHTML: "<p>नमस्ते! 👋 मैं आपका <strong>सहायक</strong> हूँ।</p><p>मैं आपको सरकारी योजनाएँ खोजने में मदद कर सकता हूँ। आप मुझसे पूछ सकते हैं:</p><p>• 'छात्रों के लिए योजनाएँ'</p><p>• 'मैं 25 वर्षीय किसान हूँ'</p><p>• 'महिलाओं के लिए सरकारी योजनाएँ'</p>",
    greetingSpeech: "नमस्ते! मैं आपका सहायक हूँ। मैं आपको सरकारी योजनाएँ खोजने में मदद कर सकता हूँ। मुझे अपने बारे में बताएँ या छात्रों, किसानों, महिलाओं के बारे में पूछें।",
    thankHTML: "<p>आपका स्वागत है! 😊</p><p>सरकारी योजनाओं के बारे में कुछ भी पूछने के लिए स्वतंत्र महसूस करें। मैं हमेशा मदद के लिए यहाँ हूँ!</p>",
    thankSpeech: "आपका स्वागत है! सरकारी योजनाओं के बारे में कुछ भी पूछने के लिए स्वतंत्र महसूस करें।",
    guideHTML: "<p><strong>📋 योजनाएं कैसे खोजें और आवेदन करें:</strong></p><p><strong>चरण 1:</strong> मुझे अपने बारे में बताएं (आयु, लिंग, पेशा)</p><p><strong>चरण 2:</strong> मैं आपके लिए उपयुक्त योजनाएं खोजूंगा</p><p><strong>चरण 3:</strong> पूरा विवरण देखने के लिए किसी भी योजना पर क्लिक करें</p><p><strong>चरण 4:</strong> आधिकारिक वेबसाइट पर आवेदन करने के लिए लिंक का उपयोग करें</p>",
    guideSpeech: "यहाँ एक मार्गदर्शिका है। चरण 1, अपने बारे में बताएं। चरण 2, मैं आपके लिए उपयुक्त योजनाएं खोजूंगा। चरण 3, विवरण के लिए योजना पर क्लिक करें।",
    foundSchemes: (count) => `मुझे आपके लिए <strong>${count} योजनाएँ</strong> मिली हैं! यहाँ शीर्ष परिणाम हैं:`,
    moreSchemes: (count) => `...और ${count} अधिक! पूर्ण परिणामों के लिए चेकर का उपयोग करें। 📋`,
    clickDetails: "🔍 <em>पूरा विवरण देखने और आवेदन करने के लिए किसी भी योजना पर क्लिक करें!</em>",
    foundSpeech: (count, names) => `मुझे आपके लिए ${count} योजनाएँ मिली हैं। शीर्ष परिणामों में शामिल हैं: ${names}. अधिक विवरण के लिए किसी भी योजना पर क्लिक करें।`,
    noMatchHTML: "<p>मुझे आपकी क्वेरी के आधार पर सटीक मिलान नहीं मिले। 😔</p><p>अधिक विवरण प्रदान करने का प्रयास करें जैसे:</p><p>• आपकी <strong>आयु</strong> (उदा. 'मैं 25 वर्ष का हूँ')</p><p>• आपका <strong>पेशा</strong> (छात्र, किसान)</p>",
    noMatchSpeech: "सटीक मिलान नहीं मिले। कृपया अपनी आयु, पेशा, या राज्य जैसे अधिक विवरण प्रदान करने का प्रयास करें।",
    fallbackHTML: "<p>मुझे मदद करने में खुशी होगी! 🤝</p><p>कृपया मुझे अपने बारे में बताएं ताकि मैं सर्वोत्तम योजनाएं खोज सकूं। उदाहरण के लिए:</p><p>• <em>'मैं 30 वर्ष का किसान हूँ'</em></p>",
    fallbackSpeech: "कृपया मुझे अपने बारे में बताएं। उदाहरण के लिए, कहें: मैं 30 वर्ष का किसान हूँ। या योजनाओं के बारे में पूछें।",
    listening: "🔴 सुन रहा हूँ...",
    thinking: "सोच रहा हूँ...",
    readyToHelp: "मदद के लिए तैयार",
    speaking: "🔊 बोल रहा हूँ...",
    noSupport: "⚠️ क्षमा करें, आपका ब्राउज़र ध्वनि पहचान का समर्थन नहीं करता है। कृपया टाइप करें।",
    noSpeech: "कोई आवाज़ नहीं सुनी गई। पुनः प्रयास करें।",
    micDenied: "माइक्रोफ़ोन एक्सेस अस्वीकृत",
    micWarning: "⚠️ कृपया ध्वनि इनपुट का उपयोग करने के लिए ब्राउज़र सेटिंग्स में माइक्रोफ़ोन एक्सेस की अनुमति दें।",
    micError: "त्रुटि हुई। पुनः प्रयास करें।",
    inputPlaceholder: "अपना प्रश्न टाइप करें या बोलें...",
    stopBtn: "⏹ रोकें",
    listeningText: "सुन रहा हूँ...",
    welcomeHTML: "<p>नमस्ते! मैं आपका वॉइस असिस्टेंट हूँ। 🎙️</p><p>आवाज़ या टेक्स्ट का उपयोग करके मुझसे सरकारी योजनाओं के बारे में पूछें।</p>",
    suggestions: [
      {text: "छात्रों के लिए योजनाएं", label: "छात्र योजनाएं", icon: "🎓"},
      {text: "किसानों के लिए योजनाएं", label: "किसान योजनाएं", icon: "🌾"},
      {text: "महिलाओं के लिए योजनाएं", label: "महिला योजनाएं", icon: "👩"},
      {text: "स्वास्थ्य बीमा", label: "स्वास्थ्य योजनाएं", icon: "🏥"}
    ]
  }
};

const GREETING_PATTERNS = {
  'en-IN': /^(hi|hello|hey|namaste|vanakkam|namaskar|help|hola)[\s!.,]?$/i,
  'ta-IN': /^(hi|hello|hey|vanakkam|வணக்கம்|ஹலோ|உதவி)[\s!.,]?$/i,
  'hi-IN': /^(hi|hello|hey|namaste|namaskar|नमस्ते|नमस्कार|मदद)[\s!.,]?$/i
};

const THANK_PATTERNS = {
  'en-IN': /\b(thank|thanks|dhanyavaad|nandri)\b/i,
  'ta-IN': /\b(nandri|நன்றி|நன்றிகள்|thanks)\b/i,
  'hi-IN': /\b(dhanyavaad|shukriya|धन्यवाद|शुक्रिया|thanks)\b/i
};

const GUIDE_PATTERNS = {
  'en-IN': /\b(how to apply|how do i|step by step|guide|process|procedure)\b/i,
  'ta-IN': /\b(எப்படி விண்ணப்பிப்பது|வழிமுறை|விண்ணப்பிக்கும் முறை|செயல்முறை|how to apply)\b/i,
  'hi-IN': /\b(कैसे आवेदन करें|प्रक्रिया|आवेदन प्रक्रिया|तरीका|how to apply)\b/i
};

const TAMIL_KEYWORDS = {
  student: /மாணவன்|மாணவி|மாணவர்|படிப்பு|பள்ளி|கல்லூரி|கல்வி/,
  farmer: /விவசாயி|உழவர்|விவசாயம்|பயிர்/,
  women: /பெண்|பெண்கள்|மகளிர்|பெண்ணுக்கு/,
  health: /சுகாதாரம்|மருத்துவம்|மருத்துவமனை|காப்பீடு/,
  senior: /முதியோர்|வயதான|ஓய்வூதியம்/,
  disability: /மாற்றுத்திறனாளி|ஊனமுற்றோர்/,
  selfEmployed: /சுயதொழில்|வியாபாரம்|தொழில்/,
  housing: /வீடு|வீட்டு/,
  child: /குழந்தை|குழந்தைகள்/,
  girlChild: /பெண் குழந்தை|மகள்/
};

const HINDI_KEYWORDS = {
  student: /छात्र|विद्यार्थी|पढ़ाई|स्कूल|कॉलेज|शिक्षा/,
  farmer: /किसान|खेती|कृषि|फसल/,
  women: /महिला|औरत|महिलाओं|लड़की/,
  health: /स्वास्थ्य|चिकित्सा|अस्पताल|बीमा/,
  senior: /वरिष्ठ|बुजुर्ग|पेंशन/,
  disability: /विकलांग|दिव्यांग/,
  selfEmployed: /स्वरोजगार|व्यापार|व्यवसाय/,
  housing: /घर|आवास|मकान/,
  child: /बच्चा|बच्चे|शिशु/,
  girlChild: /बालिका|बेटी/
};

function getLang() {
  return TRANSLATIONS[currentLang] || TRANSLATIONS['en-IN'];
}
