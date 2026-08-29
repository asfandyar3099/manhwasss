import React from 'react';
import { useApp } from '../context/AppContext';
import { Compass, ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  const { navigate } = useApp();

  return (
    <div className="py-24 px-4 text-center flex flex-col items-center justify-center max-w-md mx-auto">
      <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D95743] mb-2">
        404 Error
      </span>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#181817] tracking-tight mb-2">
        This page wandered off.
      </h1>
      <p className="text-sm text-[#6B6A66] mb-8 leading-relaxed">
        The serialized story or directory you're looking for might have been moved, renamed, or is temporarily unavailable.
      </p>
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase bg-[#181817] text-[#F7F6F2] hover:bg-[#232321] transition-colors rounded-xs cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </button>
        <button
          onClick={() => navigate('/browse')}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-wider uppercase border border-[#E3E0D9] text-[#181817] hover:border-[#181817] transition-colors rounded-xs cursor-pointer"
        >
          <Compass className="w-3.5 h-3.5" />
          <span>Browse Catalog</span>
        </button>
      </div>
    </div>
  );
};
