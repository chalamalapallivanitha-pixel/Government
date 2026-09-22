import React, { useState, useEffect } from 'react';
import { Award, Search } from 'lucide-react';
import { ScholarshipCard } from '../components/ScholarshipCard';
import { SearchBar } from '../components/SearchBar';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { api } from '../services/api';
import { Scholarship } from '../types';

export const Scholarships: React.FC = () => {
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchScholarships = async () => {
    setLoading(true);
    try {
      const data = await api.getScholarships({
        search: searchQuery.trim() !== '' ? searchQuery : undefined
      });
      setScholarships(data.scholarships);
    } catch (err) {
      console.error('Failed to load scholarships:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchScholarships();
  }, [searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900">Student & Academic Scholarships</h1>
            <p className="text-xs text-slate-500">Higher education, post-matric grants, and overseas research fellowships</p>
          </div>
        </div>

        <div className="mt-6 max-w-xl">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by degree level, SC/ST grant, technical degree..."
          />
        </div>
      </div>

      {loading ? (
        <LoadingSpinner label="Fetching National Scholarship Portal Datasets..." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scholarships.map(sc => (
            <ScholarshipCard key={sc.id} scholarship={sc} onApplySuccess={fetchScholarships} />
          ))}
        </div>
      )}
    </div>
  );
};
