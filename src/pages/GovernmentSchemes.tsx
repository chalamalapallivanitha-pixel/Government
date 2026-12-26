import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Compass, Filter, Search, ShieldCheck } from 'lucide-react';
import { SchemeCard } from '../components/SchemeCard';
import { SearchBar } from '../components/SearchBar';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { api } from '../services/api';
import { GovernmentScheme } from '../types';

const CATEGORIES = [
  'All',
  'Agriculture & Farmers Welfare',
  'Housing & Urban Development',
  'Skill Development & Artisans',
  'Energy & Sustainability',
  'Healthcare & Social Security',
  'Rural Livelihoods & Women Empowerment'
];

export const GovernmentSchemes: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [schemes, setSchemes] = useState<GovernmentScheme[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const initialSearch = searchParams.get('search') || '';
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const fetchSchemes = async () => {
    setLoading(true);
    try {
      const data = await api.getSchemes({
        category: selectedCategory !== 'All' ? selectedCategory : undefined,
        search: searchQuery.trim() !== '' ? searchQuery : undefined
      });
      setSchemes(data.schemes);
    } catch (err) {
      console.error('Failed to load schemes:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchemes();
  }, [selectedCategory, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900">Government Schemes Directory</h1>
            <p className="text-xs text-slate-500">Discover verified central & state welfare programs across India</p>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search scheme name, department, or benefits..."
            />
          </div>

          <div>
            <div className="relative">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-slate-200 focus:border-blue-500 rounded-xl text-slate-800 text-sm outline-none transition-colors appearance-none cursor-pointer shadow-sm"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>Category: {cat}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Grid List */}
      {loading ? (
        <LoadingSpinner label="Loading Verified Government Schemes..." />
      ) : schemes.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-500 text-sm shadow-sm">
          No schemes match your filter query. Try resetting your search terms.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {schemes.map(s => (
            <SchemeCard key={s.id} scheme={s} onApplySuccess={fetchSchemes} />
          ))}
        </div>
      )}
    </div>
  );
};
