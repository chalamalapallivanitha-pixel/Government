import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Bot, Send, User, Sparkles, Shield, BookOpen, Mic, MicOff, Volume2, Globe } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage, SUPPORTED_LANGUAGES, LanguageCode } from '../context/LanguageContext';
import { api } from '../services/api';

interface Message {
  sender: 'user' | 'bot';
  text: string;
  sources?: string[];
}

export const Chatbot: React.FC = () => {
  const { profile } = useAuth();
  const { language, setLanguage, languageOption, speakText, startListening, stopListening, isListening } = useLanguage();
  const [searchParams] = useSearchParams();

  const getGreeting = (lang: LanguageCode) => {
    switch (lang) {
      case 'te':
        return 'నమస్కారం! నేను నవసేతు AI సహాయకుడిని. ప్రభుత్వ పథకాలు, స్కాలర్‌షిప్‌లు, రుణాలు మరియు అవసరమైన పత్రాల సమాచారం కోసం నన్ను అడగండి.';
      case 'hi':
        return 'नमस्ते! मैं नवसेतु AI सहायक हूं। सरकारी योजनाओं, छात्रवृत्तियों, ऋण और आवश्यक दस्तावेजों के बारे में मुझसे पूछें।';
      case 'ta':
        return 'வணக்கம்! நான் நவஸேது AI உதவியாளர். அரசு நலத்திட்டங்கள், உதவித்தொகைகள் பற்றி என்னிடம் கேளுங்கள்.';
      case 'kn':
        return 'ನಮಸ್ಕಾರ! ನಾನು ನವಸೇತು AI ಸಹಾಯಕ. ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು, ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು ಮತ್ತು ಸಾಲಗಳ ಬಗ್ಗೆ ನನ್ನನ್ನು ಕೇಳಿ.';
      case 'ml':
        return 'നമസ്കാരം! ഞാൻ നവസേതു AI അസിസ്റ്റന്റാണ്. സർക്കാർ പദ്ധതികൾ, സ്കോളർഷിപ്പുകൾ, വായ്പകൾ, ആവശ്യമായ രേഖകൾ എന്നിവയെക്കുറിച്ച് ചോദിക്കൂ.';
      case 'mr':
        return 'नमस्कार! मी नवसेतु AI सहाय्यक आहे. सरकारी योजना, शिष्यवृत्ती, कर्ज आणि आवश्यक कागदपत्रांबद्दल विचारा.';
      case 'bn':
        return 'নমস্কার! আমি নবসেতু AI সহায়ক। সরকারি প্রকল্প, বৃত্তি, ঋণ এবং প্রয়োজনীয় নথি সম্পর্কে জিজ্ঞাসা করুন।';
      case 'gu':
        return 'નમસ્તે! હું નવસેતુ AI સહાયક છું. સરકારી યોજનાઓ, શિષ્યવૃત્તિ, લોન અને જરૂરી દસ્તાવેજો વિશે પૂછો.';
      case 'pa':
        return 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਨਵਸੇਤੂ AI ਸਹਾਇਕ ਹਾਂ। ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ, ਵਜ਼ੀਫ਼ਿਆਂ, ਕਰਜ਼ਿਆਂ ਅਤੇ ਲੋੜੀਂਦੇ ਦਸਤਾਵੇਜ਼ਾਂ ਬਾਰੇ ਪੁੱਛੋ।';
      case 'or':
        return 'ନମସ୍କାର! ମୁଁ ନବସେତୁ AI ସହାୟକ। ସରକାରୀ ଯୋଜନା, ଛାତ୍ରବୃତ୍ତି, ଋଣ ଏବଂ ଆବଶ୍ୟକ ଦଲିଲ ବିଷୟରେ ପଚାରନ୍ତୁ।';
      case 'as':
        return 'নমস্কাৰ! মই নৱসেতু AI সহায়ক। চৰকাৰী আঁচনি, বৃত্তি, ঋণ আৰু প্ৰয়োজনীয় নথিপত্ৰৰ বিষয়ে সুধিব পাৰে।';
      case 'ur':
        return 'السلام علیکم! میں نواسیتو AI اسسٹنٹ ہوں۔ سرکاری اسکیموں، وظائف، قرضوں اور ضروری دستاویزات کے بارے میں پوچھیں۔';
      case 'ne':
        return 'नमस्ते! म नवसेतु AI सहायक हुँ। सरकारी योजना, छात्रवृत्ति, ऋण र आवश्यक कागजातबारे सोध्नुहोस्।';
      default:
        return 'Namaste! I am NavaSetu AI Assistant. I can help you discover government welfare schemes, scholarships, loan eligibility rules, and document requirements. How can I assist you today?';
    }
  };

  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: getGreeting(language)
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  // Check for voice command query in URL search params
  useEffect(() => {
    const query = searchParams.get('query');
    if (query) {
      handleSend(query);
    }
  }, [searchParams]);

  // Update greeting when language changes
  useEffect(() => {
    setMessages(prev => [
      ...prev,
      {
        sender: 'bot',
        text: `Language updated to ${languageOption.nativeName} (${languageOption.name}). ${getGreeting(language)}`
      }
    ]);
  }, [language]);

  const SUGGESTIONS: Partial<Record<LanguageCode, string[]>> = {
    te: [
      "సంవత్సర ఆదాయం 3 లక్షల లోపు ఉన్నవారికి ఏ పథకాలు ఉన్నాయి?",
      "పోస్ట్-మెట్రిక్ SC/ST స్కాలర్‌షిప్‌కి ఏ పత్రాలు కావాలి?",
      "పిఎం ముద్రా బిజినెస్ లోన్ కోసం ఎలా దరఖాస్తు చేయాలి?",
      "పిఎం సూర్య ఘర్ ఉచిత విద్యుత్ యోజన వివరాలు చెప్పండి"
    ],
    hi: [
      "3 लाख से कम आय वालों के लिए कौन सी योजनाएं हैं?",
      "स्कॉलरशिप के लिए कौन से दस्तावेज चाहिए?",
      "पीएम मुद्रा लोन के लिए आवेदन कैसे करें?",
      "पीएम सूर्य घर मुफ्त बिजली योजना क्या है?"
    ],
    en: [
      "What schemes am I eligible for with annual income under 3 Lakhs?",
      "What documents are required for Post-Matric SC/ST Scholarship?",
      "How do I apply for PM MUDRA Business Loan?",
      "Explain PM Surya Ghar Muft Bijli Yojana rooftop solar subsidy"
    ],
    ta: ["3 லட்சம் വരുമാനത്തിന് என்ன திட்டங்கள் ఉన్నాయి?"],
    kn: ["3 ಲಕ್ಷ ವಾರ್ಷಿಕ ಆದಾಯಕ್ಕೆ ಯಾವ ಯೋಜನೆಗಳಿವೆ?"],
    mr: ["३ लाखांपेक्षा कमी उत्पन्नासाठी कोणत्या योजना आहेत?"],
    bn: ["৩ লাখের কম আয়ের জন্য কী কী প্রকল্প আছে?"],
    gu: ["૩ લાખથી ઓછી આવક માટે કઈ યોજનાઓ છે?"],
    ml: ["3 ലക്ഷത്തിൽ താഴെ വരുമാനമുള്ളവർക്ക് ഏത് പദ്ധതികളുണ്ട്?"],
    pa: ["3 ਲੱਖ ਤੋਂ ਘੱਟ ਆਮਦਨ ਵਾਲਿਆਂ ਲਈ ਕਿਹੜੀਆਂ ਯੋਜਨਾਵਾਂ ਹਨ?"]
  };

  const currentSuggestions = SUGGESTIONS[language] || SUGGESTIONS.en || [];

  const handleSend = async (queryText?: string) => {
    const messageToSend = queryText || input;
    if (!messageToSend.trim()) return;

    const userMsg: Message = { sender: 'user', text: messageToSend };
    setMessages(prev => [...prev, userMsg]);
    if (!queryText) setInput('');
    setLoading(true);

    try {
      const data = await api.queryChatbot(messageToSend, profile, language);
      const botMsg: Message = {
        sender: 'bot',
        text: data.reply,
        sources: data.sources
      };
      setMessages(prev => [...prev, botMsg]);

      // Automatically speak AI answer if generated
      speakText(data.reply);
    } catch (err: any) {
      setMessages(prev => [
        ...prev,
        {
          sender: 'bot',
          text: 'I am currently operating in basic mode. You can browse all verified government schemes directly in our Schemes Directory!'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleMicClick = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening((transcript) => {
        setInput(transcript);
        handleSend(transcript);
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col h-[700px] overflow-hidden">
        {/* Chat Header */}
        <div className="p-4 sm:p-6 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
              <Bot className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center space-x-1.5">
                <span>NavaSetu AI Voice & Multilingual Assistant</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              </h2>
              <p className="text-[11px] text-slate-500">
                Active Language: <strong className="text-blue-700">{languageOption.nativeName} ({languageOption.name})</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold rounded-lg px-2.5 py-1.5 outline-none cursor-pointer"
            >
              {SUPPORTED_LANGUAGES.map(l => (
                <option key={l.code} value={l.code}>
                  {l.nativeName} ({l.name})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Message Log */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-slate-50/50">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start space-x-3 ${msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                msg.sender === 'user' ? 'bg-blue-600 text-white' : 'bg-white text-blue-600 border border-slate-200'
              }`}>
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div className={`max-w-[80%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed shadow-sm relative group ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-tr-none font-medium'
                  : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none whitespace-pre-wrap'
              }`}>
                <p>{msg.text}</p>

                {msg.sender === 'bot' && (
                  <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2 text-[10px]">
                    {msg.sources && msg.sources.length > 0 ? (
                      <span className="text-slate-500 flex items-center space-x-1">
                        <BookOpen className="w-3 h-3 text-blue-600" />
                        <span>Reference: {msg.sources.join(', ')}</span>
                      </span>
                    ) : (
                      <span></span>
                    )}

                    <button
                      onClick={() => speakText(msg.text)}
                      className="px-2 py-1 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-md font-bold flex items-center space-x-1 transition-colors"
                      title="Listen to response"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-blue-600" />
                      <span>Listen in {languageOption.nativeName}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center space-x-2 text-xs text-slate-600 p-3 bg-white border border-slate-200 rounded-xl w-fit shadow-sm">
              <Bot className="w-4 h-4 text-blue-600 animate-spin" />
              <span>Analyzing government rules in {languageOption.nativeName}...</span>
            </div>
          )}
        </div>

        {/* Quick Suggestions Bar */}
        <div className="px-4 py-2 bg-slate-50 border-t border-slate-200 overflow-x-auto flex space-x-2 no-scrollbar text-[11px]">
          {currentSuggestions.map((sug, i) => (
            <button
              key={i}
              onClick={() => handleSend(sug)}
              className="px-3 py-1 bg-white hover:bg-blue-50 text-slate-700 hover:text-blue-700 rounded-full border border-slate-200 whitespace-nowrap shrink-0 transition-colors shadow-sm"
            >
              {sug}
            </button>
          ))}
        </div>

        {/* Input Bar with Voice Mic Button */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-4 bg-white border-t border-slate-200 flex items-center gap-2"
        >
          <button
            type="button"
            onClick={handleMicClick}
            className={`p-3 rounded-xl border transition-colors flex items-center justify-center shrink-0 ${
              isListening
                ? 'bg-red-600 text-white border-red-700 animate-bounce'
                : 'bg-amber-50 hover:bg-amber-100 text-amber-800 border-amber-200'
            }`}
            title={`Speak in ${languageOption.nativeName} or English`}
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5 text-amber-600" />}
          </button>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask in ${languageOption.nativeName} or English about schemes, loans...`}
            className="flex-1 px-4 py-3 bg-white border border-slate-200 focus:border-blue-500 rounded-xl text-slate-800 text-sm outline-none transition-colors shadow-sm"
          />

          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="p-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-xl font-bold shadow transition-colors shrink-0"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

