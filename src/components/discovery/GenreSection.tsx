import React from 'react';
import { GENRES_LIST } from '../../data/manhwaData';
import { useApp } from '../../context/AppContext';
import { Layers, ArrowRight } from 'lucide-react';

export const GenreSection: React.FC = () => {
  const { navigate } = useApp();

  const handleGenreClick = (genreName: string) => {
    navigate(`/genres/${genreName.toLowerCase().replace(/\s+/g, '-')}`);
  };

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between border-b border-[#E3E0D9] pb-3">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-[#D95743]" />
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#181817]">
            Browse by Genre
          </h2>
        </div>
        <button
          onClick={() => navigate('/genres')}
          className="text-xs font-semibold uppercase tracking-wider text-[#6B6A66] hover:text-[#181817] flex items-center gap-1 transition-colors cursor-pointer"
        >
          <span>All Genres</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
        {GENRES_LIST.map((g) => (
          <button
            key={g.name}
            onClick={() => handleGenreClick(g.name)}
            className="group p-3 rounded-[6px] bg-white border border-[#E3E0D9] hover:border-[#181817] hover:bg-[#FBFBFA] transition-all text-left flex flex-col justify-between h-20 cursor-pointer select-none"
          >
            <span className="text-xs font-bold text-[#181817] group-hover:text-[#D95743] transition-colors leading-tight">
              {g.name}
            </span>
            <span className="text-[11px] font-mono text-[#92908A] group-hover:text-[#6B6A66]">
              {g.count} titles
            </span>
          </button>
        ))}
      </div>
    </section>
  );
};
