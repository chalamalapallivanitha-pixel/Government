import React, { useState, useEffect } from 'react';
import { Banknote } from 'lucide-react';
import { LoanCard } from '../components/LoanCard';
import { SearchBar } from '../components/SearchBar';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { api } from '../services/api';
import { LoanScheme } from '../types';

export const GovernmentLoans: React.FC = () => {
  const [loans, setLoans] = useState<LoanScheme[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchLoans = async () => {
    setLoading(true);
    try {
      const data = await api.getLoans({
        search: searchQuery.trim() !== '' ? searchQuery : undefined
      });
      setLoans(data.loans);
    } catch (err) {
      console.error('Failed to load loans:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLoans();
  }, [searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
            <Banknote className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900">Government Backed Loan Programs</h1>
            <p className="text-xs text-slate-500">MUDRA micro-business loans, PM Vidya Lakshmi education credit & Stand-Up India</p>
          </div>
        </div>

        <div className="mt-6 max-w-xl">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search loans by occupation, MUDRA, education credit..."
          />
        </div>
      </div>

      {loading ? (
        <LoadingSpinner label="Querying Government Credit Schemes..." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loans.map(l => (
            <LoanCard key={l.id} loan={l} onApplySuccess={fetchLoans} />
          ))}
        </div>
      )}
    </div>
  );
};
