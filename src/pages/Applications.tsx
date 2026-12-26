import React, { useState, useEffect } from 'react';
import { FileText, CheckCircle2, Clock, ShieldCheck, Download, RefreshCw, Volume2 } from 'lucide-react';
import { Sidebar } from '../components/Sidebar';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { api } from '../services/api';
import { ApplicationItem } from '../types';
import { useLanguage } from '../context/LanguageContext';

export const Applications: React.FC = () => {
  const { language, speakText } = useLanguage();
  const [applications, setApplications] = useState<ApplicationItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const playVoiceGuide = (appsList?: ApplicationItem[]) => {
    const list = appsList || applications;
    const msg = language === 'te'
      ? list.length > 0
        ? `మీరు మొత్తం ${list.length} పథకాలకు దరఖాస్తు చేసుకున్నారు. ప్రతి అప్లికేషన్ యొక్క ట్రాకింగ్ కోడ్ మరియు రసీదు స్లిప్ ఇక్కడ డౌన్‌లోడ్ చేసుకోవచ్చు.`
        : `మీరు ఇంకా ఏ పథకానికి దరఖాస్తు చేయలేదు. రికమండెడ్ స్కీమ్స్ పేజీకి వెళ్లి అప్లై బటన్ నొక్కండి.`
      : list.length > 0
        ? `You have submitted ${list.length} applications. You can view tracking codes and download official receipt slips here.`
        : `No applications submitted yet. Visit the Dashboard to explore recommended schemes and apply.`;

    speakText(msg);
  };

  const fetchApps = async () => {
    setLoading(true);
    try {
      const data = await api.getApplications();
      setApplications(data.applications);

      setTimeout(() => {
        playVoiceGuide(data.applications);
      }, 500);
    } catch (err) {
      console.error('Failed to load applications:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApps();
  }, []);

  const handleDownloadReceipt = (app: ApplicationItem) => {
    const slipText = `================================================
NAVASETU CITIZEN APPLICATION ACKNOWLEDGEMENT SLIP
================================================
Tracking Code: ${app.tracking_code}
Program Title: ${app.title}
Program Category: ${app.category}
Application Type: ${app.type.toUpperCase()}
Submission Status: ${app.status}
Submitted Date: ${new Date(app.applied_at).toLocaleString()}
Portal: NavaSetu National Welfare Portal
================================================`;

    const blob = new Blob([slipText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `NavaSetu_Receipt_${app.tracking_code}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-4rem)] bg-slate-50">
      <Sidebar />

      <main className="flex-1 p-4 sm:p-8 max-w-5xl space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex items-center justify-between shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900">My Submitted Applications</h1>
              <p className="text-xs text-slate-500">Track application status and download official digital receipts</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => playVoiceGuide()}
              className="px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-xl border border-blue-200 transition-colors text-xs font-bold flex items-center space-x-1.5"
              title="Play Voice Guidance"
            >
              <Volume2 className="w-4 h-4 text-blue-600 animate-pulse" />
              <span className="hidden sm:inline">{language === 'te' ? 'వాయిస్ గైడెన్స్' : 'Voice Guide'}</span>
            </button>

            <button
              onClick={fetchApps}
              className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl border border-slate-200 transition-colors"
              title="Refresh Applications"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {loading ? (
          <LoadingSpinner label="Loading Citizen Applications Records..." />
        ) : applications.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-500 text-sm space-y-3 shadow-sm">
            <Clock className="w-10 h-10 text-slate-400 mx-auto" />
            <h3 className="text-base font-bold text-slate-900">No Applications Submitted Yet</h3>
            <p className="text-xs max-w-md mx-auto text-slate-500">Browse Government Schemes, Scholarships, or Loans and click "Apply via NavaSetu" to initiate your direct application.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map(app => (
              <div key={app.id} className="bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-6 shadow-sm transition-all space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded border border-blue-100">
                      {app.type}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 mt-1">{app.title}</h3>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="px-3 py-1 text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full flex items-center space-x-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{app.status}</span>
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-600">
                  <div>
                    <span className="block text-[11px] font-semibold text-slate-400">TRACKING CODE</span>
                    <span className="font-mono text-blue-700 font-bold text-sm">{app.tracking_code}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-semibold text-slate-400">SUBMISSION TIMESTAMP</span>
                    <span className="text-slate-800">{new Date(app.applied_at).toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-semibold text-slate-400">NOTES</span>
                    <span className="text-slate-700 truncate block">{app.notes || 'Digital portal submission'}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex justify-end">
                  <button
                    onClick={() => handleDownloadReceipt(app)}
                    className="px-3.5 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold border border-slate-200 transition-colors flex items-center space-x-1.5"
                  >
                    <Download className="w-3.5 h-3.5 text-blue-600" />
                    <span>Download Receipt Slip</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
