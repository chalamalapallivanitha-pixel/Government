import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Shield, Lock, Mail, ArrowRight, Sparkles, Mic, Volume2, Globe, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage, SUPPORTED_LANGUAGES, LanguageCode } from '../context/LanguageContext';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { language, setLanguage, speakText, startListening, isListening } = useLanguage();

  const [activeListeningField, setActiveListeningField] = useState<string | null>(null);
  const [voiceFeedback, setVoiceFeedback] = useState<string>('');

  const from = (location.state as any)?.from?.pathname || '/dashboard';

  const handleStartVoiceGuide = () => {
    const greeting = language === 'te'
      ? 'నమస్కారం! NavaSetu లాగిన్‌కు స్వాగతం. దయచేసి మీ ఈమెయిల్ ఐడీని చెప్పండి.'
      : 'Welcome to NavaSetu Login! Please speak your email address.';
    setVoiceFeedback(greeting);
    
    speakText(greeting, undefined, () => {
      handleListenForField('email');
    });
  };

  const handleListenForField = (fieldKey: string) => {
    setActiveListeningField(fieldKey);
    startListening(
      (transcript) => {
        setActiveListeningField(null);
        if (fieldKey === 'email') {
          let cleanEmail = transcript.toLowerCase()
            .replace(/\s+at\s+/g, '@')
            .replace(/\s+dot\s+/g, '.')
            .replace(/\s+/g, '');

          if (!cleanEmail.includes('@')) {
            cleanEmail = cleanEmail + '@gmail.com';
          }

          setEmail(cleanEmail);

          const confirmEmailMsg = language === 'te'
            ? `సరే, ఈమెయిల్ ${cleanEmail} గా తీసుకున్నాను. ఇప్పుడు మీ పాస్‌వర్డ్ ఎంటర్ చేయండి.`
            : `Okay, recorded email as ${cleanEmail}. Now enter your password below.`;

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
            ? 'మైక్రోఫోన్ అనుమతి (Microphone permission) బ్రౌజర్‌లో సరిగ్గా అలౌ చేయండి.'
            : 'Microphone permission denied. Please allow microphone access in browser.';
        } else if (errType === 'no-speech') {
          errMsg = language === 'te'
            ? 'మీ ధ్వని వినబడలేదు. మళ్లీ మైక్ బటన్ నొక్కి చెప్పండి.'
            : 'No speech detected. Please try again.';
        } else {
          errMsg = language === 'te'
            ? 'వాయిస్ సేకరించడంలో చిన్న ఇబ్బంది. మళ్లీ ప్రయత్నించండి.'
            : 'Voice input error. Please try again.';
        }
        setVoiceFeedback(errMsg);
        speakText(errMsg);
      }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      await login(email, password);
      const successMsg = language === 'te' ? 'లాగిన్ విజయవంతమైంది!' : 'Login successful!';
      speakText(successMsg);
      navigate(from, { replace: true });
    } catch (err: any) {
      const failMsg = err.message || (language === 'te' ? 'లాగిన్ విఫలమైంది. దయచేసి వివరాలు సరిచూసుకోండి.' : 'Login failed. Please check your credentials.');
      setError(failMsg);
      speakText(failMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDemoFill = async () => {
    setEmail('citizen@navasetu.gov.in');
    setPassword('citizen123');
    const demoMsg = language === 'te' ? 'డెమో ఖాతా వివరాలు స్వయంచాలకంగా పూరించబడ్డాయి.' : 'Demo credentials auto-filled.';
    setVoiceFeedback(demoMsg);
    speakText(demoMsg);
  };

  return (
    <div className="min-h-[calc(100vh-12rem)] flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-sm space-y-6">
        
        {/* HEADER WITH AI VOICE ASSISTANT BANNER */}
        <div className="text-center space-y-3">
          <div className="w-12 h-12 rounded-xl bg-blue-600 mx-auto flex items-center justify-center text-white shadow-md">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Login to NavaSetu</h2>
            <p className="text-xs text-slate-500 mt-0.5">Access your government scheme profile and applications</p>
          </div>

          {/* AI Voice Assistant Trigger Header */}
          <div className="p-3 bg-gradient-to-r from-blue-900 to-indigo-900 text-white rounded-xl shadow-sm space-y-2 text-left">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-amber-300 uppercase tracking-wider flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Voice Guidance</span>
              </span>

              {/* Language Switcher */}
              <div className="flex items-center space-x-1 bg-white/10 rounded-lg px-2 py-0.5 text-xs">
                <Globe className="w-3.5 h-3.5 text-amber-300" />
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                  className="bg-transparent text-white font-bold outline-none cursor-pointer text-[11px]"
                >
                  <option value="te" className="text-slate-900">తెలుగు</option>
                  <option value="en" className="text-slate-900">English</option>
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={handleStartVoiceGuide}
              className="w-full py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black rounded-lg text-xs shadow transition-transform active:scale-95 flex items-center justify-center space-x-1.5"
            >
              <Mic className="w-4 h-4 text-slate-950 animate-bounce" />
              <span>{language === 'te' ? '🎤 వాయిస్ సాయంతో లాగిన్' : '🎤 Voice Login Guide'}</span>
            </button>
          </div>

          {voiceFeedback && (
            <div className="p-3 bg-amber-50 border border-amber-200 text-amber-900 rounded-xl text-xs font-bold text-left flex items-start space-x-2">
              <Volume2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>"{voiceFeedback}"</span>
            </div>
          )}
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs rounded-xl font-medium flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Email Address *
              </label>
              <button
                type="button"
                onClick={() => handleListenForField('email')}
                className={`p-1 px-2 rounded-lg text-[11px] font-bold border transition-colors flex items-center space-x-1 ${
                  activeListeningField === 'email'
                    ? 'bg-red-600 text-white border-red-700 animate-bounce'
                    : 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100'
                }`}
              >
                <Mic className="w-3.5 h-3.5 text-amber-600" />
                <span>{activeListeningField === 'email' ? 'Listening...' : 'Speak Email 🎤'}</span>
              </button>
            </div>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="citizen@navasetu.gov.in"
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 focus:border-blue-500 rounded-xl text-slate-800 text-sm outline-none transition-colors shadow-sm font-medium"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Password *
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 focus:border-blue-500 rounded-xl text-slate-800 text-sm outline-none transition-colors shadow-sm font-medium"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl text-sm shadow-md transition-all flex items-center justify-center space-x-2 uppercase tracking-wider"
          >
            <span>{isSubmitting ? 'Signing in...' : 'Sign In'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Demo Quick Fill Box */}
        <div className="pt-2 border-t border-slate-100 text-center">
          <button
            type="button"
            onClick={handleDemoFill}
            className="w-full py-2.5 px-3 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold rounded-xl border border-blue-200 flex items-center justify-center space-x-1.5 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Fill Demo Credentials for Fast Testing</span>
          </button>
        </div>

        <div className="text-center text-xs text-slate-500">
          Don't have a citizen account?{' '}
          <Link to="/register" className="text-blue-600 font-bold hover:underline">
            Register here
          </Link>
        </div>
      </div>
    </div>
  );
};

