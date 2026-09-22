import React, { useState } from 'react';
import { ShieldAlert, AlertTriangle, Volume2, Search, CheckCircle2, XCircle, ShieldCheck, PhoneCall, Lock, Sparkles, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Sidebar } from '../components/Sidebar';
import { playFraudAlarmSound } from '../utils/alarmSound';

interface FraudCheckResult {
  query: string;
  isFraud: boolean;
  riskScore: number; // 0 - 100
  title: string;
  reason: string;
  redFlags: string[];
  advice: string;
}

const PRESET_TEST_CASES = [
  {
    query: "PM Kisan Direct ₹50,000 Cash Transfer - Click link & Pay ₹299 Processing Fee",
    isFraud: true,
    riskScore: 98,
    title: "High Risk Fake PM Kisan Cash Offer",
    reason: "Government schemes NEVER charge processing fees or ask for payments upfront via private links.",
    redFlags: [
      "Asks for ₹299 upfront processing fee (Govt schemes are 100% free)",
      "Promises unrealistically high cash (₹50,000) not matching official PM-KISAN ₹6000/yr guidelines",
      "Uses suspicious third-party shortened payment link"
    ],
    advice: "DO NOT CLICK APPLY NOW! Do not enter your UPI PIN, credit card, or bank details."
  },
  {
    query: "Free Laptop Scheme 2026 for Students - Share Aadhaar Photo & OTP on WhatsApp Link",
    isFraud: true,
    riskScore: 95,
    title: "Fraudulent Free Laptop WhatsApp Scam",
    reason: "Official laptop schemes are notified on official state/central .gov.in portals, never via WhatsApp forwards asking for OTP.",
    redFlags: [
      "Requests Aadhaar photo and OTP over WhatsApp link",
      "No official .gov.in domain URL",
      "Urgent countdown pressure ('Offer expires in 10 minutes')"
    ],
    advice: "DO NOT CLICK APPLY NOW! Sharing OTP can result in instant bank account drain."
  },
  {
    query: "Pradhan Mantri Awas Yojana Gramin (PMAY-G) - Official Govt Housing Scheme",
    isFraud: false,
    riskScore: 5,
    title: "Verified Official Government Scheme",
    reason: "PMAY-G is a legitimate housing subsidy scheme managed directly by the Ministry of Rural Development via pmayg.nic.in.",
    redFlags: [],
    advice: "Safe to explore and apply directly through NavaSetu or official pmayg.nic.in portal."
  }
];

const OFFICIAL_SCHEME_KEYWORDS = [
  'pm kisan',
  'pm-kisan',
  'pradhan mantri kisan samman nidhi',
  'pradhan mantri awas yojana gramin',
  'pmay-g',
  'pmayg',
  'mudra',
  'stand up india',
  'pm jan dhan',
  'ayushman bharat',
  'pm surya ghar muft bijli yojana',
  'pradhan mantri rozgar yojana',
  'scholarship',
  'scheme'
];

export const FraudDetection: React.FC = () => {
  const { language, speakText, stopSpeaking, isSpeaking } = useLanguage();
  const [inputText, setInputText] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<FraudCheckResult | null>(null);

  const triggerFraudAlert = (res: FraudCheckResult) => {
    setResult(res);

    if (res.isFraud) {
      // 1. Play loud siren alarm sound
      playFraudAlarmSound(3.5);

      // 2. Speak voice guidance warning
      const voiceMsg = language === 'te'
        ? `అలర్ట్! ఇది నకిలీ మోసపూరిత పథకం! ఎట్టి పరిస్థితుల్లోనూ Apply Now క్లిక్ చేయకండి! మీ వ్యక్తిగత వివరాలు నమోదు చేయకండి!`
        : `ALERT! This is a FRAUDULENT fake scheme! DO NOT click Apply Now or enter your personal or bank details!`;

      setTimeout(() => {
        speakText(voiceMsg);
      }, 500);
    } else {
      const safeMsg = language === 'te'
        ? `ఇది అధికారిక ప్రభుత్వ పథకం. సురక్షితంగా దరఖాస్తు చేసుకోవచ్చు.`
        : `This appears to be a legitimate official government scheme.`;
      speakText(safeMsg);
    }
  };

  const handleAnalyze = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;

    setAnalyzing(true);

    setTimeout(() => {
      const lower = inputText.toLowerCase();

      // Safe/official checks first: only known official scheme names or government domains are treated as genuine.
      const hasOfficialGovDomain = lower.includes('.gov.in') || lower.includes('.nic.in') || lower.includes('gov.in') || lower.includes('nic.in');
      const hasOfficialSchemeKeyword = OFFICIAL_SCHEME_KEYWORDS.some((keyword) => lower.includes(keyword));
      const isOfficialScheme = hasOfficialSchemeKeyword || hasOfficialGovDomain;

      // Rule engine for suspicious indicators
      const hasFee = lower.includes('fee') || lower.includes('pay') || lower.includes('charge') || lower.includes('₹') || lower.includes('rs') || lower.includes('299') || lower.includes('499');
      const hasOtp = lower.includes('otp') || lower.includes('aadhaar photo') || lower.includes('cvv') || lower.includes('pin') || lower.includes('bank details');
      const hasWhatsapp = lower.includes('whatsapp') || lower.includes('telegram') || lower.includes('bit.ly') || lower.includes('free-site');
      const hasUnrealisticCash = lower.includes('50000') || lower.includes('100000') || lower.includes('free laptop') || lower.includes('instant loan');
      const isSuspicious = hasFee || hasOtp || hasWhatsapp || hasUnrealisticCash;

      let customResult: FraudCheckResult;

      if (isOfficialScheme && !isSuspicious) {
        customResult = {
          query: inputText,
          isFraud: false,
          riskScore: 8,
          title: 'Verified Safe / Official Scheme Indicator',
          reason: 'This matches a known official government scheme or official .gov.in/.nic.in domain and shows no immediate fraud indicators.',
          redFlags: [],
          advice: 'Ensure you only submit details on official .gov.in or .nic.in websites.'
        };
      } else if (isSuspicious) {
        customResult = {
          query: inputText,
          isFraud: true,
          riskScore: 92,
          title: 'High Risk Fake Scheme Detected!',
          reason: 'This message/link shows critical indicators of scheme fraud (upfront fees, OTP request, or non-gov link).',
          redFlags: [
            hasFee ? 'Demands upfront processing fees or payment' : 'Suspicious request format',
            hasOtp ? 'Requests OTP, bank PIN, or sensitive document photos' : 'Unverified communication channel',
            hasWhatsapp ? 'Spread via informal messaging apps instead of official portal' : 'Non-official website domain'
          ],
          advice: 'DO NOT CLICK APPLY NOW! Report to National Cyber Crime Portal (1930).'
        };
      } else {
        customResult = {
          query: inputText,
          isFraud: true,
          riskScore: 74,
          title: 'Unverified / Not Safe Scheme',
          reason: 'This does not match a verified official government scheme name or official .gov.in/.nic.in domain. Treat it as unsafe unless confirmed on an official portal.',
          redFlags: [
            'No verified official government scheme name detected',
            'No official .gov.in or .nic.in link detected',
            'Unknown source or message may be a scam attempt'
          ],
          advice: 'Use official sources only or verify through the Government portal before sharing any personal details.'
        };
      }

      setAnalyzing(false);
      triggerFraudAlert(customResult);
    }, 800);
  };

  const testPreset = (preset: typeof PRESET_TEST_CASES[0]) => {
    setInputText(preset.query);
    triggerFraudAlert({
      query: preset.query,
      isFraud: preset.isFraud,
      riskScore: preset.riskScore,
      title: preset.title,
      reason: preset.reason,
      redFlags: preset.redFlags,
      advice: preset.advice
    });
  };

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-4rem)] bg-slate-50">
      <Sidebar />

      <main className="flex-1 p-4 sm:p-8 space-y-8 max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-red-900 via-slate-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-10 shadow-lg border border-red-800/40 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full filter blur-3xl pointer-events-none"></div>

          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-red-500/20 border border-red-500/40 text-red-200 text-xs font-bold">
              <ShieldAlert className="w-4 h-4 text-red-400 animate-bounce" />
              <span>{language === 'te' ? 'ఫ్రాడ్ & స్కామ్ ప్రొటెక్షన్ సిస్టమ్' : 'AI Scheme Fraud Detection'}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              {language === 'te'
                ? 'నకిలీ ప్రభుత్వ పథకాల ఫ్రాడ్ డిటెక్టర్ 🚨'
                : 'Scheme Fraud Detection & Scam Alert'}
            </h1>

            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              {language === 'te'
                ? 'సందేహాస్పదమైన ప్రభుత్వ పథకం పేరు, వాట్సాప్ మెసేజ్, లేదా లింక్ ఇక్కడ ఎంటర్ చేసి నకిలీదా కాదా అని తక్షణమే సరిచూసుకోండి.'
                : 'Check suspicious scheme names, SMS messages, WhatsApp forwards, or website links to prevent fraud and scams.'}
            </p>
          </div>
        </div>

        {/* Input & Tester Box */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
            <Search className="w-5 h-5 text-blue-600" />
            <span>{language === 'te' ? 'పథకం లేదా సందేశాన్ని సరిచూడండి' : 'Check Scheme / Link / Message Legitimacy'}</span>
          </h2>

          <form onSubmit={handleAnalyze} className="space-y-4">
            <div>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                rows={3}
                placeholder={
                  language === 'te'
                    ? 'ఉదాహరణ: "Free Laptop 2026 - Pay ₹299 fee" లేదా సందేహాస్పద మెసేజ్ ప్లాన్ పేస్ట్ చేయండి...'
                    : 'Paste suspicious SMS message, scheme name, or link here...'
                }
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500 text-sm font-medium text-slate-800"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                disabled={analyzing || !inputText.trim()}
                className="px-6 py-3 bg-red-600 hover:bg-red-700 disabled:bg-slate-300 text-white text-sm font-bold rounded-xl shadow transition-colors flex items-center space-x-2"
              >
                {analyzing ? (
                  <span>{language === 'te' ? 'విశ్లేషిస్తోంది...' : 'Analyzing Fraud Risk...'}</span>
                ) : (
                  <>
                    <ShieldAlert className="w-4 h-4" />
                    <span>{language === 'te' ? 'ఫ్రాడ్ సరిచూడండి (Check Fraud)' : 'Check Scheme Fraud Risk'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => playFraudAlarmSound(3)}
                className="px-4 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-300 rounded-xl text-xs font-bold flex items-center space-x-2"
              >
                <Volume2 className="w-4 h-4 text-amber-600 animate-pulse" />
                <span>{language === 'te' ? 'అలారం సౌండ్ టెస్ట్ చేయండి (Test Alarm Siren)' : 'Test Fraud Alarm Siren'}</span>
              </button>
            </div>
          </form>

          {/* Quick Preset Test Buttons */}
          <div className="pt-4 border-t border-slate-100 space-y-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              {language === 'te' ? 'తక్షణమే ఉదాహరణలను పరీక్షించండి (Quick Test Examples):' : 'Click Quick Test Examples:'}
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {PRESET_TEST_CASES.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => testPreset(preset)}
                  className={`p-3.5 rounded-xl border text-left text-xs transition-all space-y-1.5 ${
                    preset.isFraud
                      ? 'bg-red-50 hover:bg-red-100/80 border-red-200 text-red-950'
                      : 'bg-emerald-50 hover:bg-emerald-100/80 border-emerald-200 text-emerald-950'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold flex items-center space-x-1">
                      {preset.isFraud ? (
                        <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                      ) : (
                        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                      <span className="truncate">{preset.title}</span>
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 line-clamp-2">{preset.query}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Fraud Check Result Display Card */}
        {result && (
          <div
            className={`rounded-3xl p-6 sm:p-8 border shadow-lg space-y-6 transition-all animate-fadeIn ${
              result.isFraud
                ? 'bg-red-950 text-white border-red-600 ring-4 ring-red-500/30'
                : 'bg-emerald-950 text-white border-emerald-600'
            }`}
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div className="flex items-center space-x-4">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
                    result.isFraud ? 'bg-red-600/30 border border-red-500 text-red-400 animate-pulse' : 'bg-emerald-600/30 border border-emerald-500 text-emerald-400'
                  }`}
                >
                  {result.isFraud ? <XCircle className="w-8 h-8" /> : <CheckCircle2 className="w-8 h-8" />}
                </div>

                <div>
                  <span className={`text-xs font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full ${
                    result.isFraud ? 'bg-red-500 text-white' : 'bg-emerald-500 text-white'
                  }`}>
                    {result.isFraud ? '🚨 SCAM ALERT - HIGH RISK' : '✅ VERIFIED OFFICIAL SCHEME'}
                  </span>
                  <h3 className="text-xl font-bold text-white mt-1">{result.title}</h3>
                </div>
              </div>

              {/* Huge Explicit Apply Warning Button for Fraud */}
              {result.isFraud && (
                <div className="bg-red-600 text-white px-5 py-3 rounded-2xl font-black text-sm tracking-wide shadow-md border-2 border-white/40 flex items-center space-x-2 animate-bounce">
                  <AlertTriangle className="w-5 h-5 text-yellow-300" />
                  <span>DO NOT CLICK APPLY NOW! (Apply Now క్లిక్ చేయకండి!)</span>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                  {language === 'te' ? 'విశ్లేషణ కారణం:' : 'Analysis Verdict:'}
                </h4>
                <p className="text-sm text-slate-100 font-medium leading-relaxed">{result.reason}</p>
              </div>

              {result.redFlags.length > 0 && (
                <div className="p-4 bg-black/40 rounded-xl border border-red-800/60 space-y-2">
                  <h5 className="text-xs font-bold text-red-300 uppercase tracking-wider flex items-center space-x-1.5">
                    <AlertTriangle className="w-4 h-4 text-red-400" />
                    <span>{language === 'te' ? 'నకిలీ గురుతులు (Fraud Red Flags):' : 'Identified Fraud Red Flags:'}</span>
                  </h5>
                  <ul className="list-disc list-inside space-y-1 text-xs text-red-200 font-medium">
                    {result.redFlags.map((flag, i) => (
                      <li key={i}>{flag}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="p-4 bg-white/10 rounded-xl border border-white/20 space-y-1">
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wider block">
                  {language === 'te' ? 'నావిగేషన్ & సేఫ్టీ రక్షణ సూచన:' : 'Citizen Protection Safety Advice:'}
                </span>
                <p className="text-xs text-white font-semibold">{result.advice}</p>
              </div>
            </div>
          </div>
        )}

        {/* Essential Cybercrime Helpline Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center shrink-0">
              <PhoneCall className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">
                {language === 'te' ? 'జాతీయ సైబర్ నేరాల హెల్ప్‌లైన్ నంబర్' : 'National Cyber Crime Helpline'}
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                {language === 'te'
                  ? 'ఏదైనా ఫ్రాడ్ జరిగినా లేదా సందేహం ఉన్నా వెంటనే 1930 టోల్ ఫ్రీ నంబర్‌కి కాల్ చేయండి.'
                  : 'Report cyber fraud or suspicious scheme portals immediately on 1930.'}
              </p>
            </div>
          </div>

          <a
            href="tel:1930"
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-black text-sm rounded-xl shadow transition-colors shrink-0 flex items-center space-x-2"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Call 1930 Helpline</span>
          </a>
        </div>
      </main>
    </div>
  );
};
