import React, { useState, useEffect, useRef } from 'react';
import { UserCheck, Shield, Sparkles, CheckCircle2, Mic, MicOff, Volume2, RotateCcw, Edit3, ArrowRight, Globe, AlertCircle, Play, Square } from 'lucide-react';
import { UserProfile } from '../types';
import { useLanguage, SUPPORTED_LANGUAGES, LanguageCode } from '../context/LanguageContext';
import { parseVoiceAnswer, ParsedAnswer } from '../utils/voiceAnswerParser';

interface ProfileFormProps {
  initialProfile?: UserProfile | null;
  onSubmit: (formData: Partial<UserProfile>) => Promise<void>;
  isSubmitting?: boolean;
}

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Delhi', 'Jammu and Kashmir', 'Ladakh'
];

const CATEGORIES = ['General', 'OBC', 'SC', 'ST', 'EWS', 'Minority'];
const GENDERS = ['Male', 'Female', 'Transgender', 'Prefer not to say'];
const EDUCATION_LEVELS = [
  'Primary School (Up to 8th)',
  'Secondary (Class 10th)',
  'Higher Secondary (Class 12th)',
  'Diploma / ITI',
  'Undergraduate (B.A / B.Sc / B.Com / B.Tech)',
  'Postgraduate (M.A / M.Sc / M.Tech / MBA)',
  'Doctorate / PhD',
  'Illiterate / Formal Education N/A'
];
const OCCUPATIONS = [
  'Farmer / Agricultural Worker',
  'Student',
  'Salaried / Private Employee',
  'Government Employee',
  'Self-Employed / Business Owner',
  'Artisan / Craftsperson / Vendor',
  'Unemployed / Jobseeker',
  'Homemaker / Domestic Worker',
  'Retired / Senior Citizen'
];

interface FieldConfig {
  key: string;
  label: { te: string; en: string };
  question: { te: string; en: string };
  type: 'text' | 'number' | 'select';
  options?: string[];
  placeholder?: string;
}

const PROFILE_FIELDS: FieldConfig[] = [
  {
    key: 'name',
    label: { te: 'పూర్తి పేరు', en: 'Full Name' },
    question: {
      te: 'నమస్కారం! NavaSetu కి స్వాగతం. మీ వివరాలు నమోదు చేయడానికి నేను మీకు సహాయం చేస్తాను. ముందుగా మీ పేరు చెప్పండి.',
      en: 'Welcome to NavaSetu! I will guide you step-by-step. First, please tell me your full name.'
    },
    type: 'text',
    placeholder: 'ఉదా: రమేష్ బాబు / Ramesh Babu'
  },
  {
    key: 'age',
    label: { te: 'వయస్సు (సంవత్సరాలు)', en: 'Age (Years)' },
    question: {
      te: 'మీ వయస్సు ఎంత?',
      en: 'What is your age in years?'
    },
    type: 'number',
    placeholder: 'ఉదా: 35'
  },
  {
    key: 'gender',
    label: { te: 'లింగం', en: 'Gender' },
    question: {
      te: 'మీరు పురుషులా, మహిళలా, లేదా ట్రాన్స్జెండరా?',
      en: 'What is your gender? Male, Female, or Transgender?'
    },
    type: 'select',
    options: GENDERS
  },
  {
    key: 'education',
    label: { te: 'విద్యార్హత', en: 'Education Level' },
    question: {
      te: 'మీ విద్యార్హత లేదా చదువు ఏమిటి? (ఉదాహరణకు: పదో తరగతి, ఇంటర్, లేదా డిగ్రీ)',
      en: 'What is your highest education level? (For example: 10th, 12th, or Degree)'
    },
    type: 'select',
    options: EDUCATION_LEVELS
  },
  {
    key: 'occupation',
    label: { te: 'వృత్తి / ఉద్యోగం', en: 'Occupation / Employment' },
    question: {
      te: 'మీరు ఏమి చేస్తుంటారు? మీ వృత్తి ఏమిటి? (ఉదాహరణకు: రైతు, విద్యార్థి, లేదా వ్యాపారం)',
      en: 'What is your occupation? (For example: Farmer, Student, or Business Owner)'
    },
    type: 'select',
    options: OCCUPATIONS
  },
  {
    key: 'annualIncome',
    label: { te: 'కుటుంబ వార్షిక ఆదాయం (₹)', en: 'Annual Family Income (₹)' },
    question: {
      te: 'మీ కుటుంబ వార్షిక ఆదాయం ఎంత? (ఉదాహరణకు: రెండు లక్షలు)',
      en: 'What is your total annual family income in Rupees?'
    },
    type: 'number',
    placeholder: 'ఉదా: 180000 లేదా రెండు లక్షలు'
  },
  {
    key: 'state',
    label: { te: 'రాష్ట్రం', en: 'State / UT' },
    question: {
      te: 'మీరు ఏ రాష్ట్రంలో ఉంటున్నారు?',
      en: 'Which State or Union Territory do you live in?'
    },
    type: 'select',
    options: INDIAN_STATES
  },
  {
    key: 'district',
    label: { te: 'జిల్లా', en: 'District' },
    question: {
      te: 'మీ జిల్లా పేరు ఏమిటి?',
      en: 'What is your District name?'
    },
    type: 'text',
    placeholder: 'ఉదా: విశాఖపట్నం / Visakhapatnam'
  },
  {
    key: 'category',
    label: { te: 'సామాజిక వర్గం', en: 'Social Category' },
    question: {
      te: 'మీ సామాజిక వర్గం ఏమిటి? (General, OBC, SC, ST, లేదా EWS)',
      en: 'What is your Social Category? (General, OBC, SC, ST, or EWS)'
    },
    type: 'select',
    options: CATEGORIES
  },
  {
    key: 'disability',
    label: { te: 'వైకల్యం వివరాలు', en: 'Disability Status' },
    question: {
      te: 'మీకు ఏదైనా శారీరక వైకల్యం ఉందా? ఉంటే చెప్పండి, లేదా లేదు అని చెప్పండి.',
      en: 'Do you have any physical disability? Please say Yes or No.'
    },
    type: 'select',
    options: ['None', 'Locomotor Disability', 'Visual Impairment', 'Hearing Impairment', 'Intellectual Disability', 'Multiple Disabilities']
  }
];

export const ProfileForm: React.FC<ProfileFormProps> = ({ initialProfile, onSubmit, isSubmitting = false }) => {
  const { language, setLanguage, languageOption, speakText, stopSpeaking, startListening, stopListening, isListening, isSpeaking } = useLanguage();

  const [formData, setFormData] = useState<Partial<UserProfile>>({
    name: '',
    age: '',
    gender: 'Male',
    education: 'Undergraduate (B.A / B.Sc / B.Com / B.Tech)',
    occupation: 'Student',
    annualIncome: '',
    state: 'Andhra Pradesh',
    district: '',
    category: 'General',
    disability: 'None'
  });

  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  
  // Voice Assistant Flow State
  const [isVoiceModeActive, setIsVoiceModeActive] = useState(false);
  const [currentFieldIndex, setCurrentFieldIndex] = useState<number>(0);
  const [activeListeningField, setActiveListeningField] = useState<string | null>(null);
  const [lastSpeechFeedback, setLastSpeechFeedback] = useState<string>('');
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [voiceSupported, setVoiceSupported] = useState(true);

  useEffect(() => {
    // Check speech recognition browser support
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceSupported(false);
    }
  }, []);

  useEffect(() => {
    if (initialProfile) {
      setFormData({
        name: initialProfile.name || '',
        age: initialProfile.age !== undefined ? String(initialProfile.age) : '',
        gender: initialProfile.gender || 'Male',
        education: initialProfile.education || 'Undergraduate (B.A / B.Sc / B.Com / B.Tech)',
        occupation: initialProfile.occupation || 'Student',
        annualIncome: initialProfile.annualIncome !== undefined ? String(initialProfile.annualIncome) : (initialProfile as any).annual_income !== undefined ? String((initialProfile as any).annual_income) : '',
        state: initialProfile.state || 'Andhra Pradesh',
        district: initialProfile.district || '',
        category: initialProfile.category || 'General',
        disability: initialProfile.disability || 'None'
      });
    }
  }, [initialProfile]);

  // Calculate Progress (Filled fields out of 10)
  const filledCount = PROFILE_FIELDS.filter(field => {
    const val = (formData as any)[field.key];
    return val !== undefined && val !== '' && val !== null;
  }).length;

  const progressPercentage = Math.round((filledCount / PROFILE_FIELDS.length) * 100);
  const isProfileComplete = filledCount === PROFILE_FIELDS.length;

  // Start Automated Voice Assistant Sequence
  const startVoiceAssistant = () => {
    if (!voiceSupported) {
      alert('Voice input is not supported in this browser. Please type your answer directly.');
      return;
    }
    setIsVoiceModeActive(true);
    setSpeechError(null);
    askCurrentQuestion(0);
  };

  const stopVoiceAssistant = () => {
    setIsVoiceModeActive(false);
    setActiveListeningField(null);
    stopSpeaking();
    stopListening();
  };

  // Ask question for specified field index
  const askCurrentQuestion = (index: number) => {
    if (index >= PROFILE_FIELDS.length) {
      // Completed all questions
      const finalMsg = language === 'te'
        ? 'మీ వివరాలన్నీ విజయవంతంగా నమోదు అయ్యాయి! ఇప్పుడు దయచేసి "Check Eligibility" బటన్‌ను క్లిక్ చేయండి.'
        : 'All your details have been recorded successfully! Please click "Check Eligibility" now.';
      
      setLastSpeechFeedback(finalMsg);
      speakText(finalMsg);
      setIsVoiceModeActive(false);
      return;
    }

    setCurrentFieldIndex(index);
    const field = PROFILE_FIELDS[index];
    const questionText = field.question[language === 'te' ? 'te' : 'en'] || field.question.en;

    setLastSpeechFeedback(questionText);

    // After speaking finishes, automatically trigger listening for field
    speakText(questionText, undefined, () => {
      triggerListeningForField(field.key, index);
    });
  };

  // Trigger mic listening for a specific field
  const triggerListeningForField = (fieldKey: string, fieldIdx?: number) => {
    setActiveListeningField(fieldKey);
    setSpeechError(null);

    startListening(
      (transcript) => {
        handleSpokenAnswer(fieldKey, transcript, fieldIdx);
      },
      undefined,
      (errType) => {
        setActiveListeningField(null);
        let errMsg = '';
        if (errType === 'not-allowed') {
          errMsg = language === 'te'
            ? 'మైక్రోఫోన్ అనుమతి (Microphone permission) బ్రౌజర్‌లో బ్లాక్ చేయబడింది. దయచేసి చిరునామా పట్టీ (Address bar) లో అలౌ (Allow) చేయండి.'
            : 'Microphone permission blocked in browser. Please allow microphone access in your browser address bar.';
        } else if (errType === 'no-speech') {
          errMsg = language === 'te'
            ? 'మీ మాట వినబడలేదు. దయచేసి మైక్ బటన్ నొక్కి మళ్లీ చెప్పండి.'
            : 'No voice detected. Please click the mic button and speak again.';
        } else {
          errMsg = language === 'te'
            ? 'వాయిస్ సేకరించడంలో చిన్న సమస్య. దయచేసి మళ్లీ ప్రయత్నించండి లేదా టైప్ చేయండి.'
            : 'Voice input error. Please try again or type manually.';
        }
        setSpeechError(errMsg);
        setLastSpeechFeedback(errMsg);
        speakText(errMsg);
      }
    );
  };

  // Handle and parse spoken input
  const handleSpokenAnswer = (fieldKey: string, transcript: string, fieldIdx?: number) => {
    setActiveListeningField(null);

    const parsed: ParsedAnswer = parseVoiceAnswer(fieldKey, transcript);

    if (parsed.isValid) {
      // Update state
      setFormData(prev => ({ ...prev, [fieldKey]: parsed.parsedValue }));
      
      const confirmMsg = parsed.confirmationMessage[language === 'te' ? 'te' : 'en'] || parsed.confirmationMessage.en;
      setLastSpeechFeedback(confirmMsg);

      // Speak confirmation, then move to next question if voice assistant active
      speakText(confirmMsg, undefined, () => {
        if (isVoiceModeActive && fieldIdx !== undefined) {
          askCurrentQuestion(fieldIdx + 1);
        }
      });
    } else {
      // Invalid input handling with polite retry
      const errorMsg = parsed.errorMessage
        ? (parsed.errorMessage[language === 'te' ? 'te' : 'en'] || parsed.errorMessage.en)
        : (language === 'te' ? 'క్షమించండి, మీ సమాధానం స్పష్టంగా అర్థం కాలేదు. దయచేసి మరోసారి చెప్పండి.' : 'Sorry, I could not understand. Please try speaking again.');

      setSpeechError(errorMsg);
      setLastSpeechFeedback(errorMsg);

      // Speak error message, then retry current field
      speakText(errorMsg, undefined, () => {
        if (isVoiceModeActive && fieldIdx !== undefined) {
          triggerListeningForField(fieldKey, fieldIdx);
        }
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    try {
      await onSubmit(formData);
      setMessage({
        type: 'success',
        text: language === 'te'
          ? 'ప్రొఫైల్ విజయవంతంగా సేవ్ చేయబడింది! అర్హత ఉన్న ప్రభుత్వ పథకాల వివరాలు సిద్ధంగా ఉన్నాయి.'
          : 'Profile updated! Eligibility rules processed & recommendations refreshed.'
      });
    } catch (err: any) {
      setMessage({
        type: 'error',
        text: err.message || 'Failed to update profile. Please try again.'
      });
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-8 shadow-sm space-y-6">
      
      {/* Fallback Warning if Voice Not Supported */}
      {!voiceSupported && (
        <div className="p-3 bg-amber-50 border border-amber-200 text-amber-800 rounded-xl text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
          <span>Voice input is not available in this browser. Please type your answer directly into the fields below.</span>
        </div>
      )}

      {/* Clean profile and voice controls */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6 shadow-sm relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center space-x-2">
              <Mic className="w-5 h-5 text-blue-600" />
              <span>Voice Profile Assistant</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl">
              {language === 'te'
                ? 'వాయిస్ ద్వారా మీ ప్రొఫైల్ వివరాలను సులభంగా నమోదు చేయండి.'
                : 'Speak your answers and complete your profile step by step.'}
            </p>
          </div>

          {/* Language Selector & Start Voice Assistant Button */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center bg-white border border-slate-200 rounded-xl px-3 py-1.5 space-x-2 text-xs shadow-sm">
              <Globe className="w-4 h-4 text-blue-600" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="bg-transparent text-slate-700 font-bold outline-none cursor-pointer text-xs"
              >
                <option value="te" className="text-slate-900">తెలుగు (Telugu)</option>
                <option value="en" className="text-slate-900">English</option>
              </select>
            </div>

            {!isVoiceModeActive ? (
              <button
                type="button"
                onClick={startVoiceAssistant}
                className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-sm transition-colors flex items-center space-x-2 text-sm"
              >
                <Mic className="w-5 h-5" />
                <span>{language === 'te' ? 'వాయిస్ ప్రారంభించు' : 'Start Voice Assistant'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={stopVoiceAssistant}
                className="px-5 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-sm transition-colors flex items-center space-x-2 text-sm"
              >
                <Square className="w-4 h-4 fill-white" />
                <span>{language === 'te' ? 'వాయిస్ నిలిపివేయి' : 'Stop Assistant'}</span>
              </button>
            )}
          </div>
        </div>

        {/* PROGRESS INDICATOR */}
        <div className="mt-6 pt-4 border-t border-slate-200">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-bold text-slate-700">
              Profile Completion: <span className="text-blue-700 font-black text-sm">{filledCount} / {PROFILE_FIELDS.length}</span> ({progressPercentage}%)
            </span>
            {isProfileComplete && (
              <span className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-2.5 py-0.5 rounded-full text-[11px] font-bold flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Profile Complete</span>
              </span>
            )}
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-blue-600 h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>

          {/* Step Chips Checklist */}
          <div className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
            {PROFILE_FIELDS.map((f, idx) => {
              const val = (formData as any)[f.key];
              const isFilled = val !== undefined && val !== '' && val !== null;
              const isCurrent = isVoiceModeActive && currentFieldIndex === idx;

              return (
                <div
                  key={f.key}
                  onClick={() => {
                    if (isVoiceModeActive) {
                      askCurrentQuestion(idx);
                    }
                  }}
                  className={`px-2.5 py-1 rounded-lg border font-semibold flex items-center space-x-1 cursor-pointer transition-colors ${
                    isFilled
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                      : isCurrent
                      ? 'bg-blue-600 text-white font-bold border-blue-600 animate-pulse'
                      : 'bg-white border-slate-200 text-slate-600'
                  }`}
                >
                  <span>{f.label[language === 'te' ? 'te' : 'en']}</span>
                  {isFilled && <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ACTIVE VOICE ASSISTANT INTERACTIVE CONVERSATION CARD */}
      {isVoiceModeActive && (
        <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100/60 border-2 border-amber-300 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black shadow-sm">
                <Mic className="w-6 h-6 animate-bounce" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-amber-950 flex items-center space-x-2">
                  <span>Assistant Speaking Question ({currentFieldIndex + 1} / 10)</span>
                  {isSpeaking && <span className="text-[10px] bg-amber-200 text-amber-900 px-2 py-0.5 rounded-full font-bold animate-pulse">🔊 Speaking...</span>}
                  {activeListeningField && <span className="text-[10px] bg-red-600 text-white px-2 py-0.5 rounded-full font-bold animate-pulse">🎤 Listening to you...</span>}
                </h3>
                <p className="text-xs text-amber-800 font-medium">
                  {PROFILE_FIELDS[currentFieldIndex]?.label[language === 'te' ? 'te' : 'en']}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={stopVoiceAssistant}
              className="text-xs font-bold text-amber-900 hover:text-amber-950 underline"
            >
              Exit Voice Guide
            </button>
          </div>

          <div className="p-4 bg-white/90 border border-amber-200 rounded-xl text-slate-900 font-semibold text-sm leading-relaxed shadow-inner">
            <p className="text-amber-950 font-bold text-base">"{lastSpeechFeedback}"</p>
          </div>

          {speechError && (
            <div className="p-3 bg-red-100 border border-red-300 text-red-900 rounded-xl text-xs font-bold flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
              <span>{speechError}</span>
            </div>
          )}

          {/* Quick Action Controls */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => askCurrentQuestion(currentFieldIndex)}
              className="px-3.5 py-2 bg-amber-200 hover:bg-amber-300 text-amber-950 font-bold rounded-lg text-xs flex items-center space-x-1.5 transition-colors border border-amber-300"
            >
              <Volume2 className="w-4 h-4 text-amber-900" />
              <span>🔊 {language === 'te' ? 'ప్రశ్న మళ్లీ విను' : 'Repeat Question'}</span>
            </button>

            <button
              type="button"
              onClick={() => triggerListeningForField(PROFILE_FIELDS[currentFieldIndex].key, currentFieldIndex)}
              className={`px-3.5 py-2 font-bold rounded-lg text-xs flex items-center space-x-1.5 transition-colors border ${
                activeListeningField === PROFILE_FIELDS[currentFieldIndex].key
                  ? 'bg-red-600 text-white border-red-700 animate-bounce'
                  : 'bg-amber-500 hover:bg-amber-600 text-slate-950 border-amber-600'
              }`}
            >
              <Mic className="w-4 h-4" />
              <span>🎤 {language === 'te' ? 'మళ్లీ చెప్పు' : 'Speak Again'}</span>
            </button>

            {currentFieldIndex > 0 && (
              <button
                type="button"
                onClick={() => askCurrentQuestion(currentFieldIndex - 1)}
                className="px-3 py-2 bg-white hover:bg-slate-50 text-slate-700 font-bold rounded-lg text-xs flex items-center space-x-1 border border-slate-300"
              >
                <RotateCcw className="w-3.5 h-3.5 text-slate-600" />
                <span>{language === 'te' ? 'మునుపటిది' : 'Previous Field'}</span>
              </button>
            )}

            {currentFieldIndex < PROFILE_FIELDS.length - 1 && (
              <button
                type="button"
                onClick={() => askCurrentQuestion(currentFieldIndex + 1)}
                className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs flex items-center space-x-1 transition-colors ml-auto shadow-sm"
              >
                <span>{language === 'te' ? 'తరువాతి ప్రశ్న' : 'Next Question'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* FORM NOTIFICATION MESSAGE */}
      {message && (
        <div className={`p-4 rounded-xl text-sm font-medium flex items-center space-x-2 ${
          message.type === 'success'
            ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
            : 'bg-red-50 border border-red-200 text-red-800'
        }`}>
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{message.text}</span>
        </div>
      )}

      {/* MAIN FORM GRID WITH INDIVIDUAL MIC BUTTONS */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROFILE_FIELDS.map((fieldConfig, idx) => {
            const fieldKey = fieldConfig.key;
            const fieldValue = (formData as any)[fieldKey] || '';
            const isListeningThis = activeListeningField === fieldKey;
            const isHighlightStep = isVoiceModeActive && currentFieldIndex === idx;

            return (
              <div
                key={fieldKey}
                className={`p-3.5 rounded-xl transition-all border ${
                  isHighlightStep
                    ? 'bg-amber-50/80 border-amber-400 ring-2 ring-amber-300'
                    : 'bg-slate-50/50 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center space-x-1">
                    <span>{fieldConfig.label[language === 'te' ? 'te' : 'en']} *</span>
                  </label>

                  {/* Micro-Voice Button for this specific field */}
                  <button
                    type="button"
                    onClick={() => {
                      if (isSpeaking) stopSpeaking();
                      if (isListeningThis) {
                        stopListening();
                        setActiveListeningField(null);
                      } else {
                        triggerListeningForField(fieldKey, idx);
                      }
                    }}
                    className={`p-1.5 rounded-lg border text-xs font-bold transition-all flex items-center space-x-1 ${
                      isListeningThis
                        ? 'bg-red-600 text-white border-red-700 animate-bounce'
                        : 'bg-white hover:bg-amber-50 text-amber-800 border-amber-200 shadow-sm'
                    }`}
                    title={`Speak answer for ${fieldConfig.label.en}`}
                  >
                    <Mic className="w-3.5 h-3.5 text-amber-600" />
                    <span className="text-[10px] hidden sm:inline">
                      {isListeningThis ? 'Listening...' : 'Speak 🎤'}
                    </span>
                  </button>
                </div>

                {/* Field Inputs */}
                {fieldConfig.type === 'select' ? (
                  <select
                    name={fieldKey}
                    value={fieldValue}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-lg text-slate-800 text-sm outline-none transition-colors shadow-sm font-medium"
                  >
                    {fieldConfig.options?.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={fieldConfig.type}
                    name={fieldKey}
                    required
                    min={fieldConfig.type === 'number' ? 0 : undefined}
                    placeholder={fieldConfig.placeholder}
                    value={fieldValue}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-lg text-slate-800 text-sm outline-none transition-colors shadow-sm font-medium"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* SUBMIT / CHECK ELIGIBILITY BUTTONS */}
        <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-500">
            {isProfileComplete ? (
              <span className="text-emerald-700 font-bold flex items-center space-x-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>All 10 profile fields completed! Ready for instant AI scheme matching.</span>
              </span>
            ) : (
              <span>Fill all fields or use 🎤 Voice Assistant to get accurate eligibility results.</span>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full sm:w-auto px-8 py-3.5 text-white font-black rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 text-sm uppercase tracking-wider ${
              isProfileComplete
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 ring-2 ring-emerald-300'
                : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            <Sparkles className="w-5 h-5 text-amber-300" />
            <span>
              {isSubmitting
                ? 'Processing Eligibility Rules...'
                : isProfileComplete
                ? '✓ Check Eligibility →'
                : 'Save Profile & Check Eligibility'}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
};
