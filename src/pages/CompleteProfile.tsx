import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { ProfileForm } from '../components/ProfileForm';
import { useAuth } from '../context/AuthContext';
import { UserProfile } from '../types';

export const CompleteProfile: React.FC = () => {
  const { profile, saveProfile } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleProfileSubmit = async (formData: Partial<UserProfile>) => {
    setIsSubmitting(true);
    try {
      await saveProfile(formData);
      // Brief pause then navigate to dashboard to see results
      setTimeout(() => {
        navigate('/dashboard');
      }, 1200);
    } catch (err) {
      console.error('Profile save error:', err);
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-4rem)] bg-slate-50">
      <Sidebar />

      <main className="flex-1 p-4 sm:p-8 max-w-4xl mx-auto space-y-6">
        <ProfileForm
          initialProfile={profile}
          onSubmit={handleProfileSubmit}
          isSubmitting={isSubmitting}
        />
      </main>
    </div>
  );
};
