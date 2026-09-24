import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { UserCheck, Sparkles, Compass, Award, Banknote, FileText, ArrowRight, Shield, AlertCircle, RefreshCw, CheckCircle2, Clock, Volume2, Mic, VolumeX } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Sidebar } from '../components/Sidebar';
import { RecommendationCard } from '../components/RecommendationCard';
import { SchemeCard } from '../components/SchemeCard';
import { ScholarshipCard } from '../components/ScholarshipCard';
import { LoanCard } from '../components/LoanCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { api } from '../services/api';
import { RecommendationResult, ApplicationItem } from '../types';

export const Dashboard: React.FC = () => {
  const { user, profile } = useAuth();
  const { language, speakText, stopSpeaking, isSpeaking, startListening, isListening } = useLanguage();
  const [recommendations, setRecommendations] = useState<RecommendationResult | null>(null);
  const [applications, setApplications] = useState<ApplicationItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'schemes' | 'scholarships' | 'loans'>('schemes');
  const [voiceBannerMsg, setVoiceBannerMsg] = useState<string>('');

  const playDashboardGuide = (schemeCount?: number) => {
    const totalCount = schemeCount ?? (recommendations?.eligibleSchemes.length || 0);
    const msg = language === 'te'
      ? `నమస్కారం ${profile?.name || user?.name || ''}! మీ ప్రొఫైల్ ఆధారంగా మీ కోసం ${totalCount} రికమండ్ చేయబడిన ప్రభుత్వ పథకాలు సిద్ధంగా ఉన్నాయి. దరఖాస్తు చేయడానికి పథకంపై 'Apply via NavaSetu' బటన్ నొక్కండి. అప్లై చేసిన తర్వాత మీ దరఖాస్తును 'My Applications' లో ట్రాక్ చేయవచ్చు.`
      : `Welcome ${profile?.name || user?.name || ''}! Based on your profile, we found ${totalCount} recommended opportunities. Click 'Apply via NavaSetu' to submit your application directly. You can track all submitted applications in My Applications.`;

    setVoiceBannerMsg(msg);
    speakText(msg);
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const [recsRes, appsRes] = await Promise.all([
        api.getRecommendations(),
        api.getApplications()
      ]);
      setRecommendations(recsRes.recommendations);
      setApplications(appsRes.applications);

      // Automatic voice prompt on dashboard load
      const count = recsRes.recommendations?.eligibleSchemes?.length || 0;
      setTimeout(() => {
        playDashboardGuide(count);
      }, 600);
    } catch (err) {
      console.error('Error loading dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="page-enter flex min-h-[calc(100vh-4rem)] flex-col bg-transparent md:flex-row">
      <Sidebar />

      <main className="mx-auto flex-1 space-y-8 p-4 sm:p-8 lg:max-w-[1440px]">
        <section className="relative isolate overflow-hidden rounded-2xl border border-blue-400/20 bg-gradient-to-br from-[#111a35] via-[#101b3d] to-[#0b1120] shadow-[0_28px_70px_-30px_rgba(0,0,0,0.85)]" aria-label="NavaSetu citizen government services">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_84%_34%,rgba(59,130,246,0.3),transparent_18%),radial-gradient(circle_at_68%_90%,rgba(99,102,241,0.22),transparent_26%)]" />
          <div className="absolute -right-16 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full border border-blue-300/15 bg-blue-400/5 shadow-[0_0_100px_rgba(59,130,246,0.2)]" />
          <div className="absolute right-16 top-10 h-44 w-72 rotate-[18deg] rounded-[45%] border border-sky-300/20 bg-gradient-to-br from-sky-300/10 to-transparent blur-[1px]" />
          <div className="absolute bottom-6 right-8 h-24 w-52 -rotate-[14deg] rounded-[50%] border border-indigo-300/20 bg-indigo-400/10" />
          <div className="relative flex min-h-[280px] items-end p-6 sm:min-h-[320px] sm:p-8 lg:min-h-[360px]">
            <div className="max-w-xl text-white">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-sky-200 sm:text-xs">
                NavaSetu Citizen Portal
              </span>
              <h1 className="mt-3 max-w-2xl text-3xl font-black leading-[1.05] tracking-tight sm:text-5xl">
                Discover <span className="bg-gradient-to-r from-sky-200 via-blue-300 to-indigo-300 bg-clip-text text-transparent">benefits</span> made for you
              </h1>
              <p className="mt-4 max-w-lg text-xs font-medium leading-relaxed text-slate-300 sm:text-sm">
                View your personalised schemes, scholarships, and loan recommendations in one place.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-300">
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">Eligibility matching</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">Verified pathways</span>
              </div>
            </div>
          </div>
        </section>

        {/* AI Voice Guidance Banner Card */}
        <div className="glass-panel flex flex-col items-center justify-between gap-4 rounded-2xl border-blue-400/20 p-5 text-white sm:flex-row">
          <div className="flex items-center space-x-3">
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-300/25 bg-blue-400/10">
              <span className="voice-pulse-ring absolute inset-[-5px] rounded-2xl border border-blue-300/35" />
              <Volume2 className="relative z-10 h-6 w-6 text-sky-200 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold uppercase tracking-wider text-sky-200">
                  {language === 'te' ? 'వాయిస్ గైడెన్స్ అసిస్టెంట్' : 'AI Voice Guidance Assistant'}
                </span>
                {isSpeaking && (
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300 animate-pulse">
                    Speaking Voice Guidance...
                  </span>
                )}
              </div>
              <p className="mt-1 max-w-xl text-xs font-medium text-slate-300">
                {voiceBannerMsg || (
                  language === 'te'
                    ? 'మీ ప్రొఫైల్‌కి సంబంధించిన ప్రభుత్వ పథకాల జాబితా కింద ఉంది. అప్లై చేయడానికి పథకంపై క్లిక్ చేయండి.'
                    : 'Matched schemes based on your profile are listed below. Click Apply via NavaSetu to register.'
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            {isSpeaking ? (
              <button
                onClick={stopSpeaking}
                className="flex gap-2 items-center rounded-xl bg-red-500 px-3.5 py-2 text-xs font-bold text-white transition-all hover:bg-red-400"
              >
                <VolumeX className="w-4 h-4" />
                <span>{language === 'te' ? 'ఆపు (Stop)' : 'Stop Voice'}</span>
              </button>
            ) : (
              <button
                onClick={() => playDashboardGuide()}
                className="flex gap-2 items-center gradient-button rounded-xl px-4 py-2 text-xs font-bold text-white"
              >
                <Volume2 className="w-4 h-4" />
                <span>{language === 'te' ? 'వాయిస్ గైడెన్స్ వినండి' : 'Listen Guidance'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Welcome Banner Section */}
        <div className="dashboard-card flex flex-col items-start justify-between gap-6 rounded-2xl p-6 sm:p-8 md:flex-row md:items-center">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 rounded-full border border-blue-400/25 bg-blue-400/10 px-3 py-1 text-xs font-semibold text-sky-200">
              <Sparkles className="h-3.5 w-3.5 text-sky-300" />
              <span>National Citizen Dashboard</span>
            </div>
            <h1 className="text-2xl font-black text-white sm:text-3xl">
              Welcome back, <span className="bg-gradient-to-r from-sky-200 to-indigo-300 bg-clip-text text-transparent">{profile?.name || user?.name || 'Citizen'}</span>
            </h1>
            <p className="max-w-xl text-xs leading-relaxed text-slate-400">
              Discover government scheme recommendations personalized to your profile. Keep your profile updated for accurate eligibility matching.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/complete-profile"
              className="gradient-button flex items-center space-x-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white"
            >
              <UserCheck className="w-4 h-4" />
              <span>Update Profile</span>
            </Link>
            <button
              onClick={fetchData}
              className="flex items-center space-x-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refresh Engine</span>
            </button>
          </div>
        </div>

        {/* User Profile Summary Card */}
        <div className="dashboard-card rounded-2xl p-6">
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="flex items-center space-x-2 text-sm font-bold uppercase tracking-wider text-white">
              <UserCheck className="h-4 w-4 text-sky-300" />
              <span>User Profile Summary</span>
            </h3>
            <Link to="/complete-profile" className="text-xs font-semibold text-sky-300 hover:text-white hover:underline">
              Edit Profile
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <span className="block font-medium text-slate-500">State / UT</span>
              <span className="text-sm font-bold text-white">{profile?.state || 'Not specified'}</span>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <span className="block font-medium text-slate-500">Annual Income</span>
              <span className="text-sm font-bold text-sky-300">
                {profile?.annualIncome || profile?.annual_income ? `₹${Number(profile?.annualIncome || profile?.annual_income).toLocaleString('en-IN')}` : 'Not set'}
              </span>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <span className="block font-medium text-slate-500">Occupation</span>
              <span className="text-sm font-bold text-white">{profile?.occupation || 'Not specified'}</span>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <span className="block font-medium text-slate-500">Category / Age</span>
              <span className="text-sm font-bold text-white">{profile?.category || 'General'} ({profile?.age ? `${profile.age} yrs` : 'Age N/A'})</span>
            </div>
          </div>
        </div>

        {/* Eligibility Status & Match Score Widget */}
        {loading ? (
          <LoadingSpinner label="Evaluating Eligibility Engine..." />
        ) : (
          recommendations && (
            <RecommendationCard
              score={recommendations.matchScore}
              totalEligible={recommendations.summary.totalEligible}
              highestCategory={recommendations.summary.highestMatchCategory}
              completion={recommendations.summary.profileCompletion}
            />
          )
        )}

        {/* Recommendations Tabbed View */}
        <div className="space-y-4">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-white/10 pb-2 sm:flex-row sm:items-center">
            <h2 className="text-lg font-bold text-white">Recommended Opportunities For You</h2>

            <div className="flex rounded-xl border border-white/10 bg-white/5 p-1 text-xs font-semibold shadow-sm">
              <button
                onClick={() => setActiveTab('schemes')}
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center space-x-1.5 ${
                  activeTab === 'schemes' ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-[0_8px_18px_-12px_rgba(59,130,246,0.9)]' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Govt Schemes ({recommendations?.eligibleSchemes.length || 0})</span>
              </button>

              <button
                onClick={() => setActiveTab('scholarships')}
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center space-x-1.5 ${
                  activeTab === 'scholarships' ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-[0_8px_18px_-12px_rgba(59,130,246,0.9)]' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Award className="w-3.5 h-3.5" />
                <span>Scholarships ({recommendations?.eligibleScholarships.length || 0})</span>
              </button>

              <button
                onClick={() => setActiveTab('loans')}
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center space-x-1.5 ${
                  activeTab === 'loans' ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-[0_8px_18px_-12px_rgba(59,130,246,0.9)]' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Banknote className="w-3.5 h-3.5" />
                <span>Loans ({recommendations?.eligibleLoans.length || 0})</span>
              </button>
            </div>
          </div>

          {/* Cards Content */}
          {activeTab === 'schemes' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations?.eligibleSchemes.map(s => (
                <SchemeCard
                  key={s.id}
                  scheme={s}
                  matchScore={s.matchScore}
                  matchReasons={s.matchReasons}
                  onApplySuccess={fetchData}
                />
              ))}
            </div>
          )}

          {activeTab === 'scholarships' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations?.eligibleScholarships.map(sc => (
                <ScholarshipCard
                  key={sc.id}
                  scholarship={sc}
                  matchScore={sc.matchScore}
                  matchReasons={sc.matchReasons}
                  onApplySuccess={fetchData}
                />
              ))}
            </div>
          )}

          {activeTab === 'loans' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations?.eligibleLoans.map(l => (
                <LoanCard
                  key={l.id}
                  loan={l}
                  matchScore={l.matchScore}
                  matchReasons={l.matchReasons}
                  onApplySuccess={fetchData}
                />
              ))}
            </div>
          )}
        </div>

        {/* Recent Applications Section */}
        <div className="dashboard-card space-y-4 rounded-2xl p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center space-x-2">
              <FileText className="h-5 w-5 text-sky-300" />
              <h3 className="text-base font-bold text-white">Recent Citizen Applications</h3>
            </div>
            <Link to="/applications" className="text-xs font-semibold text-sky-300 hover:text-white hover:underline">
              View All Applications
            </Link>
          </div>

          {applications.length === 0 ? (
            <div className="text-center py-8 text-slate-500 text-xs space-y-2">
              <Clock className="w-8 h-8 text-slate-400 mx-auto" />
              <p>No active applications submitted yet.</p>
              <p className="text-slate-400">Apply to any matched scheme above to start tracking here.</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {applications.slice(0, 3).map(app => (
                <div key={app.id} className="py-3 flex items-center justify-between text-xs">
                  <div>
                    <h4 className="font-bold text-slate-900">{app.title}</h4>
                    <span className="text-slate-500 text-[11px]">Tracking Code: <span className="font-mono text-blue-600 font-semibold">{app.tracking_code}</span></span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {app.status}
                    </span>
                    <span className="text-slate-400 text-[11px] hidden sm:inline">
                      {new Date(app.applied_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
