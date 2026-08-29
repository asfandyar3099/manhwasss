import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { GENRES_LIST } from '../data/manhwaData';
import { Genre, ManhwaSeries } from '../types';
import { SeriesCard } from '../components/series/SeriesCard';
import { ArrowLeft, Layers, SlidersHorizontal } from 'lucide-react';

interface GenreDetailPageProps {
  genreSlug: string;
}

export const GenreDetailPage: React.FC<GenreDetailPageProps> = ({ genreSlug }) => {
  const { seriesList, navigate } = useApp();
  const [selectedSort, setSelectedSort] = useState<'popular' | 'latest' | 'rating'>('popular');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Ongoing' | 'Completed'>('All');

  // Match genre from slug (e.g. "school-life" -> "School Life")
  const genreItem = GENRES_LIST.find(
    (g) => g.name.toLowerCase().replace(/\s+/g, '-') === genreSlug.toLowerCase()
  );

  const genreName = genreItem ? genreItem.name : (genreSlug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) as Genre);

  const allGenreSeries = seriesList.filter((s) =>
    s.genres.some((g) => g.toLowerCase() === genreName.toLowerCase())
  );

  const filteredSeries = [...allGenreSeries]
    .filter((s) => {
      if (statusFilter === 'All') return true;
      return s.status === statusFilter;
    })
    .sort((a, b) => {
      if (selectedSort === 'latest') return b.totalChapters - a.totalChapters;
      if (selectedSort === 'rating') return b.rating - a.rating;
      return b.popularityScore - a.popularityScore;
    });

  const popularInGenre = [...allGenreSeries]
    .sort((a, b) => b.popularityScore - a.popularityScore)
    .slice(0, 4);

  return (
    <div className="space-y-10">
      {/* Header with breadcrumb */}
      <div className="space-y-4 pb-6 border-b border-[#E3E0D9]">
        <button
          onClick={() => navigate('/genres')}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B6A66] hover:text-[#181817] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All Genres</span>
        </button>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-[#181817] text-white rounded-xs">
                Genre Spotlight
              </span>
              <span className="text-xs font-mono text-[#92908A]">
                {allGenreSeries.length} series available
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#181817] tracking-tight">
              {genreName}
            </h1>
            <p className="text-xs sm:text-sm text-[#6B6A66] max-w-2xl">
              {genreItem?.description || `Explore our catalog of curated ${genreName} serialized manhwa.`}
            </p>
          </div>
        </div>
      </div>

      {/* Popular in Genre Spotlight */}
      {popularInGenre.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#92908A]">
            Popular in {genreName}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {popularInGenre.map((series) => (
              <SeriesCard key={series.id} series={series} />
            ))}
          </div>
        </div>
      )}

      {/* All Titles in Genre with Toolbar */}
      <div className="space-y-4 pt-4 border-t border-[#E3E0D9]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-white border border-[#E3E0D9] rounded-[8px]">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#92908A] font-medium">Status:</span>
            {(['All', 'Ongoing', 'Completed'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-2.5 py-1 rounded-xs font-semibold transition-colors cursor-pointer ${
                  statusFilter === st
                    ? 'bg-[#181817] text-white'
                    : 'text-[#6B6A66] hover:text-[#181817]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#92908A] font-medium">Sort:</span>
            <select
              value={selectedSort}
              onChange={(e) => setSelectedSort(e.target.value as any)}
              className="bg-[#F7F6F2] border border-[#E3E0D9] rounded-xs px-2.5 py-1 text-xs font-semibold text-[#181817] cursor-pointer"
            >
              <option value="popular">Popularity</option>
              <option value="latest">Latest Released</option>
              <option value="rating">Rating</option>
            </select>
          </div>
        </div>

        {/* Series Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {filteredSeries.map((series) => (
            <SeriesCard key={series.id} series={series} />
          ))}
        </div>
      </div>
    </div>
  );
};
