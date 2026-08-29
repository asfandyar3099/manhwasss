import React from 'react';
import { useApp } from '../../context/AppContext';
import { Bookmark, ArrowRight, Play } from 'lucide-react';

export const ContinueReading: React.FC = () => {
  const { readingProgress, navigate } = useApp();

  if (!readingProgress || readingProgress.length === 0) {
    return null;
  }

  const handleContinue = (slug: string, chapterNumber: number) => {
    navigate(`/read/${slug}/${chapterNumber}`);
  };

  return (
    <section className="space-y-3.5">
      <div className="flex items-end justify-between border-b border-[#E3E0D9] pb-2.5">
        <div className="flex items-center gap-2">
          <Bookmark className="w-4 h-4 text-[#D95743]" />
          <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#181817]">
            Continue Reading
          </h2>
        </div>
        <button
          onClick={() => navigate('/library')}
          className="text-xs font-semibold uppercase tracking-wider text-[#6B6A66] hover:text-[#181817] flex items-center gap-1 transition-colors cursor-pointer"
        >
          <span>Library</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {readingProgress.slice(0, 3).map((item) => (
          <div
            key={item.seriesId}
            onClick={() => handleContinue(item.seriesSlug, item.chapterNumber)}
            className="group flex items-center gap-3 p-2.5 rounded-[3px] bg-white border border-[#E3E0D9] hover:border-[#181817] transition-all cursor-pointer"
          >
            {/* Thumbnail */}
            <div className="relative w-12 h-16 shrink-0 overflow-hidden rounded-[2px] bg-[#EFEDE8]">
              <img
                src={item.coverUrl}
                alt={item.seriesTitle}
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-200"
                loading="lazy"
              />
            </div>

            {/* Info + Progress */}
            <div className="flex-1 min-w-0">
              <span className="text-[9px] font-bold uppercase tracking-wider text-[#92908A]">
                {item.genre}
              </span>
              <h3 className="text-xs sm:text-sm font-bold text-[#181817] truncate group-hover:text-[#D95743] transition-colors leading-snug">
                {item.seriesTitle}
              </h3>
              <p className="text-[11px] text-[#6B6A66] mt-0.5 truncate">
                Ch. {item.chapterNumber} — {item.chapterTitle}
              </p>

              {/* Progress Bar */}
              <div className="mt-1.5 flex items-center gap-2">
                <div className="flex-1 h-1 bg-[#EFEDE8] rounded-[1px] overflow-hidden">
                  <div
                    className="h-full bg-[#D95743] transition-all duration-300"
                    style={{ width: `${item.progressPercent}%` }}
                  />
                </div>
                <span className="text-[10px] font-mono font-medium text-[#92908A] shrink-0">
                  {item.progressPercent}%
                </span>
              </div>
            </div>

            {/* Action Icon */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleContinue(item.seriesSlug, item.chapterNumber);
              }}
              className="p-2 rounded-[2px] bg-[#EFEDE8] group-hover:bg-[#181817] group-hover:text-white text-[#181817] transition-colors shrink-0"
              title="Continue"
            >
              <Play className="w-3 h-3 fill-current ml-0.5" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

