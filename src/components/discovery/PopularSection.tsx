import React, { useState } from 'react';
import { ManhwaSeries, Genre } from '../../types';
import { SeriesCard } from '../series/SeriesCard';
import { Flame, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface PopularSectionProps {
  seriesList: ManhwaSeries[];
}

export const PopularSection: React.FC<PopularSectionProps> = ({ seriesList }) => {
  const { navigate } = useApp();
  const [selectedGenre, setSelectedGenre] = useState<string>('All');

  const tabs: ('All' | Genre)[] = ['All', 'Action', 'Romance', 'Fantasy', 'Drama'];

  const filteredSeries = seriesList
    .filter((s) => {
      if (selectedGenre === 'All') return true;
      return s.genres.includes(selectedGenre as Genre);
    })
    .slice(0, 6);

  return (
    <section className="space-y-4">
      {/* Header & Tabs Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#E3E0D9] pb-3">
        <div className="flex items-center gap-2">
          <Flame className="w-5 h-5 text-[#D95743]" />
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#181817]">
            Popular This Week
          </h2>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedGenre(tab)}
              className={`px-3 py-1 text-xs font-semibold tracking-wide uppercase rounded-xs transition-colors whitespace-nowrap cursor-pointer ${
                selectedGenre === tab
                  ? 'bg-[#181817] text-[#F7F6F2]'
                  : 'text-[#6B6A66] hover:text-[#181817] hover:bg-[#EFEDE8]'
              }`}
            >
              {tab}
            </button>
          ))}
          <button
            onClick={() => navigate('/popular')}
            className="text-xs font-semibold uppercase tracking-wider text-[#6B6A66] hover:text-[#181817] flex items-center gap-1 pl-2 transition-colors cursor-pointer"
          >
            <span>All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Grid of cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
        {filteredSeries.map((series) => (
          <SeriesCard key={series.id} series={series} />
        ))}
      </div>
    </section>
  );
};
