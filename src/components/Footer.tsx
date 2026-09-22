import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, ExternalLink, Mail, Phone, MapPin, Award } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white text-slate-600 border-t border-slate-200 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1 */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <Shield className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">Nava<span className="text-blue-600">Setu</span></span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              AI-Powered Government Scheme Discovery, Eligibility Prediction, and Citizen Application Portal. Bridging the gap between welfare schemes and citizens across India.
            </p>
            <div className="flex items-center space-x-2 text-xs text-blue-800 bg-blue-50 p-2.5 rounded-lg border border-blue-100">
              <Award className="w-4 h-4 text-blue-600 shrink-0" />
              <span className="font-medium">Official Full-Stack Academic Project Architecture</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="text-slate-900 font-semibold mb-3 text-sm">Portal Services</h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/schemes" className="hover:text-blue-600 transition-colors">Government Welfare Schemes</Link>
              </li>
              <li>
                <Link to="/scholarships" className="hover:text-blue-600 transition-colors">Student & Higher Education Scholarships</Link>
              </li>
              <li>
                <Link to="/loans" className="hover:text-blue-600 transition-colors">Business, Agri & Education Loans</Link>
              </li>
              <li>
                <Link to="/complete-profile" className="hover:text-blue-600 transition-colors">Check My Eligibility Profile</Link>
              </li>
              <li>
                <Link to="/chatbot" className="hover:text-blue-600 transition-colors">NavaSetu AI Chatbot Assistant</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Official Portals */}
          <div>
            <h3 className="text-slate-900 font-semibold mb-3 text-sm">National Reference Links</h3>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="https://www.myscheme.gov.in" target="_blank" rel="noreferrer" className="hover:text-blue-600 flex items-center space-x-1">
                  <span>MyScheme National Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://scholarships.gov.in" target="_blank" rel="noreferrer" className="hover:text-blue-600 flex items-center space-x-1">
                  <span>National Scholarship Portal (NSP)</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://dbtbharat.gov.in" target="_blank" rel="noreferrer" className="hover:text-blue-600 flex items-center space-x-1">
                  <span>Direct Benefit Transfer Bharat</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://india.gov.in" target="_blank" rel="noreferrer" className="hover:text-blue-600 flex items-center space-x-1">
                  <span>National Portal of India</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h3 className="text-slate-900 font-semibold mb-3 text-sm">Citizen Support Hub</h3>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                <span>NavaSetu Tech Innovation Cell, India</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                <span>support@navasetu.gov.in</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Toll Free Helpline: 1800-11-2026</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 space-y-2 sm:space-y-0">
          <p>© {new Date().getFullYear()} NavaSetu. Built for Citizen Welfare & Academic Innovation.</p>
          <div className="flex space-x-4">
            <Link to="/about" className="hover:underline">About Project</Link>
            <span className="text-slate-300">•</span>
            <span>Privacy Policy</span>
            <span className="text-slate-300">•</span>
            <span>Accessibility Guidelines</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
