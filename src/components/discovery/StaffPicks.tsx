import React from 'react';
import { ManhwaSeries } from '../../types';
import { useApp } from '../../context/AppContext';
import { Sparkles, ArrowRight, BookOpen, Star } from 'lucide-react';

interface StaffPicksProps {
  seriesList: ManhwaSeries[];
}

export const StaffPicks: React.FC<StaffPicksProps> = ({ seriesList }) => {
  const { navigate } = useApp();
  const staffPicks = seriesList.filter((s) => s.isStaffPick).slice(0, 3);
  const primary = staffPicks[0] || seriesList[0];
  const companions = staffPicks.slice(1, 3);

  if (!primary) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between border-b border-[#E3E0D9] pb-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#D95743]" />
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#181817]">
              Worth Reading
            </h2>
          </div>
          <p className="text-xs text-[#6B6A66]">
            Curated highlights selected by the editorial desk.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Primary Editorial Feature (8 cols) */}
        <div
          onClick={() => navigate(`/series/${primary.slug}`)}
          className="lg:col-span-8 p-5 sm:p-6 rounded-[8px] bg-white border border-[#E3E0D9] hover:border-[#C8C5BD] hover:shadow-xs transition-all cursor-pointer flex flex-col sm:flex-row gap-5"
        >
          <div className="relative w-full sm:w-44 aspect-[3/4] shrink-0 overflow-hidden rounded-[6px] bg-[#EFEDE8]">
            <img
              src={primary.coverUrl}
              alt={primary.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
            <div className="absolute top-2 left-2 px-1.5 py-0.5 text-[10px] font-bold tracking-wider uppercase bg-[#181817] text-white rounded-xs">
              Staff Pick
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-[#6B6A66]">
                <span className="font-semibold uppercase tracking-wider text-[#181817]">
                  {primary.genres.join(' · ')}
                </span>
                <span>·</span>
                <div className="flex items-center gap-0.5 text-[#181817] font-medium">
                  <Star className="w-3 h-3 fill-[#D95743] text-[#D95743]" />
                  <span>{primary.rating.toFixed(2)}</span>
                </div>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-[#181817] leading-snug">
                {primary.title}
              </h3>

              {primary.editorialNote && (
                <blockquote className="text-xs text-[#181817] italic border-l-2 border-[#D95743] pl-2.5 py-0.5 my-1">
                  "{primary.editorialNote}"
                </blockquote>
              )}

              <p className="text-xs text-[#6B6A66] leading-relaxed line-clamp-3">
                {primary.synopsis}
              </p>
            </div>

            <div className="pt-4 mt-2 flex items-center justify-between border-t border-[#EFEDE8]">
              <span className="text-[11px] text-[#92908A]">
                {primary.author} · {primary.totalChapters} Chapters
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/read/${primary.slug}/1`);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#D95743] hover:text-[#B94736] transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Read Story</span>
              </button>
            </div>
          </div>
        </div>

        {/* Companions (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          {companions.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate(`/series/${item.slug}`)}
              className="flex-1 p-4 rounded-[8px] bg-white border border-[#E3E0D9] hover:border-[#C8C5BD] hover:shadow-xs transition-all cursor-pointer flex gap-3.5 items-center"
            >
              <div className="relative w-16 h-22 shrink-0 overflow-hidden rounded-[4px] bg-[#EFEDE8]">
                <img
                  src={item.coverUrl}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#92908A]">
                  {item.genres[0]}
                </span>
                <h4 className="text-sm font-semibold text-[#181817] truncate hover:text-[#D95743] transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs text-[#6B6A66] line-clamp-2 mt-1 leading-snug">
                  {item.synopsis}
                </p>
                <div className="mt-1 flex items-center gap-2 text-[10px] text-[#92908A]">
                  <span>★ {item.rating.toFixed(2)}</span>
                  <span>·</span>
                  <span>Ch. {item.latestChapter}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
