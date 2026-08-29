import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Genre } from '../types';
import { GENRES_LIST } from '../data/manhwaData';
import { Clock, BookOpen } from 'lucide-react';

export const LatestPage: React.FC = () => {
  const { seriesList, navigate } = useApp();
  const [selectedGenre, setSelectedGenre] = useState<string>('All');

  const filtered = seriesList.filter((s) => {
    if (selectedGenre === 'All') return true;
    return s.genres.includes(selectedGenre as Genre);
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#E3E0D9]">
        <div>
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#D95743]" />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#181817] tracking-tight">
              Latest Releases
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-[#6B6A66] mt-1">
            Real-time serialization feed updated as chapters go live.
          </p>
        </div>

        {/* Genre Pill Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <button
            onClick={() => setSelectedGenre('All')}
            className={`px-3 py-1 text-xs font-semibold rounded-xs transition-colors whitespace-nowrap cursor-pointer ${
              selectedGenre === 'All'
                ? 'bg-[#181817] text-white'
                : 'bg-[#EFEDE8] text-[#6B6A66] hover:text-[#181817]'
            }`}
          >
            All
          </button>
          {GENRES_LIST.slice(0, 8).map((g) => (
            <button
              key={g.name}
              onClick={() => setSelectedGenre(g.name)}
              className={`px-3 py-1 text-xs font-semibold rounded-xs transition-colors whitespace-nowrap cursor-pointer ${
                selectedGenre === g.name
                  ? 'bg-[#181817] text-white'
                  : 'bg-[#EFEDE8] text-[#6B6A66] hover:text-[#181817]'
              }`}
            >
              {g.name}
            </button>
          ))}
        </div>
      </div>

      {/* Chronological List of Updates */}
      <div className="bg-white border border-[#E3E0D9] rounded-[8px] divide-y divide-[#EFEDE8] overflow-hidden">
        {filtered.map((series) => (
          <div
            key={series.id}
            onClick={() => navigate(`/series/${series.slug}`)}
            className="group flex flex-col sm:flex-row sm:items-center justify-between p-4 hover:bg-[#FBFBFA] transition-colors cursor-pointer gap-3"
          >
            {/* Left: Thumbnail & Series Info */}
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="relative w-14 h-18 shrink-0 overflow-hidden rounded-[4px] bg-[#EFEDE8] border border-[#E3E0D9]">
                <img
                  src={series.coverUrl}
                  alt={series.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  loading="lazy"
                />
              </div>

              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#92908A]">
                    {series.genres.join(' · ')}
                  </span>
                  <span className="text-[10px] text-[#92908A] font-mono">
                    Every {series.releaseSchedule}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-[#181817] truncate group-hover:text-[#D95743] transition-colors">
                  {series.title}
                </h3>
                <p className="text-xs text-[#6B6A66]">
                  By {series.author} · Art by {series.artist}
                </p>
              </div>
            </div>

            {/* Right: Latest Chapter badge & read button */}
            <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#EFEDE8]">
              <div className="text-left sm:text-right">
                <p className="text-xs font-bold text-[#181817]">
                  Chapter {series.latestChapter}
                </p>
                <p className="text-[11px] font-medium text-[#D95743]">
                  {series.latestChapterDate}
                </p>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/read/${series.slug}/${series.latestChapter}`);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#181817] hover:bg-[#D95743] text-white text-xs font-semibold uppercase tracking-wide rounded-xs transition-colors cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Read</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
