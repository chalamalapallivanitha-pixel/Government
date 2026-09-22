import React, { useState } from 'react';
import { Banknote, CheckCircle2, Percent, DollarSign } from 'lucide-react';
import { LoanScheme } from '../types';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

interface LoanCardProps {
  loan: LoanScheme;
  matchScore?: number;
  matchReasons?: string[];
  onApplySuccess?: () => void;
}

export const LoanCard: React.FC<LoanCardProps> = ({ loan, matchScore, matchReasons, onApplySuccess }) => {
  const { user } = useAuth();
  const { language, speakText } = useLanguage();
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  const [msg, setMsg] = useState('');

  const handleApply = async () => {
    if (!user) {
      alert('Please login to apply for government loans');
      return;
    }
    setApplying(true);
    try {
      await api.submitApplication({
        item_id: loan.id,
        type: 'loan',
        title: loan.loan_name,
        category: loan.occupation
      });
      setApplied(true);
      const successMsg = language === 'te'
        ? `మీ రుణం దరఖాస్తు ${loan.loan_name} కోసం విజయవంతంగా నమోదు కాబడింది!`
        : `Loan application for ${loan.loan_name} registered successfully!`;
      
      setMsg(successMsg);
      speakText(successMsg);

      if (onApplySuccess) onApplySuccess();
    } catch (err: any) {
      const errMsg = err.message || (language === 'te' ? 'ఇప్పటికే అప్లై చేసారు లేదా ఎర్రర్ వచ్చింది.' : 'Already applied or error.');
      setMsg(errMsg);
      speakText(errMsg);
    } finally {
      setApplying(false);
    }
  };

  return (
    <div className="bg-white border border-slate-200 hover:border-blue-300 rounded-xl p-5 shadow-sm hover:shadow transition-all flex flex-col justify-between group">
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <span className="px-2.5 py-1 text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-md flex items-center space-x-1">
            <Banknote className="w-3.5 h-3.5 text-indigo-600" />
            <span>{loan.occupation}</span>
          </span>
          {matchScore !== undefined && (
            <span className="px-2.5 py-1 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full">
              {matchScore}% Match
            </span>
          )}
        </div>

        <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
          {loan.loan_name}
        </h3>

        <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
          {loan.description}
        </p>

        <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
          {loan.interest_rate && (
            <div className="p-2 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-[10px] text-slate-500 block font-medium">Interest Rate</span>
              <span className="font-bold text-emerald-700">{loan.interest_rate}</span>
            </div>
          )}
          {loan.max_amount && (
            <div className="p-2 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-[10px] text-slate-500 block font-medium">Max Credit</span>
              <span className="font-bold text-blue-700">{loan.max_amount}</span>
            </div>
          )}
        </div>

        <div className="mt-3 text-[11px] text-slate-600">
          <span className="font-semibold text-slate-700">Target Eligibility:</span> {loan.eligibility}
        </div>

        {matchReasons && matchReasons.length > 0 && (
          <div className="mt-3 pt-2 border-t border-slate-100">
            <span className="text-[10px] uppercase tracking-wider text-blue-700 font-bold">Eligibility Match Reasons:</span>
            <ul className="mt-1 space-y-1 text-[11px] text-slate-700">
              {matchReasons.map((r, idx) => (
                <li key={idx} className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
        <a
          href={loan.application_url}
          target="_blank"
          rel="noreferrer"
          className="text-xs font-semibold text-slate-600 hover:text-blue-600"
        >
          Portal Link
        </a>

        {applied ? (
          <span className="text-xs font-semibold text-emerald-700 flex items-center space-x-1 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Applied</span>
          </span>
        ) : (
          <button
            onClick={handleApply}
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
