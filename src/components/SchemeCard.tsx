import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight, ExternalLink, FileText, CheckCircle2 } from 'lucide-react';
import { GovernmentScheme } from '../types';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

interface SchemeCardProps {
  scheme: GovernmentScheme;
  matchScore?: number;
  matchReasons?: string[];
  onApplySuccess?: () => void;
}

export const SchemeCard: React.FC<SchemeCardProps> = ({ scheme, matchScore, matchReasons, onApplySuccess }) => {
  const { user } = useAuth();
  const { language, speakText } = useLanguage();
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  const [msg, setMsg] = useState('');

  const handleQuickApply = async () => {
    if (!user) {
      alert('Please login to apply for schemes');
      return;
    }
    setApplying(true);
    try {
      await api.submitApplication({
        item_id: scheme.id,
        type: 'scheme',
        title: scheme.scheme_name,
        category: scheme.category
      });
      setApplied(true);
      const successMsg = language === 'te'
        ? `మీ దరఖాస్తు ${scheme.scheme_name} కోసం విజయవంతంగా సమర్పించబడింది! మీ అప్లికేషన్ స్థితిని మై అప్లికేషన్స్ పేజీలో చూడవచ్చు.`
        : `Application for ${scheme.scheme_name} submitted successfully! You can track status in My Applications.`;
      
      setMsg(successMsg);
      speakText(successMsg);

      if (onApplySuccess) onApplySuccess();
    } catch (err: any) {
      const errMsg = err.message || (language === 'te' ? 'ఇప్పటికే అప్లై చేసారు లేదా ఎర్రర్ వచ్చింది.' : 'Already applied or submission error.');
      setMsg(errMsg);
      speakText(errMsg);
    } finally {
      setApplying(false);
    }
  };

  return (
    <div className="bg-white border border-slate-200 hover:border-blue-300 rounded-xl p-5 shadow-sm hover:shadow transition-all flex flex-col justify-between group">
      <div>
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <span className="px-2.5 py-1 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-100 rounded-md">
            {scheme.category}
          </span>
          {matchScore !== undefined && (
            <span className="px-2.5 py-1 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>{matchScore}% Match</span>
            </span>
          )}
        </div>

        <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
          {scheme.scheme_name}
        </h3>

        <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
          {scheme.description}
        </p>

        {/* Benefits badge */}
        <div className="mt-3 p-2.5 bg-slate-50 rounded-lg border border-slate-200">
          <p className="text-xs font-semibold text-slate-700">
            <span className="text-blue-600">Key Benefit:</span> {scheme.benefits}
          </p>
        </div>

        {/* Requirements */}
        <div className="mt-3 space-y-1.5 text-[11px] text-slate-600">
          <div className="flex items-center space-x-1.5">
            <span className="font-semibold text-slate-700">State:</span>
            <span className="text-slate-600">{scheme.state}</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="font-semibold text-slate-700">Income Limit:</span>
            <span className="text-slate-600">Up to ₹{scheme.income_limit ? scheme.income_limit.toLocaleString('en-IN') : 'N/A'}</span>
          </div>
        </div>

        {matchReasons && matchReasons.length > 0 && (
          <div className="mt-3 pt-2 border-t border-slate-100">
            <span className="text-[10px] uppercase tracking-wider text-blue-700 font-bold">Eligibility Match Reasons:</span>
            <ul className="mt-1 space-y-1 text-[11px] text-slate-700">
              {matchReasons.map((reason, idx) => (
                <li key={idx} className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
        <Link
          to={`/schemes/${scheme.id}`}
          className="text-xs font-semibold text-slate-600 hover:text-blue-600 flex items-center space-x-1 hover:underline"
        >
          <span>View Details</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>

        {applied ? (
          <span className="text-xs font-semibold text-emerald-700 flex items-center space-x-1 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Applied</span>
          </span>
        ) : (
          <button
            onClick={handleQuickApply}
            disabled={applying}
            className="px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 rounded-lg shadow-sm transition-colors"
          >
            {applying ? 'Submitting...' : 'Apply via NavaSetu'}
          </button>
        )}
      </div>
      {msg && <p className="text-[11px] text-blue-700 mt-2 font-medium">{msg}</p>}
    </div>
  );
};
