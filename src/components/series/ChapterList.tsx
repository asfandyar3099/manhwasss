import React, { useState, useMemo } from 'react';
import { Chapter, ManhwaSeries } from '../../types';
import { useApp } from '../../context/AppContext';
import { Search, ArrowUpDown, Check, BookOpen, Clock } from 'lucide-react';

interface ChapterListProps {
  series: ManhwaSeries;
}

export const ChapterList: React.FC<ChapterListProps> = ({ series }) => {
  const { navigate, readingProgress } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');

  const chapters: Chapter[] = series.chapters || [];

  // Check which chapters this user has read or has reading progress on
  const userProgress = readingProgress.find((p) => p.seriesSlug === series.slug);

  const filteredAndSortedChapters = useMemo(() => {
    let list = [...chapters];

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      list = list.filter(
        (c) =>
          c.chapterNumber.toString().includes(term) ||
          c.title.toLowerCase().includes(term)
      );
    }

    if (sortOrder === 'asc') {
      list.sort((a, b) => a.chapterNumber - b.chapterNumber);
    } else {
      list.sort((a, b) => b.chapterNumber - a.chapterNumber);
    }

    return list;
  }, [chapters, searchTerm, sortOrder]);

  const handleChapterClick = (chapterNumber: number) => {
    navigate(`/read/${series.slug}/${chapterNumber}`);
  };

  return (
    <div className="space-y-3">
      {/* Chapter List Controls Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 bg-white border border-[#E3E0D9] rounded-[3px]">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#D95743]" />
          <h2 className="text-base font-bold text-[#181817]">
            Issues & Chapters ({chapters.length})
          </h2>
        </div>

        <div className="flex items-center gap-2.5">
          {/* Search Chapters */}
          <div className="relative flex-1 sm:w-48">
            <Search className="w-3.5 h-3.5 text-[#92908A] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search chapters..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-8 pr-3 py-1 text-xs bg-[#F7F6F2] border border-[#E3E0D9] rounded-[2px] text-[#181817] placeholder:text-[#92908A] focus:outline-none focus:border-[#181817]"
            />
          </div>

          {/* Sort Order Button */}
          <button
            onClick={() => setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'))}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide bg-[#F7F6F2] border border-[#E3E0D9] hover:border-[#181817] rounded-[2px] text-[#181817] transition-colors cursor-pointer shrink-0"
          >
            <ArrowUpDown className="w-3.5 h-3.5 text-[#6B6A66]" />
            <span>{sortOrder === 'desc' ? 'Newest First' : 'Oldest First'}</span>
          </button>
        </div>
      </div>

      {/* Chapters Table / Rows */}
      <div className="bg-white border border-[#E3E0D9] rounded-[3px] overflow-hidden divide-y divide-[#EFEDE8]">
        {filteredAndSortedChapters.length > 0 ? (
          filteredAndSortedChapters.map((chapter) => {
            const isCurrentlyReading =
              userProgress && userProgress.chapterNumber === chapter.chapterNumber;
            const isRead =
              chapter.isRead ||
              (userProgress && userProgress.chapterNumber > chapter.chapterNumber);

            return (
              <div
                key={chapter.id}
                onClick={() => handleChapterClick(chapter.chapterNumber)}
                className={`group flex items-center justify-between p-3 sm:px-4 hover:bg-[#FBFBFA] transition-colors cursor-pointer ${
                  isCurrentlyReading ? 'bg-[#FAF9F5]' : ''
                }`}
              >
                {/* Left: Chapter Number & Title */}
                <div className="flex items-center gap-3.5 min-w-0 pr-4">
                  <div className="w-14 sm:w-16 shrink-0 font-mono text-xs font-bold text-[#6B6A66] group-hover:text-[#D95743] transition-colors">
                    Ch. {chapter.chapterNumber}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs sm:text-sm font-semibold text-[#181817] truncate group-hover:text-[#D95743] transition-colors">
                        {chapter.title}
                      </h4>
                      {chapter.isNew && (
                        <span className="px-1.5 py-0.2 text-[9px] font-bold uppercase tracking-wider bg-[#D95743] text-white rounded-[2px]">
                          New
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-[#92908A] mt-0.5 sm:hidden font-mono">
                      <Clock className="w-3 h-3" />
                      <span>{chapter.releaseDate}</span>
                    </div>
                  </div>
                </div>

                {/* Right: Date, Status, Read action */}
                <div className="flex items-center gap-4 shrink-0">
                  <span className="hidden sm:inline-block text-xs font-mono text-[#92908A]">
                    {chapter.releaseDate}
                  </span>

                  {isCurrentlyReading ? (
                    <span className="text-[11px] font-mono font-semibold text-[#D95743] bg-[#FBF0EE] px-2 py-0.5 rounded-[2px]">
                      {userProgress.progressPercent}% Read
                    </span>
                  ) : isRead ? (
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#6B6A66]">
                      <Check className="w-3.5 h-3.5 text-[#6B6A66]" />
                      <span className="hidden sm:inline font-medium">Read</span>
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-[#92908A] group-hover:text-[#181817] transition-colors">
                      Read →
                    </span>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <div className="p-8 text-center text-xs text-[#92908A]">
            No chapters match "{searchTerm}". Try a different chapter number or title.
          </div>
        )}
      </div>
    </div>
  );
};

