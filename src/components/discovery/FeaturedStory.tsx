import React, { useState, useEffect } from 'react';
import { ManhwaSeries } from '../../types';
import { useApp } from '../../context/AppContext';
import { BookOpen, Bookmark, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { GenreBadge } from '../ui/GenreBadge';

interface FeaturedStoryProps {
  featuredList: ManhwaSeries[];
}

export const FeaturedStory: React.FC<FeaturedStoryProps> = ({ featuredList }) => {
  const { navigate, isBookmarked, toggleBookmark } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);

  const current = featuredList[currentIndex] || featuredList[0];
  const bookmarked = current ? isBookmarked(current.slug) : false;

  // Gentle auto-rotation
  useEffect(() => {
    if (featuredList.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredList.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [featuredList.length]);

  if (!current) return null;

  const handleReadFirstChapter = () => {
    navigate(`/read/${current.slug}/1`);
  };

  const handleOpenDetail = () => {
    navigate(`/series/${current.slug}`);
  };

  return (
    <section className="relative w-full overflow-hidden rounded-[3px] bg-[#181817] text-[#F5F3EE] border border-[#2B2B28]">
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[380px] md:min-h-[460px]">
        {/* Visual 60% (Large Artwork presentation) */}
        <div
          onClick={handleOpenDetail}
          className="lg:col-span-7 relative h-64 sm:h-80 lg:h-auto overflow-hidden cursor-pointer group"
        >
          <img
            src={current.bannerUrl || current.coverUrl}
            alt={current.title}
            className="w-full h-full object-cover object-top opacity-90 transition-transform duration-700 ease-out group-hover:scale-103"
          />
          {/* Subtle natural shading on image edge for seamless content integration */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#181817] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#181817]/40 lg:to-[#181817]" />

          {/* Floating artwork rank marker */}
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span className="px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase bg-[#D95743] text-white rounded-[2px]">
              Editorial Lead
            </span>
            <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase bg-[#181817]/90 backdrop-blur-xs text-[#F5F3EE] rounded-[2px] border border-[#333330]">
              {current.status}
            </span>
          </div>
        </div>

        {/* Information 40% (Editorial Typography & Actions) */}
        <div className="lg:col-span-5 p-6 sm:p-8 lg:p-9 flex flex-col justify-between bg-[#181817]">
          <div className="space-y-4">
            {/* Genre & Rating Row */}
            <div className="flex flex-wrap items-center gap-2">
              {current.genres.map((g) => (
                <span
                  key={g}
                  className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-[2px] bg-[#2B2B28] text-[#D5D2C9]"
                >
                  {g}
                </span>
              ))}
              <div className="flex items-center gap-1 text-xs text-[#D5D2C9] ml-1">
                <Star className="w-3 h-3 fill-[#D95743] text-[#D95743]" />
                <span className="font-semibold text-white">{current.rating.toFixed(2)}</span>
                <span className="text-[#92908A]">({current.totalRatings.toLocaleString()})</span>
              </div>
            </div>

            {/* Title */}
            <div>
              <h2
                onClick={handleOpenDetail}
                className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#F5F3EE] hover:text-[#D95743] transition-colors cursor-pointer leading-[1.15]"
              >
                {current.title}
              </h2>
              {current.nativeTitle && (
                <p className="text-xs text-[#92908A] mt-1 font-normal tracking-wide">
                  {current.nativeTitle} · Story: {current.author} · Art: {current.artist}
                </p>
              )}
            </div>

            {/* Synopsis */}
            <p className="text-xs sm:text-sm text-[#B8B5AC] leading-relaxed line-clamp-3 font-normal">
              {current.synopsis}
            </p>

            {/* Release meta */}
            <div className="text-xs text-[#92908A] flex items-center gap-3 pt-1 font-mono text-[11px]">
              <span>Ch. {current.latestChapter} Live</span>
              <span>·</span>
              <span>Every {current.releaseSchedule}</span>
            </div>
          </div>

          {/* Action Buttons & Carousel controls */}
          <div className="pt-6 mt-4 border-t border-[#2B2B28] flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <button
                onClick={handleReadFirstChapter}
                className="flex items-center gap-2 px-4 py-2 bg-[#D95743] hover:bg-[#B94736] text-white text-xs font-semibold tracking-wider uppercase rounded-[2px] transition-colors cursor-pointer shadow-xs"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Read Ch. 1</span>
              </button>

              <button
                onClick={() => toggleBookmark(current.slug)}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold tracking-wider uppercase rounded-[2px] border transition-colors cursor-pointer ${
                  bookmarked
                    ? 'bg-[#2B2B28] text-[#F5F3EE] border-[#444440]'
                    : 'bg-transparent text-[#D5D2C9] border-[#333330] hover:border-[#666660] hover:text-white'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-[#D95743] text-[#D95743]' : ''}`} />
                <span>{bookmarked ? 'Saved' : 'Save'}</span>
              </button>
            </div>

            {/* Carousel Navigation */}
            {featuredList.length > 1 && (
              <div className="flex items-center gap-1">
                <button
                  onClick={() =>
                    setCurrentIndex(
                      (prev) => (prev - 1 + featuredList.length) % featuredList.length
                    )
                  }
                  className="p-1.5 rounded-[2px] text-[#92908A] hover:text-white hover:bg-[#2B2B28] transition-colors cursor-pointer"
                  aria-label="Previous story"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-[11px] text-[#92908A] font-mono px-1">
                  0{currentIndex + 1}/0{featuredList.length}
                </span>
                <button
                  onClick={() =>
                    setCurrentIndex((prev) => (prev + 1) % featuredList.length)
                  }
                  className="p-1.5 rounded-[2px] text-[#92908A] hover:text-white hover:bg-[#2B2B28] transition-colors cursor-pointer"
                  aria-label="Next story"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
