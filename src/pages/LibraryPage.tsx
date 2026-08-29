import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SeriesCard } from '../components/series/SeriesCard';
import { EmptyState } from '../components/ui/EmptyState';
import { Bookmark, Clock, CheckCircle2, Play, Trash2 } from 'lucide-react';

export const LibraryPage: React.FC = () => {
  const { seriesList, bookmarkedSlugs, readingProgress, toggleBookmark, navigate } = useApp();
  const [activeTab, setActiveTab] = useState<'reading' | 'bookmarks' | 'completed'>('reading');

  // Bookmarked series objects
  const bookmarkedSeries = seriesList.filter((s) => bookmarkedSlugs.includes(s.slug));

  // Completed series in library
  const completedSeries = seriesList.filter(
    (s) => bookmarkedSlugs.includes(s.slug) && (s.status === 'Completed' || s.isCompleted)
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#E3E0D9]">
        <div>
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-[#D95743]" />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#181817] tracking-tight">
              My Library
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-[#6B6A66] mt-1">
            Track reading progress, saved titles, and reading history.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 bg-white p-1 rounded-[2px] border border-[#E3E0D9]">
          <button
            onClick={() => setActiveTab('reading')}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider rounded-[2px] transition-colors cursor-pointer ${
              activeTab === 'reading'
                ? 'bg-[#181817] text-white'
                : 'text-[#6B6A66] hover:text-[#181817]'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Reading ({readingProgress.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('bookmarks')}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider rounded-[2px] transition-colors cursor-pointer ${
              activeTab === 'bookmarks'
                ? 'bg-[#181817] text-white'
                : 'text-[#6B6A66] hover:text-[#181817]'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>Saved ({bookmarkedSeries.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('completed')}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider rounded-[2px] transition-colors cursor-pointer ${
              activeTab === 'completed'
                ? 'bg-[#181817] text-white'
                : 'text-[#6B6A66] hover:text-[#181817]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Completed ({completedSeries.length})</span>
          </button>
        </div>
      </div>

      {/* Tab Contents */}
      {activeTab === 'reading' && (
        <div>
          {readingProgress.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {readingProgress.map((item) => (
                <div
                  key={item.seriesId}
                  onClick={() => navigate(`/read/${item.seriesSlug}/${item.chapterNumber}`)}
                  className="group p-3.5 bg-white border border-[#E3E0D9] rounded-[3px] hover:border-[#181817] transition-all cursor-pointer flex gap-3.5 items-center"
                >
                  <div className="relative w-14 h-20 shrink-0 overflow-hidden rounded-[2px] bg-[#EFEDE8]">
                    <img
                      src={item.coverUrl}
                      alt={item.seriesTitle}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#92908A]">
                      {item.genre}
                    </span>
                    <h3 className="text-xs sm:text-sm font-bold text-[#181817] truncate group-hover:text-[#D95743] transition-colors">
                      {item.seriesTitle}
                    </h3>
                    <p className="text-xs text-[#6B6A66] mt-0.5 truncate">
                      Ch. {item.chapterNumber} — {item.chapterTitle}
                    </p>

                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex-1 h-1 bg-[#EFEDE8] rounded-[1px] overflow-hidden">
                        <div
                          className="h-full bg-[#D95743]"
                          style={{ width: `${item.progressPercent}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-mono text-[#92908A]">
                        {item.progressPercent}%
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/read/${item.seriesSlug}/${item.chapterNumber}`);
                    }}
                    className="p-2 rounded-[2px] bg-[#181817] text-white hover:bg-[#D95743] transition-colors shrink-0 cursor-pointer"
                    title="Continue Reading"
                  >
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              type="library"
              title="No active reading history"
              description="Start reading any series to automatically track your chapter progress here."
              actionText="Browse Stories"
              onAction={() => navigate('/browse')}
            />
          )}
        </div>
      )}

      {activeTab === 'bookmarks' && (
        <div>
          {bookmarkedSeries.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 sm:gap-4">
              {bookmarkedSeries.map((series) => (
                <SeriesCard key={series.id} series={series} />
              ))}
            </div>
          ) : (
            <EmptyState
              type="library"
              title="Your saved library is empty"
              description="Click the bookmark icon on any manhwa series to save it to your library."
              actionText="Discover Titles"
              onAction={() => navigate('/browse')}
            />
          )}
        </div>
      )}

      {activeTab === 'completed' && (
        <div>
          {completedSeries.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 sm:gap-4">
              {completedSeries.map((series) => (
                <SeriesCard key={series.id} series={series} />
              ))}
            </div>
          ) : (
            <EmptyState
              type="library"
              title="No completed series saved"
              description="Completed serializations that you bookmark will be organized here."
              actionText="Find Completed Series"
              onAction={() => navigate('/browse?status=Completed')}
            />
          )}
        </div>
      )}
    </div>
  );
};
