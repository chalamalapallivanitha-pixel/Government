import React from 'react';
import { Sparkles, ShieldCheck, CheckCircle2, Award, Banknote, Compass } from 'lucide-react';

interface RecommendationCardProps {
  score: number;
  totalEligible: number;
  highestCategory: string;
  completion: number;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({
  score,
  totalEligible,
  highestCategory,
  completion
}) => {
  return (
    <div className="bg-gradient-to-r from-blue-700 to-indigo-800 rounded-2xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full filter blur-2xl pointer-events-none"></div>

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-blue-100 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full w-fit mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>NavaSetu AI Eligibility Engine Output</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">Your Eligibility & Scheme Match Score</h2>
          <p className="text-xs sm:text-sm text-blue-100 mt-1">
            Based on your state, category, income limit, and current profile information.
          </p>
        </div>

        {/* Score Badge */}
        <div className="flex items-center space-x-4 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 shrink-0">
          <div className="relative flex items-center justify-center">
            <div className="w-16 h-16 rounded-full border-4 border-emerald-400 flex items-center justify-center font-black text-2xl text-white bg-emerald-600/30">
              {score}%
            </div>
          </div>
          <div>
            <span className="text-xs font-bold text-blue-200 block uppercase tracking-wider">Overall Match</span>
            <span className="text-sm font-bold text-white">
              {score >= 80 ? 'High Qualification' : score >= 50 ? 'Moderate Qualification' : 'Basic Match'}
            </span>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/20">
        <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-xl border border-white/20 flex items-center space-x-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center border border-emerald-400/30">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-blue-200 uppercase tracking-wider block font-semibold">Eligible Programs</span>
            <span className="text-base font-bold text-white">{totalEligible} Matched</span>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-xl border border-white/20 flex items-center space-x-3">
          <div className="w-9 h-9 rounded-lg bg-blue-500/20 text-blue-200 flex items-center justify-center border border-blue-400/30">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-blue-200 uppercase tracking-wider block font-semibold">Highest Opportunity</span>
            <span className="text-xs font-bold text-white truncate max-w-[140px] block">{highestCategory}</span>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-xl border border-white/20 flex items-center space-x-3">
          <div className="w-9 h-9 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center border border-amber-400/30">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-blue-200 uppercase tracking-wider block font-semibold">Profile Completion</span>
            <span className="text-base font-bold text-white">{completion}% Complete</span>
          </div>
        </div>
      </div>
    </div>
  );
};
