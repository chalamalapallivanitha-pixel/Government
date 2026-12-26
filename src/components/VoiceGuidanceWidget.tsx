import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Volume2, VolumeX, Mic, MicOff, Globe, Sparkles, ChevronUp, ChevronDown, Bot, Play, Square, Radio } from 'lucide-react';
import { useLanguage, SUPPORTED_LANGUAGES, LanguageCode } from '../context/LanguageContext';

export const VoiceGuidanceWidget: React.FC = () => {
  const {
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
    setAutoVoiceEnabled,
  } = useLanguage();

  const location = useLocation();
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(true);
  const [lastCommand, setLastCommand] = useState<string | null>(null);
  const [commandFeedback, setCommandFeedback] = useState<string | null>(null);

  const currentGuidance = getStepGuidance(location.pathname);

  // Auto-play voice guidance on route change if autoVoiceEnabled is ON
  useEffect(() => {
    if (autoVoiceEnabled && currentGuidance) {
      const timer = setTimeout(() => {
        speakText(currentGuidance);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [location.pathname, language, autoVoiceEnabled]);

  const handleToggleSpeak = () => {
    if (isSpeaking) {
      stopSpeaking();
    } else {
      speakText(currentGuidance);
    }
  };

  const handleVoiceCommand = () => {
    if (isListening) {
      stopListening();
      return;
    }

    startListening((transcript) => {
      setLastCommand(transcript);
      const query = transcript.toLowerCase();

      // Handle voice navigation commands in Telugu, English, and Hindi
      if (
        query.includes('home') ||
        query.includes('హోమ్') ||
        query.includes('होम') ||
        query.includes('మొదటి పేజీ')
      ) {
        setCommandFeedback('Navigating to Home...');
        navigate('/');
        speakText('Navigating to Home page');
      } else if (
        query.includes('scheme') ||
        query.includes('పథకాలు') ||
        query.includes('యोजना') ||
        query.includes('योजना')
      ) {
        setCommandFeedback('Opening Schemes Directory...');
        navigate('/schemes');
        speakText('Opening Government Schemes Directory');
      } else if (
        query.includes('scholarship') ||
        query.includes('స్కాలర్‌షిప్') ||
        query.includes('छात्रवृत्ति')
      ) {
        setCommandFeedback('Opening Scholarships Directory...');
        navigate('/scholarships');
        speakText('Opening Scholarships Directory');
      } else if (
        query.includes('loan') ||
        query.includes('రుణాలు') ||
        query.includes('అప్పు') ||
        query.includes('ऋण')
      ) {
        setCommandFeedback('Opening Loans Directory...');
        navigate('/loans');
        speakText('Opening Government Loans Directory');
      } else if (
        query.includes('profile') ||
        query.includes('eligibility') ||
        query.includes('ప్రొఫైల్') ||
        query.includes('అర్హత')
      ) {
        setCommandFeedback('Opening Profile Completion...');
        navigate('/complete-profile');
        speakText('Opening Profile Eligibility section');
      } else if (
        query.includes('chat') ||
        query.includes('bot') ||
        query.includes('చాట్') ||
        query.includes('అసిస్టెంట్')
      ) {
        setCommandFeedback('Opening AI Assistant Chatbot...');
        navigate('/chatbot');
        speakText('Opening NavaSetu AI Chatbot');
      } else {
        setCommandFeedback(`Searching: "${transcript}"`);
        // Navigate to chatbot with query or schemes
        navigate(`/chatbot?query=${encodeURIComponent(transcript)}`);
        speakText(`Processing query: ${transcript}`);
      }
    });
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] max-w-sm transition-all duration-300 sm:bottom-6 sm:right-6">
      <div className="glass-panel overflow-hidden rounded-2xl text-white shadow-[0_24px_70px_-28px_rgba(0,0,0,0.9)]">
        {/* Header Bar */}
        <div className="relative flex items-center justify-between bg-gradient-to-r from-blue-500/25 via-indigo-500/25 to-blue-500/15 p-3 px-4">
          <div className="absolute inset-x-0 bottom-0 h-px gradient-rule opacity-80" />
          <div className="flex items-center space-x-2">
            <div className="relative">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-blue-400/15 text-white font-bold ring-1 ring-blue-300/25">
                {(isListening || isSpeaking) && <span className="voice-pulse-ring absolute inset-[-7px] rounded-2xl border border-sky-300/60" />}
                <Bot className="relative z-10 h-5 w-5 text-sky-200" />
              </div>
              {isSpeaking && (
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
              )}
            </div>
            <div>
              <h3 className="text-xs font-black text-white flex items-center space-x-1.5">
                <span>{t('voice_assistant')}</span>
                <span className="rounded-full bg-amber-300 px-1.5 py-0.5 text-[10px] font-extrabold uppercase text-slate-950">
                  AI Voice
                </span>
              </h3>
              <p className="flex items-center space-x-1 text-[10px] text-slate-300">
                <span>Active Language:</span>
                <strong className="text-amber-300">{languageOption.nativeName} ({languageOption.name})</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-1">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="rounded-lg p-1.5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              title={isExpanded ? 'Collapse' : 'Expand Voice Assistant'}
            >
              {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Expanded Controls & Text Display */}
        {isExpanded && (
          <div className="space-y-3 bg-[#0b1120]/75 p-4">
            {/* Language Selector Selector Bar */}
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-2">
              <div className="flex items-center space-x-2 text-xs font-semibold text-slate-300">
                <Globe className="h-4 w-4 text-sky-300" />
                <span>Select Voice Language:</span>
              </div>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="cursor-pointer rounded-lg border border-blue-400/30 bg-blue-500/10 px-2.5 py-1 text-xs font-bold text-sky-200 outline-none transition-colors hover:bg-blue-500/20"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.nativeName} ({lang.name})
                  </option>
                ))}
              </select>
            </div>

            {/* Current Step Guidance Box */}
            <div className="space-y-2 rounded-xl border border-white/10 bg-[#080d1d]/70 p-3">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-bold text-amber-400 flex items-center space-x-1">
                  <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                  <span>Step Audio Guidance ({languageOption.nativeName}):</span>
                </span>
                <label className="flex items-center space-x-1 cursor-pointer text-slate-400 hover:text-slate-200">
                  <input
                    type="checkbox"
                    checked={autoVoiceEnabled}
                    onChange={(e) => setAutoVoiceEnabled(e.target.checked)}
                    className="rounded border-slate-700 text-blue-600 focus:ring-0 w-3 h-3"
                  />
                  <span className="text-[10px]">Auto-Read Steps</span>
                </label>
              </div>

              <p className="max-h-24 overflow-y-auto pr-1 text-xs leading-relaxed text-slate-300">
                {currentGuidance}
              </p>
            </div>

            {/* Voice Command Feedback */}
            {lastCommand && (
              <div className="flex items-center justify-between rounded-lg border border-blue-400/25 bg-blue-500/10 p-2 text-xs text-sky-100">
                <span className="truncate">
                  🎙️ Heard: "<strong className="text-amber-300">{lastCommand}</strong>"
                </span>
                {commandFeedback && <span className="text-[10px] text-emerald-400 font-bold">{commandFeedback}</span>}
              </div>
            )}

            {/* Action Buttons Row */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              {/* Play / Stop Audio Guidance */}
              <button
                onClick={handleToggleSpeak}
                className={`py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 transition-all shadow-md ${
                  isSpeaking
                    ? 'bg-amber-400 text-slate-950 animate-pulse'
                    : 'border border-emerald-400/25 bg-emerald-400/15 text-emerald-200 hover:bg-emerald-400/25'
                }`}
              >
                {isSpeaking ? (
                  <>
                    <Square className="w-4 h-4 fill-current" />
                    <span>{t('stop')}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4" />
                    <span>{t('listen_guidance')}</span>
                  </>
                )}
              </button>

              {/* Speak Voice Command */}
              <button
                onClick={handleVoiceCommand}
                className={`py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 transition-all shadow-md ${
                  isListening
                    ? 'bg-red-500 text-white animate-pulse'
                    : 'gradient-button text-white'
                }`}
              >
                {isListening ? (
                  <>
                    <MicOff className="w-4 h-4 animate-bounce" />
                    <span>Listening...</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4 text-amber-300" />
                    <span>Speak Command</span>
                  </>
                )}
              </button>
            </div>

            {/* Speaking Status indicator bar */}
            {isSpeaking && (
              <div className="flex items-center justify-center space-x-1.5 py-1 text-[11px] text-emerald-400 font-semibold bg-emerald-950/60 rounded-lg border border-emerald-800">
                <Radio className="w-3.5 h-3.5 text-emerald-400 animate-spin" />
                <span>{t('speaking')} ({languageOption.nativeName})</span>
              </div>
            )}
            {isListening && (
              <div className="flex items-center justify-center space-x-1.5 py-1 text-[11px] text-red-400 font-semibold bg-red-950/60 rounded-lg border border-red-800">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                <span>Speak in {languageOption.nativeName} or English now...</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
