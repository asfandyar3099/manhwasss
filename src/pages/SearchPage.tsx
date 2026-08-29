import React, { useState, useEffect, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { SeriesCard } from '../components/series/SeriesCard';
import { EmptyState } from '../components/ui/EmptyState';
import { GENRES_LIST } from '../data/manhwaData';
import { Search, X, Clock, Sparkles } from 'lucide-react';

export const SearchPage: React.FC = () => {
  const { seriesList, recentSearches, addRecentSearch, clearRecentSearches } = useApp();

  // Extract initial query from URL search params if present
  const getInitialQuery = () => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      return params.get('q') || '';
    }
    return '';
  };

  const [query, setQuery] = useState(getInitialQuery);
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  useEffect(() => {
    if (query.trim()) {
      addRecentSearch(query.trim());
    }
  }, [query]);

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];

    const lower = query.toLowerCase().trim();
    return seriesList.filter((series) => {
      const matchesText =
        series.title.toLowerCase().includes(lower) ||
        (series.nativeTitle && series.nativeTitle.toLowerCase().includes(lower)) ||
        series.author.toLowerCase().includes(lower) ||
        series.artist.toLowerCase().includes(lower) ||
        series.synopsis.toLowerCase().includes(lower) ||
        series.genres.some((g) => g.toLowerCase().includes(lower));

      const matchesGenre =
        selectedGenre === 'All' || series.genres.includes(selectedGenre as any);
      const matchesStatus =
        selectedStatus === 'All' || series.status === selectedStatus;

      return matchesText && matchesGenre && matchesStatus;
    });
  }, [seriesList, query, selectedGenre, selectedStatus]);

  const popularSuggestions = [
    'The Ashen Crown',
    'Moonlit Regressor',
    'Contract Marriage',
    'Imperial',
    'Reincarnation',
    'Psychological',
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Prominent Search Hero */}
      <div className="p-6 sm:p-10 bg-white border border-[#E3E0D9] rounded-[10px] space-y-4">
        <div className="max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#181817] tracking-tight">
            Search Catalog
          </h1>
          <p className="text-xs sm:text-sm text-[#6B6A66] mt-1">
            Search by series title, author, artist, or plot keywords.
          </p>
        </div>

        {/* Search Input Box */}
        <div className="relative flex items-center">
          <Search className="w-5 h-5 text-[#92908A] absolute left-4" />
          <input
            type="text"
            placeholder="Search series title, author, artist..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-12 pr-10 py-3 text-sm sm:text-base bg-[#F7F6F2] border border-[#E3E0D9] rounded-sm text-[#181817] placeholder:text-[#92908A] focus:outline-none focus:border-[#181817]"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3 p-1 text-[#92908A] hover:text-[#181817]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Suggestions & Recent Searches */}
        <div className="space-y-3 pt-2 text-xs">
          {/* Quick Suggestions */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[#92908A] font-medium mr-1 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#D95743]" /> Suggested:
            </span>
            {popularSuggestions.map((item) => (
              <button
                key={item}
                onClick={() => setQuery(item)}
                className="px-2.5 py-1 rounded-xs bg-[#EFEDE8] text-[#6B6A66] hover:bg-[#E5E2DA] hover:text-[#181817] transition-colors cursor-pointer"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#EFEDE8]">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[#92908A] font-medium mr-1 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> Recent:
                </span>
                {recentSearches.map((s) => (
                  <button
                    key={s}
                    onClick={() => setQuery(s)}
                    className="px-2 py-0.5 rounded-xs border border-[#E3E0D9] text-[#6B6A66] hover:border-[#181817] hover:text-[#181817] transition-colors cursor-pointer"
                  >
                    {s}
                  </button>
                ))}
              </div>
              <button
                onClick={clearRecentSearches}
                className="text-[11px] text-[#92908A] hover:text-[#D95743] underline cursor-pointer"
              >
                Clear
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Results View */}
      {query.trim() ? (
        <div className="space-y-6">
          {/* Filter results header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E3E0D9]">
            <p className="text-sm font-semibold text-[#181817]">
              {searchResults.length} {searchResults.length === 1 ? 'result' : 'results'} for "{query}"
            </p>

            {/* Quick Result Filters */}
            <div className="flex items-center gap-2 text-xs">
              <select
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                className="bg-white border border-[#E3E0D9] rounded-xs px-2.5 py-1 text-xs font-semibold text-[#181817]"
              >
                <option value="All">All Genres</option>
                {GENRES_LIST.map((g) => (
                  <option key={g.name} value={g.name}>
                    {g.name}
                  </option>
                ))}
              </select>

              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="bg-white border border-[#E3E0D9] rounded-xs px-2.5 py-1 text-xs font-semibold text-[#181817]"
              >
                <option value="All">All Statuses</option>
                <option value="Ongoing">Ongoing</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          {/* Results Grid */}
          {searchResults.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {searchResults.map((series) => (
                <SeriesCard key={series.id} series={series} />
              ))}
            </div>
          ) : (
            <EmptyState
              type="search"
              title={`No stories match "${query}"`}
              description="Check your spelling or try searching for broader keywords, different authors, or genres."
              actionText="Clear Search"
              onAction={() => setQuery('')}
            />
          )}
        </div>
      ) : (
        /* Empty Prompt State */
        <div className="py-12 text-center text-xs text-[#92908A] bg-white border border-[#E3E0D9] rounded-[8px]">
          Type in the box above to search the complete MANHWAS catalog.
        </div>
      )}
    </div>
  );
};
