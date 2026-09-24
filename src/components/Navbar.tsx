import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { User, LogOut, FileText, Compass, Award, Banknote, Bot, CheckSquare, Info, LayoutDashboard, Globe, Volume2, ShieldAlert, Landmark } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage, SUPPORTED_LANGUAGES, LanguageCode } from '../context/LanguageContext';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const { language, setLanguage, t, speakText, getStepGuidance } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const isLanding = location.pathname === '/';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className={`sticky top-0 z-50 border-b backdrop-blur-2xl ${isLanding ? 'border-slate-200 bg-white/95 text-slate-800 shadow-[0_12px_30px_-24px_rgba(15,23,42,0.45)]' : 'border-white/10 bg-[#0b1120]/85 text-slate-100 shadow-[0_18px_40px_-30px_rgba(0,0,0,0.9)]'}`}>
      <div className={`relative flex items-center justify-between px-4 py-1.5 text-xs sm:px-8 ${isLanding ? 'bg-slate-50 text-slate-600' : 'bg-[#080d1d]/70 text-slate-300'}`}>
        <div className="absolute inset-x-0 bottom-0 h-px gradient-rule opacity-80" />
        <div className="flex items-center space-x-3">
          <span className={`flex items-center space-x-1.5 font-medium ${isLanding ? 'text-emerald-700' : 'text-sky-200'}`}>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Government of India Project</span>
          </span>
          <span className="hidden text-slate-400 sm:inline">|</span>
          <span className="hidden text-slate-400 sm:inline">NavaSetu National Scheme Discovery & Eligibility Assistant</span>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => speakText(getStepGuidance(location.pathname))}
            className={`group flex items-center space-x-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold transition-all duration-200 ${isLanding ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100' : 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300 hover:border-emerald-300/50 hover:bg-emerald-400/15'}`}
            title="Read current step audio guidance"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t('listen_guidance')}</span>
          </button>

          <div className="flex items-center space-x-1.5 rounded-full border border-slate-700 bg-slate-800 px-2.5 py-0.5">
            <Globe className={`h-3.5 w-3.5 ${isLanding ? 'text-emerald-700' : 'text-sky-300'}`} />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className={`cursor-pointer bg-transparent text-[11px] font-bold outline-none ${isLanding ? 'text-emerald-700' : 'text-sky-200'}`}
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code} className="bg-slate-900 text-slate-100">
                  {lang.nativeName} ({lang.name})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between py-2.5">
          <Link to="/" className="group flex items-center space-x-3">
            <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl border border-sky-300/30 bg-white shadow-[0_10px_25px_-15px_rgba(59,130,246,0.7)] transition-shadow group-hover:shadow-[0_16px_32px_-15px_rgba(59,130,246,0.9)]">
              <img
                src="https://www.bing.com/th/id/OIP.v3wHRdXdi1Rc9obYeGYfWAHaMk?w=193&h=325&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgAns&rm=2"
                alt="NavaSetu logo"
                className="h-10 w-10 object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className={`text-xl font-black tracking-tight ${isLanding ? 'text-slate-900' : 'text-white'}`}>Nava<span className="text-blue-600">Setu</span></span>
                <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.18em] ${isLanding ? 'border border-blue-200 bg-blue-50 text-blue-700' : 'border border-blue-400/30 bg-blue-400/10 text-sky-200'}`}>
                  AI
                </span>
              </div>
              <p className={`hidden text-[11px] sm:block ${isLanding ? 'text-slate-500' : 'text-slate-400'}`}>{t('tagline')}</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            <Link to="/" className={`rounded-full px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${isActive('/') ? (isLanding ? 'bg-blue-50 text-blue-700' : 'bg-blue-500/15 text-sky-200 shadow-[0_0_24px_-10px_rgba(59,130,246,0.9)]') : (isLanding ? 'text-slate-600 hover:bg-slate-100 hover:text-slate-900' : 'text-slate-400 hover:bg-white/5 hover:text-white')}`}>
              {t('home')}
            </Link>
            {user && (
              <Link to="/dashboard" className={`rounded-full px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${isActive('/dashboard') ? 'bg-blue-50 text-blue-700' : (isLanding ? 'text-slate-600 hover:bg-slate-100 hover:text-slate-900' : 'text-slate-400 hover:bg-white/5 hover:text-white')}`}>
                Dashboard
              </Link>
            )}
            <Link to="/schemes" className={`rounded-full px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${isActive('/schemes') ? 'bg-blue-50 text-blue-700' : (isLanding ? 'text-slate-600 hover:bg-slate-100 hover:text-slate-900' : 'text-slate-400 hover:bg-white/5 hover:text-white')}`}>
              Schemes
            </Link>
            <Link to="/chatbot" className={`rounded-full px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${isActive('/chatbot') ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-[0_10px_24px_-12px_rgba(99,102,241,0.9)]' : 'text-sky-300 hover:bg-blue-500/10 hover:text-white'}`}>
              <span className="inline-flex items-center gap-1.5"><Bot className="h-4 w-4" /> AI Assistant</span>
            </Link>
            <Link to="/about" className={`rounded-full px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${isActive('/about') ? 'bg-blue-50 text-blue-700' : (isLanding ? 'text-slate-600 hover:bg-slate-100 hover:text-slate-900' : 'text-slate-400 hover:bg-white/5 hover:text-white')}`}>
              About
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            {user ? (
              <>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-semibold text-slate-300 hover:bg-white/10 hover:text-white"
                  title="Sign Out"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className={`rounded-full px-3.5 py-2 text-sm font-semibold ${isLanding ? 'text-slate-700 hover:bg-slate-100 hover:text-slate-900' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}>
                  Login
                </Link>
                <Link to="/register" className="gradient-button rounded-full px-4 py-2 text-sm font-semibold text-white">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

