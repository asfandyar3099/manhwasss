export type Genre =
  | 'Action'
  | 'Adventure'
  | 'Comedy'
  | 'Drama'
  | 'Fantasy'
  | 'Romance'
  | 'Historical'
  | 'Horror'
  | 'Mystery'
  | 'Psychological'
  | 'School Life'
  | 'Slice of Life'
  | 'Sports'
  | 'Supernatural'
  | 'Thriller'
  | 'Sci-Fi';

export type SeriesStatus = 'Ongoing' | 'Completed' | 'Hiatus';
export type ReleaseDay = 'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT' | 'SUN';

export interface RankingMovement {
  type: 'up' | 'down' | 'new' | 'same';
  count?: number;
}

export interface Chapter {
  id: string;
  seriesId: string;
  seriesSlug: string;
  chapterNumber: number;
  title: string;
  releaseDate: string; // e.g. "2 hours ago", "Yesterday", "2026-08-14"
  pageCount: number;
  isRead?: boolean;
  readProgress?: number; // 0 - 100
  isNew?: boolean;
  pages: string[];
}

export interface ManhwaSeries {
  id: string;
  slug: string;
  title: string;
  nativeTitle?: string;
  coverUrl: string;
  bannerUrl?: string;
  accentColor?: string;
  genres: Genre[];
  status: SeriesStatus;
  releaseSchedule: ReleaseDay;
  author: string;
  artist: string;
  rating: number; // e.g. 4.88
  totalRatings: number;
  rank: number;
  popularityScore: number;
  synopsis: string;
  totalChapters: number;
  latestChapter: number;
  latestChapterDate: string;
  releaseYear: number;
  viewCount: string; // e.g. "4.2M"
  bookmarkCount: string; // e.g. "128K"
  isFeatured?: boolean;
  isStaffPick?: boolean;
  isCompleted?: boolean;
  isTrending?: boolean;
  rankingMovement: RankingMovement;
  editorialNote?: string;
  chapters?: Chapter[];
}

export interface ReadingProgress {
  seriesId: string;
  seriesSlug: string;
  seriesTitle: string;
  coverUrl: string;
  genre: Genre;
  chapterId: string;
  chapterNumber: number;
  chapterTitle: string;
  progressPercent: number;
  lastReadAt: string;
}

export interface LibraryEntry {
  seriesId: string;
  seriesSlug: string;
  status: 'reading' | 'bookmarked' | 'completed' | 'plan_to_read';
  addedAt: string;
  lastReadChapter?: number;
}

export interface SearchFilterState {
  query: string;
  genre: string;
  status: string;
  sort: 'popular' | 'latest' | 'rating' | 'az' | 'chapters';
  releaseDay: string;
  ratingMin: number;
  page: number;
}

export interface UserPreferences {
  readerWidth: 'compact' | 'standard' | 'wide' | 'full';
  readingMode: 'vertical' | 'paged';
  brightness: number;
  autoScroll: boolean;
  autoScrollSpeed: number;
  theme: 'dark' | 'dim' | 'light';
  showPageNumbers: boolean;
}

export interface AdminStats {
  totalSeries: number;
  publishedChapters: number;
  totalReaders: string;
  monthlyPageViews: string;
  dailyActiveUsers: string;
  averageReadTime: string;
}
