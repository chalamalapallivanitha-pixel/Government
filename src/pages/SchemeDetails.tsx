import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Compass, FileText, CheckCircle2, ArrowLeft, ExternalLink, ShieldCheck, Building2, AlertCircle, Volume2, Mic } from 'lucide-react';
import { api } from '../services/api';
import { GovernmentScheme } from '../types';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export const SchemeDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { language, speakText, startListening, isListening } = useLanguage();
  const navigate = useNavigate();

  const [scheme, setScheme] = useState<GovernmentScheme | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [applying, setApplying] = useState<boolean>(false);
  const [applied, setApplied] = useState<boolean>(false);
  const [msg, setMsg] = useState<string>('');

  useEffect(() => {
    const fetchDetails = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const data = await api.getSchemeById(id);
        setScheme(data.scheme);

        // Automatic voice guidance for scheme details
        const guideText = language === 'te'
          ? `మీరు ${data.scheme.scheme_name} వివరాలు చూస్తున్నారు. ఈ పథకం ద్వారా లభించే లబ్ధి: ${data.scheme.benefits}. దరఖాస్తు చేసుకోవడానికి 'Apply Direct via NavaSetu' బటన్ నొక్కండి.`
          : `You are viewing details for ${data.scheme.scheme_name}. Benefits include: ${data.scheme.benefits}. Click 'Apply Direct via NavaSetu' to submit your application.`;
        
        setTimeout(() => {
          speakText(guideText);
        }, 500);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch scheme details.');
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  const playVoiceGuide = () => {
    if (!scheme) return;
    const guideText = language === 'te'
      ? `మీరు ${scheme.scheme_name} పథకం వివరాలు చూస్తున్నారు. లబ్ధి: ${scheme.benefits}. దరఖాస్తు చేసుకోవడానికి 'Apply Direct' బటన్ నొక్కండి.`
      : `You are viewing ${scheme.scheme_name}. Benefits: ${scheme.benefits}. Click 'Apply Direct' to submit your application.`;
    speakText(guideText);
  };

  const handleApply = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (!scheme) return;

    setApplying(true);
    try {
      await api.submitApplication({
        item_id: scheme.id,
        type: 'scheme',
        title: scheme.scheme_name,
        category: scheme.category
      });
      setApplied(true);
      const confirmMsg = language === 'te'
        ? `అభినందనలు! ${scheme.scheme_name} కోసం మీ దరఖాస్తు విజయవంతంగా నమోదు చేయబడింది! మీ అప్లికేషన్ స్థితిని మై అప్లికేషన్స్ పేజీలో చూడవచ్చు.`
        : `Congratulations! Your application for ${scheme.scheme_name} has been submitted successfully! You can track status in My Applications.`;

      setMsg(confirmMsg);
      speakText(confirmMsg);
    } catch (err: any) {
      const errMsg = err.message || (language === 'te' ? 'ఇప్పటికే అప్లై చేసారు లేదా సమర్పణలో సమస్య.' : 'Already applied or submission error.');
      setMsg(errMsg);
      speakText(errMsg);
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <LoadingSpinner label="Retrieving Scheme Document Files..." />;
  if (error || !scheme) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900">Scheme Not Found</h2>
        <p className="text-xs text-slate-500">{error || 'The requested scheme could not be located.'}</p>
        <Link to="/schemes" className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-semibold">
          Return to Schemes Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex items-center justify-between">
        <Link to="/schemes" className="inline-flex items-center space-x-2 text-xs font-semibold text-slate-500 hover:text-slate-900">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Schemes</span>
        </Link>

        <button
          onClick={playVoiceGuide}
          className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 rounded-lg text-xs font-bold transition-colors"
        >
          <Volume2 className="w-4 h-4 text-blue-600 animate-pulse" />
          <span>{language === 'te' ? 'వాయిస్ గైడెన్స్ వినండి' : 'Listen Voice Guide'}</span>
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm space-y-8">
        {/* Header */}
        <div className="space-y-4 pb-6 border-b border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 bg-blue-50 text-blue-700 border border-blue-100 rounded-md text-xs font-semibold">
              {scheme.category}
            </span>
            <span className="px-3 py-1 bg-slate-100 text-slate-700 border border-slate-200 rounded-md text-xs font-semibold">
              {scheme.state}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
            {scheme.scheme_name}
          </h1>

          {scheme.department && (
            <div className="flex items-center space-x-2 text-xs text-slate-500">
              <Building2 className="w-4 h-4 text-slate-400" />
              <span>Ministry / Department: <strong className="text-slate-700">{scheme.department}</strong></span>
            </div>
          )}
        </div>

        {/* Benefits Box */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 space-y-2">
          <h3 className="text-sm font-bold text-emerald-900 flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span>Scheme Key Benefits</span>
          </h3>
          <p className="text-sm text-emerald-950 leading-relaxed font-medium">{scheme.benefits}</p>
        </div>

        {/* Scheme Objective & Description */}
        <div className="space-y-3">
          <h3 className="text-base font-bold text-slate-900">Objective & Overview</h3>
          <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">{scheme.description}</p>
        </div>

        {/* Eligibility Details */}
        <div className="space-y-3 pt-4 border-t border-slate-100">
          <h3 className="text-base font-bold text-slate-900">Detailed Eligibility Rules</h3>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 leading-relaxed space-y-2">
            <p>{scheme.eligibility}</p>
            {scheme.income_limit && (
              <p className="text-amber-700 font-semibold">
                • Max Income Threshold: Annual income up to ₹{scheme.income_limit.toLocaleString('en-IN')}
              </p>
            )}
          </div>
        </div>

        {/* Required Documents Checklist */}
        <div className="space-y-3 pt-4 border-t border-slate-100">
          <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
            <FileText className="w-5 h-5 text-blue-600" />
            <span>Required Verification Documents</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {scheme.required_documents.map((doc, idx) => (
              <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center space-x-3 text-xs text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{doc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Footer */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <a
            href={scheme.application_url}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center space-x-1.5"
          >
            <span>Visit Official Government Portal ({scheme.application_url})</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          {applied ? (
            <span className="text-sm font-bold text-emerald-700 flex items-center space-x-2 bg-emerald-50 p-3 rounded-xl border border-emerald-200">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>Application Submitted Successfully!</span>
            </span>
          ) : (
            <button
              onClick={handleApply}
              disabled={applying}
              className="w-full sm:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm shadow transition-colors"
            >
              {applying ? 'Submitting Application...' : 'Apply Direct via NavaSetu'}
            </button>
          )}
        </div>
        {msg && <p className="text-xs text-amber-700 font-medium text-center">{msg}</p>}
      </div>
    </div>
  );
};
