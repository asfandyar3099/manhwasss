import React from 'react';

export const CardSkeleton: React.FC = () => (
  <div className="flex flex-col space-y-2 animate-pulse">
    <div className="w-full aspect-[3/4] bg-[#EFEDE8] rounded-[8px] border border-[#E3E0D9]" />
    <div className="h-4 bg-[#EFEDE8] rounded w-3/4" />
    <div className="h-3 bg-[#EFEDE8] rounded w-1/2" />
  </div>
);

export const RowSkeleton: React.FC = () => (
  <div className="flex items-center justify-between p-3 border-b border-[#E3E0D9] animate-pulse">
    <div className="flex items-center space-x-3">
      <div className="w-10 h-14 bg-[#EFEDE8] rounded" />
      <div className="space-y-1.5">
        <div className="h-4 bg-[#EFEDE8] rounded w-48" />
        <div className="h-3 bg-[#EFEDE8] rounded w-24" />
      </div>
    </div>
    <div className="h-4 bg-[#EFEDE8] rounded w-16" />
  </div>
);

export const ReaderSkeleton: React.FC = () => (
  <div className="w-full max-w-3xl mx-auto space-y-4 py-8 px-4 animate-pulse">
    <div className="w-full h-[600px] bg-[#1B1B1B] rounded" />
    <div className="w-full h-[600px] bg-[#1B1B1B] rounded" />
  </div>
);
