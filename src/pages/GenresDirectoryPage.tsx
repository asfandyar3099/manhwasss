import React from 'react';
import { GENRES_LIST } from '../data/manhwaData';
import { useApp } from '../context/AppContext';
import { Layers, ArrowRight } from 'lucide-react';

export const GenresDirectoryPage: React.FC = () => {
  const { navigate, getSeriesBySlug } = useApp();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="pb-4 border-b border-[#E3E0D9]">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-[#D95743]" />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#181817] tracking-tight">
            Genre Directory
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-[#6B6A66] mt-1">
          Browse comprehensive editorial categories and curated genre indexes.
        </p>
      </div>

      {/* Grid of all 16 genres with representative artwork preview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {GENRES_LIST.map((g) => {
          const featured = getSeriesBySlug(g.featuredSlug);

          return (
            <div
              key={g.name}
              onClick={() => navigate(`/genres/${g.name.toLowerCase().replace(/\s+/g, '-')}`)}
              className="group relative p-4 rounded-[8px] bg-white border border-[#E3E0D9] hover:border-[#181817] hover:shadow-xs transition-all cursor-pointer flex flex-col justify-between h-48 overflow-hidden"
            >
              {/* Subtle background cover hint */}
              {featured && (
                <div className="absolute top-0 right-0 w-28 h-full opacity-15 overflow-hidden pointer-events-none">
                  <img
                    src={featured.coverUrl}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
                </div>
              )}

              <div className="relative z-10 space-y-1.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-[#181817] group-hover:text-[#D95743] transition-colors">
                    {g.name}
                  </h3>
                  <span className="text-xs font-mono font-medium text-[#92908A]">
                    {g.count} titles
                  </span>
                </div>
                <p className="text-xs text-[#6B6A66] leading-relaxed line-clamp-2">
                  {g.description}
                </p>
              </div>

              <div className="relative z-10 pt-2 flex items-center justify-between border-t border-[#EFEDE8] text-xs font-semibold text-[#6B6A66] group-hover:text-[#181817]">
                <span>Explore Genre</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
