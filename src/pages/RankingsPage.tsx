import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Trophy, Star, ArrowUp, ArrowDown, Minus, Sparkles, BookOpen } from 'lucide-react';
import { ManhwaSeries } from '../types';

export const RankingsPage: React.FC = () => {
  const { seriesList, navigate } = useApp();
  const [timeframe, setTimeframe] = useState<'today' | 'week' | 'month' | 'all'>('week');

  // Sorted list for rankings
  const rankedList = [...seriesList].sort((a, b) => a.rank - b.rank);
  const top3 = rankedList.slice(0, 3);
  const rest = rankedList.slice(3, 20);

  const renderMovement = (series: ManhwaSeries) => {
    const { type, count } = series.rankingMovement;
    if (type === 'up') {
      return (
        <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-emerald-600">
          <ArrowUp className="w-3 h-3" />
          <span>{count || 1}</span>
        </span>
      );
    }
    if (type === 'down') {
      return (
        <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-rose-600">
          <ArrowDown className="w-3 h-3" />
          <span>{count || 1}</span>
        </span>
      );
    }
    if (type === 'new') {
      return (
        <span className="px-1.5 py-0.2 text-[9px] font-bold uppercase tracking-wider bg-[#D95743] text-white rounded-xs">
          NEW
        </span>
      );
    }
    return (
      <span className="text-[#92908A]">
        <Minus className="w-3 h-3" />
      </span>
    );
  };

  return (
    <div className="space-y-8">
      {/* Header & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#E3E0D9]">
        <div>
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-[#D95743]" />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#181817] tracking-tight">
              Platform Rankings
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-[#6B6A66] mt-1">
            Top serialized manhwa ranked by readership activity, reader ratings, and engagement.
          </p>
        </div>

        {/* Timeframe Tabs */}
        <div className="flex items-center gap-1 bg-white p-1 rounded-sm border border-[#E3E0D9]">
          {(['today', 'week', 'month', 'all'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTimeframe(t)}
              className={`px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-xs transition-colors cursor-pointer ${
                timeframe === t
                  ? 'bg-[#181817] text-white'
                  : 'text-[#6B6A66] hover:text-[#181817]'
              }`}
            >
              {t === 'today' ? 'Today' : t === 'week' ? 'This Week' : t === 'month' ? 'This Month' : 'All Time'}
            </button>
          ))}
        </div>
      </div>

      {/* TOP 3 EDITORIAL PRESENTATION */}
      <div className="space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#92908A]">
          Top Tier Spotlight (Ranks 01 – 03)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {top3.map((series, idx) => {
            const rank = idx + 1;
            const rankBadgeColor =
              rank === 1 ? 'bg-[#D95743] text-white' : rank === 2 ? 'bg-[#181817] text-white' : 'bg-[#6B6A66] text-white';

            return (
              <div
                key={series.id}
                onClick={() => navigate(`/series/${series.slug}`)}
                className="group relative p-4 bg-white border border-[#E3E0D9] rounded-[3px] hover:border-[#181817] transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className={`px-2 py-0.5 text-xs font-mono font-bold tracking-widest rounded-[2px] ${rankBadgeColor}`}>
                      0{rank}
                    </span>
                    <div className="flex items-center gap-1">
                      {renderMovement(series)}
                    </div>
                  </div>

                  <div className="relative aspect-[16/10] overflow-hidden rounded-[2px] bg-[#EFEDE8] mb-3">
                    <img
                      src={series.bannerUrl || series.coverUrl}
                      alt={series.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#92908A]">
                    {series.genres.join(' · ')}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-[#181817] leading-snug group-hover:text-[#D95743] transition-colors mt-0.5">
                    {series.title}
                  </h3>
                  <p className="text-xs text-[#6B6A66] line-clamp-2 mt-1 leading-relaxed">
                    {series.synopsis}
                  </p>
                </div>

                <div className="pt-3 mt-3.5 border-t border-[#EFEDE8] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 text-[#181817] font-semibold">
                    <Star className="w-3.5 h-3.5 fill-[#D95743] text-[#D95743]" />
                    <span>{series.rating.toFixed(2)}</span>
                    <span className="text-[11px] text-[#92908A] font-normal font-mono">({series.viewCount} reads)</span>
                  </div>
                  <span className="font-semibold text-[#D95743]">
                    Ch. {series.latestChapter} →
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RANKS 4 TO 20 LIST */}
      <div className="space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#92908A]">
          Leaderboard (Ranks 04 – 20)
        </h2>

        <div className="bg-white border border-[#E3E0D9] rounded-[3px] divide-y divide-[#EFEDE8] overflow-hidden">
          {rest.map((series, idx) => {
            const rank = idx + 4;

            return (
              <div
                key={series.id}
                onClick={() => navigate(`/series/${series.slug}`)}
                className="group flex items-center justify-between p-3 sm:px-4 hover:bg-[#FBFBFA] transition-colors cursor-pointer gap-3"
              >
                {/* Left: Rank + Movement + Cover + Title */}
                <div className="flex items-center gap-3 min-w-0">
                  {/* Rank number & movement */}
                  <div className="w-9 sm:w-11 text-center shrink-0">
                    <span className="text-base sm:text-lg font-mono font-bold text-[#181817] group-hover:text-[#D95743] transition-colors">
                      {rank < 10 ? `0${rank}` : rank}
                    </span>
                    <div className="flex justify-center mt-0.5">
                      {renderMovement(series)}
                    </div>
                  </div>

                  {/* Thumbnail */}
                  <div className="relative w-10 h-14 sm:w-11 sm:h-15 shrink-0 rounded-[2px] overflow-hidden bg-[#EFEDE8] border border-[#E3E0D9]">
                    <img
                      src={series.coverUrl}
                      alt={series.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      loading="lazy"
                    />
                  </div>

                  {/* Text */}
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#92908A]">
                      {series.genres[0]} · {series.status}
                    </span>
                    <h3 className="text-xs sm:text-sm font-bold text-[#181817] truncate group-hover:text-[#D95743] transition-colors">
                      {series.title}
                    </h3>
                    <p className="text-xs text-[#6B6A66] truncate hidden sm:block">
                      {series.author} · {series.totalChapters} chapters
                    </p>
                  </div>
                </div>

                {/* Right: Rating, Popularity score, CTA */}
                <div className="flex items-center gap-4 sm:gap-6 shrink-0">
                  <div className="text-right">
                    <div className="flex items-center justify-end gap-1 text-xs font-bold text-[#181817]">
                      <Star className="w-3.5 h-3.5 fill-[#D95743] text-[#D95743]" />
                      <span>{series.rating.toFixed(2)}</span>
                    </div>
                    <span className="text-[11px] font-mono text-[#92908A]">
                      {series.viewCount} reads
                    </span>
                  </div>

                  <span className="hidden sm:inline-block text-xs font-semibold text-[#6B6A66] group-hover:text-[#181817]">
                    Read →
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
