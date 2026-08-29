import React from 'react';
import { ManhwaSeries } from '../../types';
import { useApp } from '../../context/AppContext';
import { ArrowRight, Star, TrendingUp } from 'lucide-react';

interface TrendingSectionProps {
  seriesList: ManhwaSeries[];
}

export const TrendingSection: React.FC<TrendingSectionProps> = ({ seriesList }) => {
  const { navigate } = useApp();
  const trendingSeries = seriesList.slice(0, 5);

  return (
    <section className="space-y-3.5">
      <div className="flex items-end justify-between border-b border-[#E3E0D9] pb-2.5">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-[#D95743]" />
          <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#181817]">
            Trending Serializations
          </h2>
        </div>
        <button
          onClick={() => navigate('/rankings')}
          className="text-xs font-semibold uppercase tracking-wider text-[#6B6A66] hover:text-[#181817] flex items-center gap-1 transition-colors cursor-pointer"
        >
          <span>Full Leaderboard</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Grid of 5 items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {trendingSeries.map((series, idx) => {
          const rank = idx + 1;
          return (
            <div
              key={series.id}
              onClick={() => navigate(`/series/${series.slug}`)}
              className="group relative flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2.5 p-2.5 rounded-[3px] bg-white border border-[#E3E0D9] hover:border-[#181817] transition-all cursor-pointer select-none"
            >
              {/* Cover with Rank Overlay */}
              <div className="relative w-16 sm:w-full aspect-[3/4] shrink-0 overflow-hidden rounded-[2px] bg-[#EFEDE8]">
                <img
                  src={series.coverUrl}
                  alt={series.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-103"
                  loading="lazy"
                />
                {/* Clean Rank Badge */}
                <div className={`absolute top-1.5 left-1.5 px-1.5 py-0.5 text-[10px] font-mono font-black tracking-widest text-white rounded-[2px] ${
                  rank === 1 ? 'bg-[#D95743]' : rank <= 3 ? 'bg-[#181817]' : 'bg-[#6B6A66]'
                }`}>
                  0{rank}
                </div>
              </div>

              {/* Text metadata */}
              <div className="flex-1 min-w-0 w-full">
                <div className="flex items-center justify-between gap-1 text-[10px] text-[#6B6A66]">
                  <span className="font-bold uppercase tracking-wider text-[#92908A]">
                    {series.genres[0]}
                  </span>
                  <div className="flex items-center gap-0.5 text-[#181817] font-semibold">
                    <Star className="w-3 h-3 fill-[#D95743] text-[#D95743]" />
                    <span>{series.rating.toFixed(2)}</span>
                  </div>
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-[#181817] mt-0.5 truncate group-hover:text-[#D95743] transition-colors leading-snug">
                  {series.title}
                </h3>
                <div className="flex items-center justify-between text-[11px] text-[#92908A] mt-1 font-mono">
                  <span>Ch. {series.latestChapter}</span>
                  <span>{series.viewCount} views</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

