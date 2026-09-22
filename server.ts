import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

import authRoutes from './backend/routes/auth';
import profileRoutes from './backend/routes/profile';
import schemeRoutes from './backend/routes/schemes';
import scholarshipRoutes from './backend/routes/scholarships';
import loanRoutes from './backend/routes/loans';
import recommendationRoutes from './backend/routes/recommendations';
import applicationRoutes from './backend/routes/applications';
import { initializeDataFromCSV } from './backend/data/initializeData';

function buildLocalMultilingualReply(message: string, contextProfile?: any, language?: string) {
  const userMessage = (message || '').toLowerCase();
  const selectedLanguage = (language || 'en').toLowerCase();

  const templates: Record<string, { intro: string; body: string; closing: string }> = {
    en: {
      intro: 'NavaSetu AI Assistant:',
      body: 'I can help you with the right government schemes, scholarships, and loan support for your profile. For students, women, farmers, and families, check your category, income, age, and state details before applying.',
      closing: 'You can also open the Schemes, Scholarships, or Loans pages to compare eligibility and required documents.'
    },
    hi: {
      intro: 'नवसेतु AI सहायक:',
      body: 'मैं आपके प्रोफ़ाइल के अनुसार सही सरकारी योजनाएं, छात्रवृत्ति और लोन सहायता के लिए मार्गदर्शन कर सकता हूं। छात्र, महिला, किसान और परिवारों के लिए आय, उम्र, श्रेणी और राज्य की जानकारी देखकर आवेदन करें।',
      closing: 'आप Schemes, Scholarships या Loans पेज पर जाकर पात्रता और दस्तावेजों की तुलना भी कर सकते हैं।'
    },
    te: {
      intro: 'నవసేతు AI సహాయకుడు:',
      body: 'మీ ప్రొఫైల్‌కు సరిపోయే ప్రభుత్వ పథకాలు, స్కాలర్‌షిప్‌లు మరియు రుణ సహాయాన్ని నేను సూచించగలను. విద్యార్థులు, మహిళలు, రైతులు మరియు కుటుంబాల కోసం వయస్సు, ఆదాయం, వర్గం, రాష్ట్రం సమాచారం చూసి దరఖాస్తు చేయండి.',
      closing: 'Schemes, Scholarships లేదా Loans పేజీల్లో వెళ్లి అర్హత, అవసరమైన పత్రాలు మరియు దరఖాస్తు వివరాలు చూడవచ్చు.'
    }
  };

  const chosen = templates[selectedLanguage] || templates.en;

  if (userMessage.includes('kisan') || userMessage.includes('pm kisan') || userMessage.includes('farmer')) {
    return selectedLanguage === 'hi'
      ? `${chosen.intro} पीएम किसान योजना के लिए किसान, भूमि और आधार/खाता विवरण आवश्यक है। पात्रता के लिए आय सीमा और कृषि से जुड़ी जानकारी देखें। ${chosen.closing}`
      : selectedLanguage === 'te'
        ? `${chosen.intro} PM కిసాన్ పథకం కోసం రైతు, భూమి వివరాలు మరియు ఆధార్/బ్యాంక్ వివరాలు అవసరం. అర్హత కోసం ఆదాయం, వ్యవసాయం ఆధారిత సమాచారం పరిశీలించండి. ${chosen.closing}`
        : `${chosen.intro} For PM Kisan, farmers typically need land/identity details and bank linkage. Check your farm category and state-based eligibility before applying. ${chosen.closing}`;
  }

  if (userMessage.includes('mudra') || userMessage.includes('loan') || userMessage.includes('business')) {
    return selectedLanguage === 'hi'
      ? `${chosen.intro} मुद्रा लोन के लिए बिज़नेस प्रकार, आय और बैंकर की जानकारी जांचें। लोन का उद्देश्य, व्यवसाय का आकार और दस्तावेज़ पहले से तैयार रखें. ${chosen.closing}`
      : selectedLanguage === 'te'
        ? `${chosen.intro} ముద్రా రుణానికి వ్యాపారం రకం, ఆదాయం మరియు బ్యాంక్ వివరాలు పరిశీలించాలి. రుణ ప్రయోజనం, వ్యాపారం పరిమాణం, పత్రాలు ముందుగానే సిద్ధం చేయండి. ${chosen.closing}`
        : `${chosen.intro} For MUDRA or other business loans, check your business type, income, and bank documentation first. Prepare your activity proof and required documents before applying. ${chosen.closing}`;
  }

  if (userMessage.includes('scholarship') || userMessage.includes('student') || userMessage.includes('education')) {
    return selectedLanguage === 'hi'
      ? `${chosen.intro} छात्रवृत्ति के लिए आय, शिक्षा स्तर, श्रेणी और संस्थान का विवरण आवश्यक है। आवेदन से पहले दस्तावेज़ सूची और अंतिम तिथि जाँचें. ${chosen.closing}`
      : selectedLanguage === 'te'
        ? `${chosen.intro} స్కాలర్‌షిప్‌కు ఆదాయం, చదువు స్థాయి, వర్గం మరియు కళాశాల వివరాలు అవసరం. దరఖాస్తు 전에 పత్రాల జాబితా మరియు గడువు చూసుకోండి. ${chosen.closing}`
        : `${chosen.intro} Scholarships usually require age, study level, income, and category proof. Check the document list and deadline before you submit the application. ${chosen.closing}`;
  }

  if (userMessage.includes('women') || userMessage.includes('widow') || userMessage.includes('girl')) {
    return selectedLanguage === 'hi'
      ? `${chosen.intro} महिला/फैमिली सहायता योजनाओं के लिए श्रेणी, आय और निवास प्रमाण जरूरी होता है। अपने राज्य की महिला कल्याण योजना सूची देखें. ${chosen.closing}`
      : selectedLanguage === 'te'
        ? `${chosen.intro} మహిళా/కుటుంబ సంక్షేమ పథకాలలో వర్గం, ఆదాయం మరియు నివాస ధృవీకరణ ముఖ్యమైనది. మీ రాష్ట్రంలోని మహిళా సంక్షేమ పథకాలను చూడండి. ${chosen.closing}`
        : `${chosen.intro} Women and family support schemes usually check category, income, and residency proof. Review the state-specific scheme list before applying. ${chosen.closing}`;
  }

  const profileText = contextProfile
    ? `Age ${contextProfile.age || 'N/A'}, income ₹${contextProfile.annual_income || 'N/A'}, state ${contextProfile.state || 'N/A'}, category ${contextProfile.category || 'N/A'}.`
    : 'Profile details help us match the right scheme faster.';

  return `${chosen.intro} ${chosen.body} ${profileText} ${chosen.closing}`;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize data from CSV files on server startup
  await initializeDataFromCSV();

  // REST API Routes
  app.use('/api/auth', authRoutes);
  app.use('/api/profile', profileRoutes);
  app.use('/api/schemes', schemeRoutes);
  app.use('/api/scholarships', scholarshipRoutes);
  app.use('/api/loans', loanRoutes);
  app.use('/api/recommendations', recommendationRoutes);
  app.use('/api/applications', applicationRoutes);

  // Proxy regional voice audio through the app so browsers can play it same-origin.
  app.get('/api/voice', async (req, res) => {
    const text = String(req.query.text || '').trim();
    const language = String(req.query.lang || 'te-IN').trim();

    if (!text) {
      return res.status(400).json({ error: 'Voice text is required' });
    }

    try {
      const voiceUrl = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(language)}&q=${encodeURIComponent(text)}`;
      const voiceResponse = await fetch(voiceUrl);

      if (!voiceResponse.ok) {
        return res.status(voiceResponse.status).json({ error: 'Regional voice service unavailable' });
      }

      res.setHeader('Content-Type', voiceResponse.headers.get('content-type') || 'audio/mpeg');
      res.setHeader('Cache-Control', 'no-store');
      return res.send(Buffer.from(await voiceResponse.arrayBuffer()));
    } catch (error) {
      console.error('Regional voice proxy error:', error);
      return res.status(502).json({ error: 'Unable to load regional voice audio' });
    }
  });

  // Chatbot Assistant AI Endpoint
  app.post('/api/chatbot/query', async (req, res) => {
    try {
      const { message, contextProfile, language } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'Message query is required' });
      }

      const langMap: Record<string, string> = {
        te: 'Telugu (తెలుగు)',
        hi: 'Hindi (हिंदी)',
        ta: 'Tamil (தமிழ்)',
        kn: 'Kannada (ಕನ್ನಡ)',
        mr: 'Marathi (मराठी)',
        bn: 'Bengali (বাংলা)',
        gu: 'Gujarati (ગુજરાતી)',
        ml: 'Malayalam (മലയാളം)',
        pa: 'Punjabi (ਪੰਜਾਬੀ)',
        or: 'Odia (ଓଡ଼ିଆ)',
        as: 'Assamese (অসমীয়া)',
        ur: 'Urdu (اردو)',
        ne: 'Nepali (नेपाली)',
        en: 'English'
      };

      const targetLanguage = langMap[language] || 'Telugu (తెలుగు) or English';

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        const reply = buildLocalMultilingualReply(message, contextProfile, language);
        return res.json({
          reply,
          sources: ["National Portal of India (india.gov.in)", "Direct Benefit Transfer (dbtbharat.gov.in)"]
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are NavaSetu AI, an expert Indian Government Scheme, Scholarship, and Loan Voice & Step-by-Step Guidance Assistant.
Citizen Question: "${message}"
${contextProfile ? `Citizen Profile Context: Age ${contextProfile.age || 'N/A'}, Income ₹${contextProfile.annual_income || 'N/A'}, State ${contextProfile.state || 'N/A'}, Category ${contextProfile.category || 'N/A'}, Occupation ${contextProfile.occupation || 'N/A'}` : ''}

CRITICAL INSTRUCTION: Respond directly in the citizen's requested language: **${targetLanguage}**.
Please provide concise, clear, highly helpful, step-by-step guidance in ${targetLanguage}. Explain required documents, eligibility rules, and official application portals. Keep tone respectful, encouraging, government-service oriented, and easy to read/listen to.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });

      return res.json({
        reply: response.text || 'I could not parse the scheme details at this moment. Please try rephrasing your query.',
        sources: ["National Portal of India", "MyScheme.gov.in"]
      });
    } catch (err: any) {
      console.error('Chatbot error:', err);
      return res.status(500).json({
        reply: 'I am currently unable to process AI queries right now. You can still browse all verified government schemes directly in the portal!',
        error: err.message
      });
    }
  });

  // Healthcheck endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', app: 'NavaSetu - AI Government Assistant' });
  });

  // Vite development middleware vs production static distribution
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NavaSetu Server active on http://0.0.0.0:${PORT}`);
  });
}

startServer();
