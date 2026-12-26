import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowRight, Globe, Landmark, Lock, Mail, Mic, Shield, Sparkles, User, Volume2, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage, LanguageCode } from '../context/LanguageContext';
import { parseVoiceAnswer } from '../utils/voiceAnswerParser';

export const Register: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();
  const { language, setLanguage, speakText, startListening, isListening } = useLanguage();

  const [activeListeningField, setActiveListeningField] = useState<string | null>(null);
  const [voiceAssistantActive, setVoiceAssistantActive] = useState(false);
  const [voiceFeedback, setVoiceFeedback] = useState<string>('');

  const handleStartVoiceGuide = () => {
    setVoiceAssistantActive(true);
    const greeting = language === 'te'
      ? 'నమస్కారం! NavaSetu రిజిస్ట్రేషన్‌కు స్వాగతం. మీ పేరు మరియు ఈమెయిల్ వివరాలు నమోదు చేయడానికి నేను మీకు సహాయం చేస్తాను. ముందుగా మీ పేరు చెప్పండి.'
      : 'Welcome to NavaSetu Registration! I will guide you to register your citizen account. First, please speak your full name.';

    setVoiceFeedback(greeting);
    speakText(greeting, undefined, () => {
      handleListenForField('name');
    });
  };

  const handleListenForField = (fieldKey: string) => {
    setActiveListeningField(fieldKey);
    startListening(
      (transcript) => {
        setActiveListeningField(null);

        if (fieldKey === 'name') {
          const parsed = parseVoiceAnswer('name', transcript);
          const nameVal = String(parsed.parsedValue || transcript).trim();

          setName(nameVal);

          const confirmMsg = language === 'te'
            ? `సరే, మీ పేరు ${nameVal} అని నమోదు చేశాను. ఇప్పుడు మీ ఈమెయిల్ ఐడీ చెప్పండి.`
            : `Okay, saved your name as ${nameVal}. Now please speak your email address.`;

          setVoiceFeedback(confirmMsg);

          speakText(confirmMsg, undefined, () => {
            if (voiceAssistantActive) {
              handleListenForField('email');
            }
          });
        } else if (fieldKey === 'email') {
          let cleanEmail = transcript.toLowerCase()
            .replace(/\s+at\s+/g, '@')
            .replace(/\s+dot\s+/g, '.')
            .replace(/\s+/g, '');

          if (!cleanEmail.includes('@')) {
            cleanEmail = `${cleanEmail}@gmail.com`;
          }

          setEmail(cleanEmail);

          const confirmEmailMsg = language === 'te'
            ? `సరే, ఈమెయిల్ ${cleanEmail} గా నమోదు చేశాను. ఇప్పుడు మీ పాస్‌వర్డ్ టైప్ చేయండి.`
            : `Okay, recorded email as ${cleanEmail}. Now please enter your password below.`;

          setVoiceFeedback(confirmEmailMsg);
          speakText(confirmEmailMsg);
        }
      },
      undefined,
      (errType) => {
        setActiveListeningField(null);
        let errMsg = '';
        if (errType === 'not-allowed') {
          errMsg = language === 'te'
            ? 'మైక్రోఫోన్ పర్మిషన్ నిరాకరించబడింది. దయచేసి బ్రౌజర్ అడ్రస్ బార్‌లో మైక్రోఫోన్ అనుమతించండి.'
            : 'Microphone permission denied. Please allow microphone access in your browser address bar.';
        } else if (errType === 'no-speech') {
          errMsg = language === 'te'
            ? 'మీ మాట వినబడలేదు. దయచేసి "Speak Name 🎤" బటన్ నొక్కి మీ పేరు గట్టిగా చెప్పండి.'
            : 'No voice detected. Please click "Speak Name 🎤" and speak clearly into your microphone.';
        } else {
          errMsg = language === 'te'
            ? 'వాయిస్ సేకరించడంలో చిన్న ఇబ్బంది. దయచేసి మళ్లీ మైక్ బటన్ నొక్కండి లేదా పేరు డైరెక్ట్‌గా టైప్ చేయండి.'
            : 'Voice capture issue. Please click the mic button again or type your name directly.';
        }
        setVoiceFeedback(errMsg);
        speakText(errMsg);
      }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedName || !normalizedEmail) {
      const msg = language === 'te' ? 'దయచేసి పేరు మరియు ఈమెయిల్ నమోదు చేయండి' : 'Please enter your name and email';
      setError(msg);
      speakText(msg);
      return;
    }

    setName(normalizedName);
    setEmail(normalizedEmail);

    if (password !== confirmPassword) {
      const msg = language === 'te' ? 'పాస్‌వర్డ్‌లు సరిపోలేదు' : 'Passwords do not match';
      setError(msg);
      speakText(msg);
      return;
    }

    if (password.length < 6) {
      const msg = language === 'te' ? 'పాస్‌వర్డ్ కనీసం 6 అక్షరాలు ఉండాలి' : 'Password must be at least 6 characters long';
      setError(msg);
      speakText(msg);
      return;
    }

    setIsSubmitting(true);
    try {
      await register(normalizedName, normalizedEmail, password);

      const successMsg = language === 'te'
        ? 'ఖాతా విజయవంతంగా సృష్టించబడింది! ఇప్పుడు మీ ప్రొఫైల్ వివరాలను పూర్తి చేయండి.'
        : 'Account created successfully! Now let us complete your profile.';
      speakText(successMsg);
      navigate('/complete-profile');
    } catch (err: any) {
      const failMsg = err.message || (language === 'te' ? 'రిజిస్ట్రేషన్ విఫలమైంది. దయచేసి మళ్లీ ప్రయత్నించండి.' : 'Registration failed. Please try again.');
      setError(failMsg);
      speakText(failMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex min-h-screen items-center justify-center overflow-y-auto bg-slate-950/70 px-4 py-8 backdrop-blur-sm sm:px-6 lg:px-8" role="dialog" aria-modal="true" aria-labelledby="register-title">
      <div className="relative grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-sky-100 bg-white shadow-[0_30px_70px_-32px_rgba(8,32,72,0.5)] lg:grid-cols-[1.05fr_1fr]">
        <Link to="/" aria-label="Close registration" className="absolute right-4 top-4 z-20 rounded-full bg-white/90 p-2 text-slate-600 shadow-sm transition hover:bg-white hover:text-slate-900">
          <X className="h-5 w-5" />
        </Link>
        <div className="relative overflow-hidden bg-[#081d3a] p-8 text-white sm:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(94,175,255,0.38),transparent_26%),radial-gradient(circle_at_left,rgba(246,183,60,0.2),transparent_24%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(7,29,58,0.98)_0%,rgba(16,72,144,0.9)_55%,rgba(19,82,163,0.8)_100%)]" />

          <div className="relative z-10 flex h-full flex-col justify-between gap-8">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-white ring-1 ring-white/10">
                <img
                  src="https://www.bing.com/th/id/OIP.v3wHRdXdi1Rc9obYeGYfWAHaMk?w=193&h=325&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgAns&rm=2"
                  alt="NavaSetu logo"
                  className="h-10 w-10 object-contain"
                />
              </div>
              <div>
                <div className="text-2xl font-black tracking-tight">Nava<span className="text-sky-300">Setu</span></div>
                <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-sky-200">Bridge to benefits</div>
              </div>
            </div>

            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-sky-100">
                <Sparkles className="h-4 w-4 text-amber-300" />
                Students + Farmers + AI
              </div>

              <h1 className="max-w-sm text-3xl font-black leading-tight text-white sm:text-4xl">
                One citizen journey for schemes, scholarships, and welfare support.
              </h1>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-200">
                    <User className="h-5 w-5" />
                  </div>
                  <div className="text-lg font-black">Students</div>
                  <p className="mt-1 text-sm text-sky-100/80">Education, scholarships, and skills</p>
                </div>

                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-200">
                    <Shield className="h-5 w-5" />
                  </div>
                  <div className="text-lg font-black">Farmers</div>
                  <p className="mt-1 text-sm text-sky-100/80">Agriculture subsidies and welfare</p>
                </div>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-sky-200">Profile setup</span>
                <span className="text-sm font-bold text-sky-200">Step 1/10</span>
              </div>
              <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-1/5 rounded-full bg-gradient-to-r from-sky-300 via-blue-400 to-amber-300" />
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 lg:p-10">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-700">Citizen registration</p>
              <h2 id="register-title" className="mt-2 text-3xl font-black tracking-tight text-slate-900">Create your NavaSetu account</h2>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1.5 text-[11px] font-bold text-blue-700">
              <Globe className="h-3.5 w-3.5" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="bg-transparent font-bold text-blue-700 outline-none"
              >
                <option value="en">English</option>
                <option value="te">తెలుగు</option>
              </select>
            </div>
          </div>

          <div className="mb-6 rounded-[1.5rem] border border-amber-200 bg-amber-50 p-3 text-left">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-amber-700">
                <Sparkles className="h-4 w-4" />
                NavaSetu Voice Guide
              </div>
              <button
                type="button"
                onClick={handleStartVoiceGuide}
                className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-3 py-1.5 text-[11px] font-bold text-slate-900 hover:bg-amber-300"
              >
                <Mic className={`h-3.5 w-3.5 ${isListening ? 'animate-pulse' : ''}`} />
                {language === 'te' ? 'వాయిస్ సహాయం' : 'Voice help'}
              </button>
            </div>

            {voiceFeedback && (
              <div className="mt-3 flex items-start gap-2 rounded-2xl border border-amber-200 bg-white/70 p-3 text-xs font-medium text-amber-900">
                <Volume2 className="mt-0.5 h-4 w-4 text-amber-600" />
                <span>{voiceFeedback}</span>
              </div>
            )}
          </div>

          {error && (
            <div className="mb-5 flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
              <AlertCircle className="h-4 w-4" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <div className="mb-2 flex items-center justify-between gap-3">
                <label className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-600">Full Name</label>
                <button type="button" onClick={() => handleListenForField('name')} className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold ${activeListeningField === 'name' ? 'border-red-500 bg-red-500 text-white' : 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100'}`}>
                  <Mic className="h-3.5 w-3.5" />
                  {activeListeningField === 'name' ? 'Listening...' : 'Speak name'}
                </button>
              </div>
              <div className="relative">
                <User className="absolute left-4 top-3.5 h-4 w-4 text-slate-400" />
                <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Ramesh Babu" className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none ring-0 transition focus:border-blue-500 focus:bg-white" />
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between gap-3">
                <label className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-600">Email / Mobile</label>
                <button type="button" onClick={() => handleListenForField('email')} className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold ${activeListeningField === 'email' ? 'border-red-500 bg-red-500 text-white' : 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100'}`}>
                  <Mic className="h-3.5 w-3.5" />
                  {activeListeningField === 'email' ? 'Listening...' : 'Speak email'}
                </button>
              </div>
              <div className="relative">
                <Mail className="absolute left-4 top-3.5 h-4 w-4 text-slate-400" />
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ramesh@example.com" className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-600">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-3.5 h-4 w-4 text-slate-400" />
                  <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white" />
                </div>
              </div>
              <div>
                <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-600">Confirm</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-3.5 h-4 w-4 text-slate-400" />
                  <input type="password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="••••••••" className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white" />
                </div>
              </div>
            </div>

            <button type="submit" disabled={isSubmitting} className="w-full rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3.5 text-sm font-black uppercase tracking-[0.15em] text-white shadow-[0_18px_24px_-14px_rgba(37,99,235,0.9)] hover:from-blue-700 hover:to-indigo-700 disabled:opacity-70">
              <span className="inline-flex items-center gap-2">
                {isSubmitting ? 'Creating account...' : 'Register & continue'}
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-slate-600">
            Already registered?{' '}
            <Link to="/login" className="font-bold text-blue-700 hover:underline">Sign in here</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

