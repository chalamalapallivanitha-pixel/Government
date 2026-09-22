import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, UserCheck, FileText, Compass, Award, Banknote, Bot, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Sidebar: React.FC = () => {
  const location = useLocation();
  const { profile } = useAuth();

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside className="w-full md:w-64 shrink-0 border-r border-white/10 bg-[#0b1120]/70 p-4 text-white backdrop-blur-xl md:min-h-[calc(100vh-4rem)]">
      <div className="glass-panel mb-6 rounded-2xl p-3.5">
        <div className="flex items-center space-x-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-400/30 bg-gradient-to-br from-blue-500/35 to-indigo-500/25 font-bold text-sky-200 shadow-[0_0_24px_-10px_rgba(59,130,246,0.9)]">
            {profile?.name ? profile.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div className="truncate">
            <h4 className="truncate text-sm font-semibold text-white">{profile?.name || 'Citizen User'}</h4>
            <span className="text-[11px] font-medium text-sky-300">
              {profile?.state ? `${profile.state} Citizen` : 'Profile Pending'}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-1 text-sm font-medium">
        <Link
          to="/dashboard"
            className={`group flex items-center space-x-3 rounded-xl px-3.5 py-2.5 transition-all duration-200 ${
            isActive('/dashboard') ? 'bg-gradient-to-r from-blue-500/25 to-indigo-500/20 text-white font-bold shadow-[0_0_28px_-14px_rgba(59,130,246,0.95)] ring-1 ring-blue-400/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'
          }`}
        >
          <LayoutDashboard className="h-4 w-4 transition-transform duration-200 group-hover:scale-110 group-hover:text-sky-300" strokeWidth={1.8} />
          <span>Dashboard Overview</span>
        </Link>

        <Link
          to="/complete-profile"
            className={`group flex items-center space-x-3 rounded-xl px-3.5 py-2.5 transition-all duration-200 ${
            isActive('/complete-profile') ? 'bg-gradient-to-r from-blue-500/25 to-indigo-500/20 text-white font-bold shadow-[0_0_28px_-14px_rgba(59,130,246,0.95)] ring-1 ring-blue-400/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'
          }`}
        >
          <UserCheck className="h-4 w-4 transition-transform duration-200 group-hover:scale-110 group-hover:text-sky-300" strokeWidth={1.8} />
          <span>Eligibility Profile</span>
        </Link>

        <Link
          to="/applications"
            className={`group flex items-center space-x-3 rounded-xl px-3.5 py-2.5 transition-all duration-200 ${
            isActive('/applications') ? 'bg-gradient-to-r from-blue-500/25 to-indigo-500/20 text-white font-bold shadow-[0_0_28px_-14px_rgba(59,130,246,0.95)] ring-1 ring-blue-400/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'
          }`}
        >
          <FileText className="h-4 w-4 transition-transform duration-200 group-hover:scale-110 group-hover:text-sky-300" strokeWidth={1.8} />
          <span>My Applications</span>
        </Link>

          <div className="px-3 pb-2 pt-5 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-600">
          Explore Services
        </div>

        <Link
          to="/fraud-detection"
            className={`group flex items-center space-x-3 rounded-xl px-3.5 py-2.5 transition-all duration-200 ${
            isActive('/fraud-detection') ? 'bg-red-500/15 text-red-100 font-bold shadow-[0_0_26px_-14px_rgba(248,113,113,0.8)] ring-1 ring-red-400/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'
          }`}
        >
          <ShieldAlert className="h-4 w-4 text-red-300 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.8} />
          <span>Fraud Detection</span>
        </Link>

        <Link
          to="/chatbot"
            className={`group flex items-center space-x-3 rounded-xl px-3.5 py-2.5 transition-all duration-200 ${
            isActive('/chatbot') ? 'bg-gradient-to-r from-blue-500/25 to-indigo-500/20 text-white font-bold shadow-[0_0_28px_-14px_rgba(59,130,246,0.95)] ring-1 ring-blue-400/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'
          }`}
        >
          <Bot className="h-4 w-4 text-sky-300 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.8} />
          <span>AI Scheme Assistant</span>
        </Link>
      </div>
    </aside>
  );
};
