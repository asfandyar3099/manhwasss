import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SeriesCard } from '../components/series/SeriesCard';
import { Flame, Star } from 'lucide-react';
import { Genre } from '../types';
import { GENRES_LIST } from '../data/manhwaData';

export const PopularPage: React.FC = () => {
  const { seriesList } = useApp();
  const [selectedGenre, setSelectedGenre] = useState<string>('All');
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'all'>('week');

  const filtered = seriesList
    .filter((s) => {
      if (selectedGenre === 'All') return true;
      return s.genres.includes(selectedGenre as Genre);
    })
    .sort((a, b) => {
      if (timeRange === 'all') return parseInt(b.viewCount) - parseInt(a.viewCount);
      return b.popularityScore - a.popularityScore;
    });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#E3E0D9]">
        <div>
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-[#D95743]" />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#181817] tracking-tight">
              Popular Series
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-[#6B6A66] mt-1">
            Most read, bookmarked, and acclaimed serializations.
          </p>
        </div>

        {/* Time range selector */}
        <div className="flex items-center gap-1 bg-white p-1 rounded-sm border border-[#E3E0D9]">
          {(['week', 'month', 'all'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTimeRange(t)}
              className={`px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-xs transition-colors cursor-pointer ${
                timeRange === t
                  ? 'bg-[#181817] text-white'
                  : 'text-[#6B6A66] hover:text-[#181817]'
              }`}
            >
              {t === 'week' ? 'This Week' : t === 'month' ? 'This Month' : 'All Time'}
            </button>
          ))}
        </div>
      </div>

      {/* Genre Filter Row */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => setSelectedGenre('All')}
          className={`px-3 py-1 text-xs font-medium rounded-xs transition-colors whitespace-nowrap cursor-pointer ${
            selectedGenre === 'All'
              ? 'bg-[#181817] text-white'
              : 'bg-[#EFEDE8] text-[#6B6A66] hover:text-[#181817]'
          }`}
        >
          All Genres
        </button>
        {GENRES_LIST.map((g) => (
          <button
            key={g.name}
            onClick={() => setSelectedGenre(g.name)}
            className={`px-3 py-1 text-xs font-medium rounded-xs transition-colors whitespace-nowrap cursor-pointer ${
              selectedGenre === g.name
                ? 'bg-[#181817] text-white'
                : 'bg-[#EFEDE8] text-[#6B6A66] hover:text-[#181817]'
            }`}
          >
            {g.name}
          </button>
        ))}
      </div>

      {/* Grid of Popular Series */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 sm:gap-4">
        {filtered.map((series) => (
          <SeriesCard key={series.id} series={series} />
        ))}
      </div>
    </div>
  );
};
