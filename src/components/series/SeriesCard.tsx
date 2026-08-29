import React, { useState } from 'react';
import { ManhwaSeries } from '../../types';
import { useApp } from '../../context/AppContext';
import { Bookmark, Star } from 'lucide-react';

interface SeriesCardProps {
  series: ManhwaSeries;
  variant?: 'standard' | 'compact' | 'ranked';
  rankNumber?: number;
  className?: string;
  showLatestChapter?: boolean;
}

export const SeriesCard: React.FC<SeriesCardProps> = ({
  series,
  variant = 'standard',
  rankNumber,
  className = '',
  showLatestChapter = true,
}) => {
  const { navigate, isBookmarked, toggleBookmark } = useApp();
  const bookmarked = isBookmarked(series.slug);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleClick = () => {
    navigate(`/series/${series.slug}`);
  };

  const handleBookmarkClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleBookmark(series.slug);
  };

  if (variant === 'ranked' && rankNumber !== undefined) {
    return (
      <div
        onClick={handleClick}
        className={`group relative flex items-center gap-3.5 p-2.5 rounded-[3px] bg-white border border-[#E3E0D9] hover:border-[#181817] transition-all cursor-pointer select-none ${className}`}
      >
        <div className="w-7 text-center font-bold text-lg text-[#6B6A66] group-hover:text-[#D95743] transition-colors">
          {rankNumber < 10 ? `0${rankNumber}` : rankNumber}
        </div>
        <div className="relative w-12 h-16 shrink-0 overflow-hidden rounded-[2px] bg-[#EFEDE8]">
          <img
            src={imageError ? 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=400&q=80' : series.coverUrl}
            alt={series.title}
            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
            onError={() => setImageError(true)}
            loading="lazy"
          />
        </div>
        <div className="flex-1 min-w-0 pr-2">
          <h4 className="text-xs sm:text-sm font-bold text-[#181817] truncate group-hover:text-[#D95743] transition-colors">
            {series.title}
          </h4>
          <div className="flex items-center gap-1.5 text-xs text-[#6B6A66] mt-0.5">
            <span>{series.genres[0]}</span>
            <span>·</span>
            <div className="flex items-center gap-0.5 text-[#181817] font-semibold">
              <Star className="w-3 h-3 fill-[#D95743] text-[#D95743]" />
              <span>{series.rating.toFixed(2)}</span>
            </div>
          </div>
          <p className="text-[11px] text-[#92908A] mt-0.5 font-mono">
            Ch. {series.latestChapter} · {series.latestChapterDate}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={handleClick}
      className={`group flex flex-col cursor-pointer select-none ${className}`}
    >
      {/* Cover container */}
      <div className="relative w-full aspect-[3/4] overflow-hidden rounded-[2px] bg-[#EFEDE8] border border-[#E3E0D9] group-hover:border-[#181817] transition-all duration-200">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-[#EFEDE8] animate-pulse" />
        )}
        <img
          src={imageError ? 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=400&q=80' : series.coverUrl}
          alt={series.title}
          className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
          onError={() => {
            setImageError(true);
            setImageLoaded(true);
          }}
          loading="lazy"
        />

        {/* Status / Completed / Rank Badge */}
        <div className="absolute top-1.5 left-1.5 flex flex-col gap-1 items-start">
          {series.status === 'Completed' ? (
            <span className="px-1.5 py-0.5 text-[9px] font-bold tracking-wider uppercase bg-[#181817]/90 text-[#F5F3EE] rounded-[2px] backdrop-blur-xs">
              Completed
            </span>
          ) : series.isFeatured ? (
            <span className="px-1.5 py-0.5 text-[9px] font-bold tracking-wider uppercase bg-[#D95743] text-white rounded-[2px]">
              Lead
            </span>
          ) : null}
        </div>

        {/* Quick Bookmark Button */}
        <button
          onClick={handleBookmarkClick}
          title={bookmarked ? 'Remove from library' : 'Save to library'}
          className={`absolute top-1.5 right-1.5 p-1 rounded-[2px] transition-all duration-150 ${
            bookmarked
              ? 'bg-[#D95743] text-white opacity-100'
              : 'bg-[#181817]/75 text-white opacity-0 group-hover:opacity-100 hover:bg-[#181817]'
          }`}
        >
          <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-current' : ''}`} />
        </button>

        {/* Rating chip on bottom */}
        <div className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded-[2px] bg-[#181817]/85 backdrop-blur-xs flex items-center gap-1 text-[10px] text-[#F5F3EE] font-semibold">
          <Star className="w-2.5 h-2.5 fill-[#D95743] text-[#D95743]" />
          <span>{series.rating.toFixed(2)}</span>
        </div>
      </div>

      {/* Metadata text */}
      <div className="mt-2 flex flex-col">
        <h3 className="text-[13.5px] font-bold text-[#181817] leading-snug line-clamp-1 group-hover:text-[#D95743] transition-colors">
          {series.title}
        </h3>
        <div className="flex items-center gap-1 text-[11px] text-[#6B6A66] mt-0.5">
          <span className="truncate">{series.genres[0]}</span>
          {series.genres[1] && (
            <>
              <span>·</span>
              <span className="truncate">{series.genres[1]}</span>
            </>
          )}
        </div>
        {showLatestChapter && (
          <p className="text-[11px] text-[#92908A] mt-0.5 font-mono">
            Ch. {series.latestChapter} · {series.latestChapterDate}
          </p>
        )}
      </div>
    </div>
  );
};

