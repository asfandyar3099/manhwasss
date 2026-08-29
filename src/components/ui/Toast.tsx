import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2 } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toast } = useApp();

  if (!toast) return null;

  return (
    <div className="fixed bottom-20 md:bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-2.5 bg-[#181817] text-[#F7F6F2] text-xs font-medium tracking-wide shadow-lg rounded-sm border border-[#333330] animate-in fade-in slide-in-from-bottom-2 duration-200">
      <CheckCircle2 className="w-4 h-4 text-[#D95743]" />
      <span>{toast}</span>
    </div>
  );
};
