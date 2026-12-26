import React from 'react';

export const LoadingSpinner: React.FC<{ label?: string }> = ({ label = "Loading NavaSetu Portal..." }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 min-h-[300px]">
      <div className="relative">
        <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-blue-600 animate-spin"></div>
        <div className="w-6 h-6 rounded-full border-2 border-slate-200 border-t-blue-400 animate-spin absolute top-3 left-3"></div>
      </div>
      <p className="mt-4 text-xs font-semibold text-slate-500 animate-pulse">{label}</p>
    </div>
  );
};
