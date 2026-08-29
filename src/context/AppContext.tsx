import React, { createContext, useContext, useState, useEffect } from 'react';
import { ManhwaSeries, ReadingProgress, UserPreferences, Chapter } from '../types';
import { MANHWA_SERIES, INITIAL_READING_PROGRESS, INITIAL_BOOKMARKED_SLUGS } from '../data/manhwaData';

interface AppContextType {
  currentPath: string;
  navigate: (path: string) => void;
  seriesList: ManhwaSeries[];
  getSeriesBySlug: (slug: string) => ManhwaSeries | undefined;
  getChapter: (seriesSlug: string, chapterNumber: number) => { series?: ManhwaSeries; chapter?: Chapter } | undefined;
  bookmarkedSlugs: string[];
  toggleBookmark: (slug: string) => boolean;
  isBookmarked: (slug: string) => boolean;
  readingProgress: ReadingProgress[];
  updateReadingProgress: (seriesSlug: string, chapterNumber: number, progressPercent: number) => void;
  preferences: UserPreferences;
  updatePreferences: (newPrefs: Partial<UserPreferences>) => void;
  recentSearches: string[];
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;
  toast: string | null;
  showToast: (message: string) => void;
  // Admin mock mutations
  addSeries: (newSeries: Partial<ManhwaSeries>) => void;
  deleteSeries: (id: string) => void;
}

const defaultPreferences: UserPreferences = {
  readerWidth: 'standard',
  readingMode: 'vertical',
  brightness: 100,
  autoScroll: false,
  autoScrollSpeed: 2,
  theme: 'dark',
  showPageNumbers: true,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Sync current path with window.location if present or default to '/'
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      return path && path !== '' ? path : '/';
    }
    return '/';
  });

  const [seriesList, setSeriesList] = useState<ManhwaSeries[]>(MANHWA_SERIES);
  const [bookmarkedSlugs, setBookmarkedSlugs] = useState<string[]>(INITIAL_BOOKMARKED_SLUGS);
  const [readingProgress, setReadingProgress] = useState<ReadingProgress[]>(INITIAL_READING_PROGRESS);
  const [preferences, setPreferences] = useState<UserPreferences>(defaultPreferences);
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'The Ashen Crown',
    'Moonlit Regressor',
    'Romance Contract',
    'Reincarnation',
  ]);
  const [toast, setToast] = useState<string | null>(null);

  // Sync with browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    setCurrentPath(path);
    if (typeof window !== 'undefined' && window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    // Smooth scroll to top on page transition (except when inside reader)
    if (!path.startsWith('/read/')) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2800);
  };

  const getSeriesBySlug = (slug: string) => {
    return seriesList.find((s) => s.slug === slug);
  };

  const getChapter = (seriesSlug: string, chapterNumber: number) => {
    const series = getSeriesBySlug(seriesSlug);
    if (!series || !series.chapters) return undefined;
    const chapter = series.chapters.find((c) => c.chapterNumber === chapterNumber);
    return { series, chapter };
  };

  const toggleBookmark = (slug: string): boolean => {
    let isNowBookmarked = false;
    setBookmarkedSlugs((prev) => {
      if (prev.includes(slug)) {
        isNowBookmarked = false;
        showToast('Removed from Library');
        return prev.filter((s) => s !== slug);
      } else {
        isNowBookmarked = true;
        showToast('Added to Library');
        return [...prev, slug];
      }
    });
    return isNowBookmarked;
  };

  const isBookmarked = (slug: string) => {
    return bookmarkedSlugs.includes(slug);
  };

  const updateReadingProgress = (seriesSlug: string, chapterNumber: number, progressPercent: number) => {
    const series = getSeriesBySlug(seriesSlug);
    if (!series) return;
    const chapter = series.chapters?.find((c) => c.chapterNumber === chapterNumber);
    const chapterTitle = chapter?.title || `Chapter ${chapterNumber}`;

    setReadingProgress((prev) => {
      const filtered = prev.filter((p) => p.seriesSlug !== seriesSlug);
      const updatedItem: ReadingProgress = {
        seriesId: series.id,
        seriesSlug: series.slug,
        seriesTitle: series.title,
        coverUrl: series.coverUrl,
        genre: series.genres[0] || 'Fantasy',
        chapterId: chapter?.id || `${series.id}-ch-${chapterNumber}`,
        chapterNumber,
        chapterTitle,
        progressPercent: Math.min(100, Math.max(0, Math.round(progressPercent))),
        lastReadAt: 'Just now',
      };
      return [updatedItem, ...filtered];
    });
  };

  const updatePreferences = (newPrefs: Partial<UserPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...newPrefs }));
  };

  const addRecentSearch = (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    setRecentSearches((prev) => [trimmed, ...prev.filter((q) => q.toLowerCase() !== trimmed.toLowerCase())].slice(0, 8));
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
  };

  const addSeries = (newSeries: Partial<ManhwaSeries>) => {
    const slug = newSeries.title ? newSeries.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') : `series-${Date.now()}`;
    const fullSeries: ManhwaSeries = {
      id: `s-${Date.now()}`,
      slug,
      title: newSeries.title || 'Untitled Series',
      nativeTitle: newSeries.nativeTitle || '',
      coverUrl: newSeries.coverUrl || 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80',
      genres: newSeries.genres && newSeries.genres.length > 0 ? newSeries.genres : ['Action', 'Fantasy'],
      status: newSeries.status || 'Ongoing',
      releaseSchedule: newSeries.releaseSchedule || 'MON',
      author: newSeries.author || 'Staff Writer',
      artist: newSeries.artist || 'Studio Alpha',
      rating: 4.80,
      totalRatings: 100,
      rank: seriesList.length + 1,
      popularityScore: 70,
      synopsis: newSeries.synopsis || 'A newly serialized manhwa title on MANHWAS.',
      totalChapters: newSeries.totalChapters || 1,
      latestChapter: newSeries.totalChapters || 1,
      latestChapterDate: 'Just now',
      releaseYear: 2026,
      viewCount: '1.2K',
      bookmarkCount: '340',
      rankingMovement: { type: 'new' },
      chapters: [
        {
          id: `${slug}-ch-1`,
          seriesId: `s-${Date.now()}`,
          seriesSlug: slug,
          chapterNumber: 1,
          title: 'Prologue: The Journey Begins',
          releaseDate: 'Just now',
          pageCount: 18,
          isNew: true,
          pages: [
            'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1000&q=80',
          ],
        },
      ],
    };
    setSeriesList((prev) => [fullSeries, ...prev]);
    showToast('Series published successfully');
  };

  const deleteSeries = (id: string) => {
    setSeriesList((prev) => prev.filter((s) => s.id !== id));
    showToast('Series removed');
  };

  return (
    <AppContext.Provider
      value={{
        currentPath,
        navigate,
        seriesList,
        getSeriesBySlug,
        getChapter,
        bookmarkedSlugs,
        toggleBookmark,
        isBookmarked,
        readingProgress,
        updateReadingProgress,
        preferences,
        updatePreferences,
        recentSearches,
        addRecentSearch,
        clearRecentSearches,
        toast,
        showToast,
        addSeries,
        deleteSeries,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
