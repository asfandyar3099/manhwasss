import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Genre, SeriesStatus } from '../types';
import { GENRES_LIST } from '../data/manhwaData';
import { SeriesCard } from '../components/series/SeriesCard';
import { EmptyState } from '../components/ui/EmptyState';
import { Filter, SlidersHorizontal, ArrowUpDown, X, Check, ChevronLeft, ChevronRight } from 'lucide-react';

export const BrowsePage: React.FC = () => {
  const { seriesList, navigate } = useApp();

  const [selectedGenre, setSelectedGenre] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedSort, setSelectedSort] = useState<'popular' | 'latest' | 'rating' | 'az'>('popular');
  const [minRating, setMinRating] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const ITEMS_PER_PAGE = 12;

  const filteredSeries = useMemo(() => {
    let list = [...seriesList];

    if (selectedGenre !== 'All') {
      list = list.filter((s) => s.genres.includes(selectedGenre as Genre));
    }

    if (selectedStatus !== 'All') {
      list = list.filter((s) => s.status === selectedStatus);
    }

    if (minRating > 0) {
      list = list.filter((s) => s.rating >= minRating);
    }

    switch (selectedSort) {
      case 'latest':
        list.sort((a, b) => b.totalChapters - a.totalChapters);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'az':
        list.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'popular':
      default:
        list.sort((a, b) => b.popularityScore - a.popularityScore);
        break;
    }

    return list;
  }, [seriesList, selectedGenre, selectedStatus, selectedSort, minRating]);

  const totalPages = Math.ceil(filteredSeries.length / ITEMS_PER_PAGE) || 1;
  const paginatedSeries = filteredSeries.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const resetFilters = () => {
    setSelectedGenre('All');
    setSelectedStatus('All');
    setSelectedSort('popular');
    setMinRating(0);
    setCurrentPage(1);
  };

  const hasActiveFilters =
    selectedGenre !== 'All' ||
    selectedStatus !== 'All' ||
    selectedSort !== 'popular' ||
    minRating > 0;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#E3E0D9]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#181817] tracking-tight">
            Browse Catalog
          </h1>
          <p className="text-xs sm:text-sm text-[#6B6A66] mt-1">
            Explore {seriesList.length} serialized digital comic titles across all genres.
          </p>
        </div>

        {/* Mobile Filter Toggle */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="flex-1 flex items-center justify-center gap-2 py-2 px-3 bg-white border border-[#E3E0D9] rounded-sm text-xs font-semibold text-[#181817]"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters {hasActiveFilters && '•'}</span>
          </button>
        </div>
      </div>

      {/* Desktop Filter Bar */}
      <div className="hidden sm:flex flex-col gap-3 p-3.5 bg-white border border-[#E3E0D9] rounded-[3px]">
        {/* Row 1: Genres */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#92908A] shrink-0 mr-1">
            Genre:
          </span>
          <button
            onClick={() => {
              setSelectedGenre('All');
              setCurrentPage(1);
            }}
            className={`px-2 py-0.5 text-xs font-semibold rounded-[2px] transition-colors whitespace-nowrap cursor-pointer ${
              selectedGenre === 'All'
                ? 'bg-[#181817] text-[#F7F6F2]'
                : 'bg-[#EFEDE8] text-[#6B6A66] hover:bg-[#E5E2DA] hover:text-[#181817]'
            }`}
          >
            All
          </button>
          {GENRES_LIST.map((g) => (
            <button
              key={g.name}
              onClick={() => {
                setSelectedGenre(g.name);
                setCurrentPage(1);
              }}
              className={`px-2 py-0.5 text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap cursor-pointer ${
                selectedGenre === g.name
                  ? 'bg-[#181817] text-[#F7F6F2]'
                  : 'bg-[#EFEDE8] text-[#6B6A66] hover:bg-[#E5E2DA] hover:text-[#181817]'
              }`}
            >
              {g.name}
            </button>
          ))}
        </div>

        {/* Row 2: Status, Rating, Sort */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-[#EFEDE8]">
          <div className="flex flex-wrap items-center gap-3.5 text-xs">
            {/* Status */}
            <div className="flex items-center gap-1">
              <span className="text-[#92908A] font-mono text-[11px]">Status:</span>
              {(['All', 'Ongoing', 'Completed'] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => {
                    setSelectedStatus(st);
                    setCurrentPage(1);
                  }}
                  className={`px-2 py-0.5 rounded-[2px] text-xs transition-colors cursor-pointer ${
                    selectedStatus === st
                      ? 'bg-[#181817] text-white font-semibold'
                      : 'text-[#6B6A66] hover:text-[#181817]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            {/* Min Rating */}
            <div className="flex items-center gap-1">
              <span className="text-[#92908A] font-mono text-[11px]">Rating:</span>
              {[
                { label: 'All', val: 0 },
                { label: '★ 4.8+', val: 4.8 },
                { label: '★ 4.5+', val: 4.5 },
              ].map((r) => (
                <button
                  key={r.label}
                  onClick={() => {
                    setMinRating(r.val);
                    setCurrentPage(1);
                  }}
                  className={`px-2 py-0.5 rounded-[2px] text-xs transition-colors cursor-pointer ${
                    minRating === r.val
                      ? 'bg-[#181817] text-white font-semibold'
                      : 'text-[#6B6A66] hover:text-[#181817]'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sort Dropdown & Reset */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-[#92908A] font-mono text-[11px]">Sort:</span>
              <select
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value as any)}
                className="bg-[#F7F6F2] border border-[#E3E0D9] rounded-[2px] px-2 py-0.5 text-xs font-semibold text-[#181817] focus:outline-none focus:border-[#181817] cursor-pointer"
              >
                <option value="popular">Most Popular</option>
                <option value="latest">Latest Released</option>
                <option value="rating">Highest Rated</option>
                <option value="az">Alphabetical (A-Z)</option>
              </select>
            </div>

            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-1 text-xs text-[#D95743] hover:underline font-medium cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Series Grid */}
      {paginatedSeries.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {paginatedSeries.map((series) => (
            <SeriesCard key={series.id} series={series} />
          ))}
        </div>
      ) : (
        <EmptyState
          type="generic"
          title="No series match your filters"
          description="Try broadening your genre or rating selections to find more stories."
          actionText="Clear All Filters"
          onAction={resetFilters}
        />
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-6 border-t border-[#E3E0D9]">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className={`p-2 rounded-xs border border-[#E3E0D9] ${
              currentPage === 1
                ? 'opacity-40 cursor-not-allowed'
                : 'hover:bg-white text-[#181817] cursor-pointer'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-8 h-8 rounded-xs text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                currentPage === page
                  ? 'bg-[#181817] text-white'
                  : 'bg-white border border-[#E3E0D9] text-[#6B6A66] hover:text-[#181817]'
              }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className={`p-2 rounded-xs border border-[#E3E0D9] ${
              currentPage === totalPages
                ? 'opacity-40 cursor-not-allowed'
                : 'hover:bg-white text-[#181817] cursor-pointer'
            }`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex sm:hidden">
          <div
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
          />
          <div className="relative ml-auto w-[85%] max-w-sm bg-[#F7F6F2] h-full shadow-2xl flex flex-col z-10 p-5 space-y-6 overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#E3E0D9]">
              <h3 className="font-bold text-sm text-[#181817]">Filter Catalog</h3>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1 text-[#6B6A66]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Genre */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#92908A]">
                Genre
              </label>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setSelectedGenre('All')}
                  className={`text-xs px-2.5 py-1 rounded-xs ${
                    selectedGenre === 'All'
                      ? 'bg-[#181817] text-white'
                      : 'bg-white border border-[#E3E0D9] text-[#6B6A66]'
                  }`}
                >
                  All
                </button>
                {GENRES_LIST.map((g) => (
                  <button
                    key={g.name}
                    onClick={() => setSelectedGenre(g.name)}
                    className={`text-xs px-2.5 py-1 rounded-xs ${
                      selectedGenre === g.name
                        ? 'bg-[#181817] text-white'
                        : 'bg-white border border-[#E3E0D9] text-[#6B6A66]'
                    }`}
                  >
                    {g.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Status */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#92908A]">
                Status
              </label>
              <div className="flex gap-2">
                {['All', 'Ongoing', 'Completed'].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedStatus(s)}
                    className={`flex-1 py-1.5 text-xs font-semibold rounded-xs ${
                      selectedStatus === s
                        ? 'bg-[#181817] text-white'
                        : 'bg-white border border-[#E3E0D9] text-[#6B6A66]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Apply Button */}
            <div className="pt-4 border-t border-[#E3E0D9] flex gap-2">
              <button
                onClick={resetFilters}
                className="flex-1 py-2 text-xs font-semibold bg-[#EFEDE8] text-[#181817] rounded-xs"
              >
                Reset
              </button>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 py-2 text-xs font-semibold bg-[#D95743] text-white rounded-xs"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
