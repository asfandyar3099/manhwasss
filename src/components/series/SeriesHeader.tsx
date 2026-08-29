import React from 'react';
import { ManhwaSeries } from '../../types';
import { useApp } from '../../context/AppContext';
import { BookOpen, Bookmark, Star, Calendar, User, Palette, Share2, ArrowLeft } from 'lucide-react';
import { GenreBadge } from '../ui/GenreBadge';

interface SeriesHeaderProps {
  series: ManhwaSeries;
}

export const SeriesHeader: React.FC<SeriesHeaderProps> = ({ series }) => {
  const { navigate, isBookmarked, toggleBookmark, showToast } = useApp();
  const bookmarked = isBookmarked(series.slug);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: series.title,
        text: `Read ${series.title} on MANHWAS`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(window.location.href);
      showToast('Link copied to clipboard');
    }
  };

  return (
    <div className="space-y-4">
      {/* Back breadcrumb */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/browse')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#6B6A66] hover:text-[#181817] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Browse Catalogue</span>
        </button>

        <button
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-[#6B6A66] hover:text-[#181817] hover:bg-[#EFEDE8] rounded-[2px] transition-colors cursor-pointer border border-transparent hover:border-[#E3E0D9]"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Share</span>
        </button>
      </div>

      {/* Main Series Presentation */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 p-5 sm:p-7 bg-white border border-[#E3E0D9] rounded-[3px]">
        {/* Left: Cover Column (4 cols) */}
        <div className="md:col-span-4 lg:col-span-4 flex flex-col items-center md:items-start">
          <div className="relative w-48 sm:w-56 md:w-full aspect-[3/4] overflow-hidden rounded-[2px] border border-[#E3E0D9] bg-[#EFEDE8]">
            <img
              src={series.coverUrl}
              alt={series.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-2 left-2 flex flex-col gap-1">
              <span className={`px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded-[2px] text-white ${
                series.status === 'Completed' ? 'bg-[#181817]' : 'bg-[#D95743]'
              }`}>
                {series.status}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Info & Actions (8 cols) */}
        <div className="md:col-span-8 lg:col-span-8 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            {/* Genre chips */}
            <div className="flex flex-wrap items-center gap-1.5">
              {series.genres.map((g) => (
                <GenreBadge
                  key={g}
                  genre={g}
                  size="md"
                  onClick={() => navigate(`/genres/${g.toLowerCase().replace(/\s+/g, '-')}`)}
                />
              ))}
            </div>

            {/* Title & Native */}
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#181817] tracking-tight leading-tight">
                {series.title}
              </h1>
              {series.nativeTitle && (
                <p className="text-xs sm:text-sm text-[#92908A] mt-1 font-normal tracking-wide">
                  {series.nativeTitle}
                </p>
              )}
            </div>

            {/* Rating & Stats Bar */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 py-2 border-y border-[#EFEDE8] text-xs text-[#6B6A66]">
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-[#D95743] text-[#D95743]" />
                <span className="text-sm font-bold text-[#181817]">
                  {series.rating.toFixed(2)}
                </span>
                <span className="text-[#92908A]">({series.totalRatings.toLocaleString()})</span>
              </div>
              <div className="hidden sm:block text-[#D5D2C9]">/</div>
              <div>
                <span className="font-bold text-[#181817]">{series.totalChapters}</span> Chapters
              </div>
              <div className="hidden sm:block text-[#D5D2C9]">/</div>
              <div>
                <span className="font-bold text-[#181817]">{series.viewCount}</span> Views
              </div>
              <div className="hidden sm:block text-[#D5D2C9]">/</div>
              <div>
                <span className="font-bold text-[#181817]">{series.bookmarkCount}</span> Saved
              </div>
            </div>

            {/* Creators & Schedule metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#6B6A66]">
              <div className="flex items-center gap-2">
                <User className="w-3.5 h-3.5 text-[#92908A]" />
                <span>Author:</span>
                <span className="font-semibold text-[#181817]">{series.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Palette className="w-3.5 h-3.5 text-[#92908A]" />
                <span>Artist:</span>
                <span className="font-semibold text-[#181817]">{series.artist}</span>
              </div>
              <div className="flex items-center gap-2 sm:col-span-2">
                <Calendar className="w-3.5 h-3.5 text-[#92908A]" />
                <span>Schedule:</span>
                <span className="font-semibold text-[#181817]">
                  Every {series.releaseSchedule} ({series.releaseYear})
                </span>
              </div>
            </div>

            {/* Synopsis */}
            <div className="space-y-1.5 pt-1">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#92908A]">
                Synopsis
              </h3>
              <p className="text-xs sm:text-sm text-[#333330] leading-relaxed">
                {series.synopsis}
              </p>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-[#EFEDE8]">
            <button
              onClick={() => navigate(`/read/${series.slug}/1`)}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#D95743] hover:bg-[#B94736] text-white text-xs font-semibold uppercase tracking-wider rounded-[2px] transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Read First Chapter</span>
            </button>

            {series.totalChapters > 1 && (
              <button
                onClick={() => navigate(`/read/${series.slug}/${series.latestChapter}`)}
                className="flex items-center gap-2 px-4 py-2.5 bg-[#181817] hover:bg-[#2B2B28] text-white text-xs font-semibold uppercase tracking-wider rounded-[2px] transition-colors cursor-pointer"
              >
                <span>Read Latest (Ch. {series.latestChapter})</span>
              </button>
            )}

            <button
              onClick={() => toggleBookmark(series.slug)}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-[2px] border transition-colors cursor-pointer ${
                bookmarked
                  ? 'bg-[#EFEDE8] text-[#181817] border-[#D5D2C9]'
                  : 'bg-white text-[#181817] border-[#E3E0D9] hover:border-[#181817]'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-[#D95743] text-[#D95743]' : ''}`} />
              <span>{bookmarked ? 'Saved to Library' : '+ Add to Library'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

