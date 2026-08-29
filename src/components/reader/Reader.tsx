import React, { useState, useEffect, useRef } from 'react';
import { Chapter, ManhwaSeries } from '../../types';
import { useApp } from '../../context/AppContext';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Settings,
  Maximize,
  Minimize,
  List,
  Sun,
  Moon,
  Bookmark,
  Share2,
  X,
  Star,
  CheckCircle2,
} from 'lucide-react';

interface ReaderProps {
  series: ManhwaSeries;
  chapter: Chapter;
}

export const Reader: React.FC<ReaderProps> = ({ series, chapter }) => {
  const { navigate, updateReadingProgress, preferences, updatePreferences, isBookmarked, toggleBookmark, showToast } = useApp();

  const [controlsVisible, setControlsVisible] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [chapterDrawerOpen, setChapterDrawerOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hasRated, setHasRated] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const bookmarked = isBookmarked(series.slug);

  const chapters = series.chapters || [];
  const currentChapterIndex = chapters.findIndex((c) => c.chapterNumber === chapter.chapterNumber);
  const prevChapter = currentChapterIndex > 0 ? chapters[currentChapterIndex - 1] : null;
  const nextChapter = currentChapterIndex < chapters.length - 1 ? chapters[currentChapterIndex + 1] : null;

  // Track scroll progress & auto-update reading progress in state
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        const percent = Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100)));
        setScrollProgress(percent);
        updateReadingProgress(series.slug, chapter.chapterNumber, percent);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [series.slug, chapter.chapterNumber]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && prevChapter) {
        navigate(`/read/${series.slug}/${prevChapter.chapterNumber}`);
      } else if (e.key === 'ArrowRight' && nextChapter) {
        navigate(`/read/${series.slug}/${nextChapter.chapterNumber}`);
      } else if (e.key === 'Escape') {
        setChapterDrawerOpen(false);
        setSettingsOpen(false);
      } else if (e.key === ' ') {
        setControlsVisible((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [series.slug, prevChapter, nextChapter]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const getContainerWidthClass = () => {
    switch (preferences.readerWidth) {
      case 'compact':
        return 'max-w-[640px]';
      case 'wide':
        return 'max-w-[960px]';
      case 'full':
        return 'max-w-full';
      case 'standard':
      default:
        return 'max-w-[780px]';
    }
  };

  // Realistic manhwa panel artworks for this chapter
  const panelImages = [
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1514533450685-4493e01d1fdc?auto=format&fit=crop&w=1200&q=85',
  ];

  return (
    <div
      ref={containerRef}
      className={`min-h-screen bg-[#101010] text-[#F5F3EE] reader-dark relative select-none ${
        preferences.theme === 'light' ? 'bg-[#FAF9F6] text-[#181817]' : ''
      }`}
    >
      {/* Top Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-[#1F1F1F] z-50">
        <div
          className="h-full bg-[#D95743] transition-all duration-100"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating / Sticky Reader Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 bg-[#141414]/95 backdrop-blur-md border-b border-[#232321] transition-transform duration-200 ${
          controlsVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          {/* Left: Back & Title */}
          <div className="flex items-center gap-3 min-w-0 pr-2">
            <button
              onClick={() => navigate(`/series/${series.slug}`)}
              className="p-1.5 rounded-[2px] text-[#A7A7A2] hover:text-white hover:bg-[#232321] transition-colors cursor-pointer"
              title="Return to series overview"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <p
                onClick={() => navigate(`/series/${series.slug}`)}
                className="text-xs text-[#A7A7A2] truncate hover:text-white cursor-pointer"
              >
                {series.title}
              </p>
              <h1 className="text-xs sm:text-sm font-semibold text-[#F5F3EE] truncate">
                Chapter {chapter.chapterNumber} — {chapter.title}
              </h1>
            </div>
          </div>

          {/* Right: Controls & Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Chapter Drawer Toggle */}
            <button
              onClick={() => setChapterDrawerOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-[2px] text-xs font-semibold text-[#A7A7A2] hover:text-white hover:bg-[#232321] transition-colors cursor-pointer"
              title="Chapter list"
            >
              <List className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Chapters</span>
            </button>

            {/* Bookmark button */}
            <button
              onClick={() => toggleBookmark(series.slug)}
              className={`p-2 rounded-[2px] text-xs transition-colors cursor-pointer ${
                bookmarked
                  ? 'text-[#D95743] hover:bg-[#232321]'
                  : 'text-[#A7A7A2] hover:text-white hover:bg-[#232321]'
              }`}
              title={bookmarked ? 'Saved to library' : 'Save to library'}
            >
              <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
            </button>

            {/* Settings Toggle */}
            <button
              onClick={() => setSettingsOpen((prev) => !prev)}
              className={`p-2 rounded-[2px] text-xs transition-colors cursor-pointer ${
                settingsOpen
                  ? 'text-white bg-[#232321]'
                  : 'text-[#A7A7A2] hover:text-white hover:bg-[#232321]'
              }`}
              title="Reader Settings"
            >
              <Settings className="w-4 h-4" />
            </button>

            {/* Fullscreen */}
            <button
              onClick={toggleFullscreen}
              className="hidden sm:block p-2 rounded-[2px] text-[#A7A7A2] hover:text-white hover:bg-[#232321] transition-colors cursor-pointer"
              title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            >
              {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Reader Settings Drawer/Modal */}
      {settingsOpen && (
        <div className="fixed top-16 right-4 z-50 w-72 bg-[#1B1B1B] border border-[#2B2B28] rounded-[3px] p-4 shadow-xl space-y-4 animate-in fade-in zoom-in-95 duration-150">
          <div className="flex items-center justify-between pb-2 border-b border-[#2B2B28]">
            <span className="text-xs font-bold uppercase tracking-wider text-[#A7A7A2]">
              Reader Layout
            </span>
            <button
              onClick={() => setSettingsOpen(false)}
              className="text-[#A7A7A2] hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Width Control */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-medium text-[#A7A7A2]">Reading Width</label>
            <div className="grid grid-cols-4 gap-1">
              {(['compact', 'standard', 'wide', 'full'] as const).map((w) => (
                <button
                  key={w}
                  onClick={() => updatePreferences({ readerWidth: w })}
                  className={`py-1 text-[10px] font-mono font-bold uppercase rounded-[2px] transition-colors cursor-pointer ${
                    preferences.readerWidth === w
                      ? 'bg-[#D95743] text-white'
                      : 'bg-[#232321] text-[#A7A7A2] hover:text-white'
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>

          {/* Background Theme */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-medium text-[#A7A7A2]">Canvas Atmosphere</label>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => updatePreferences({ theme: 'dark' })}
                className={`flex items-center justify-center gap-1.5 py-1.5 text-xs rounded-[2px] cursor-pointer ${
                  preferences.theme === 'dark'
                    ? 'bg-[#D95743] text-white'
                    : 'bg-[#232321] text-[#A7A7A2]'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>Onyx Dark</span>
              </button>
              <button
                onClick={() => updatePreferences({ theme: 'light' })}
                className={`flex items-center justify-center gap-1.5 py-1.5 text-xs rounded-[2px] cursor-pointer ${
                  preferences.theme === 'light'
                    ? 'bg-[#D95743] text-white'
                    : 'bg-[#232321] text-[#A7A7A2]'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Editorial Light</span>
              </button>
            </div>
          </div>

          <div className="pt-2 text-[11px] text-[#666660] border-t border-[#2B2B28]">
            Shortcut: <kbd className="px-1 py-0.5 bg-[#232321] rounded-[2px] text-[#A7A7A2]">Space</kbd> toggles toolbar.
          </div>
        </div>
      )}

      {/* Main Webtoon Artwork Canvas (Vertical Scrolling Strip) */}
      <main
        onClick={() => setControlsVisible((prev) => !prev)}
        className={`mx-auto ${getContainerWidthClass()} pt-16 pb-28 px-0 sm:px-4 cursor-default transition-all duration-300`}
      >
        {/* Chapter Header Banner within reading flow */}
        <div className="py-8 px-4 text-center border-b border-[#232321] mb-6">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#D95743]">
            {series.title}
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold mt-1 text-[#F5F3EE]">
            Chapter {chapter.chapterNumber}
          </h2>
          <p className="text-xs text-[#A7A7A2] mt-1">{chapter.title}</p>
        </div>

        {/* Comic Strip Webtoon Panels */}
        <div className="flex flex-col items-center bg-black border border-[#232321]">
          {panelImages.map((src, index) => (
            <div key={index} className="relative w-full overflow-hidden bg-[#141414]">
              <img
                src={src}
                alt={`Panel ${index + 1}`}
                className="w-full h-auto block select-none"
                loading={index < 2 ? 'eager' : 'lazy'}
              />
              <div className="h-[1px] bg-black/40 w-full" />
            </div>
          ))}
        </div>

        {/* End of Chapter Section */}
        <div className="mt-12 p-6 sm:p-8 bg-[#161616] border border-[#262624] rounded-[3px] text-center space-y-5">
          <div className="space-y-1">
            <CheckCircle2 className="w-7 h-7 text-[#D95743] mx-auto" />
            <h3 className="text-base sm:text-lg font-bold text-[#F5F3EE]">
              Chapter {chapter.chapterNumber} Completed
            </h3>
            <p className="text-xs text-[#A7A7A2]">
              {nextChapter ? `Next up: Chapter ${nextChapter.chapterNumber} — ${nextChapter.title}` : 'You are currently caught up to the latest release.'}
            </p>
          </div>

          {/* Quick Rating prompt */}
          <div className="py-2 border-y border-[#262624] flex items-center justify-center gap-3">
            <span className="text-xs text-[#A7A7A2]">Rate chapter:</span>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={(e) => {
                    e.stopPropagation();
                    setHasRated(true);
                    showToast('Rating recorded.');
                  }}
                  className="p-1 text-[#444440] hover:text-[#D95743] transition-colors cursor-pointer"
                >
                  <Star className={`w-4 h-4 ${hasRated ? 'fill-[#D95743] text-[#D95743]' : ''}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Chapter Navigation Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            {prevChapter && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/read/${series.slug}/${prevChapter.chapterNumber}`);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-[#232321] hover:bg-[#2B2B28] text-[#F5F3EE] text-xs font-semibold uppercase tracking-wider rounded-[2px] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Ch. {prevChapter.chapterNumber}</span>
              </button>
            )}

            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/series/${series.slug}`);
              }}
              className="px-4 py-2 bg-[#232321] hover:bg-[#2B2B28] text-[#F5F3EE] text-xs font-semibold uppercase tracking-wider rounded-[2px] transition-colors cursor-pointer"
            >
              Overview
            </button>

            {nextChapter ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/read/${series.slug}/${nextChapter.chapterNumber}`);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-[#D95743] hover:bg-[#B94736] text-white text-xs font-semibold uppercase tracking-wider rounded-[2px] transition-colors cursor-pointer"
              >
                <span>Read Ch. {nextChapter.chapterNumber}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate('/browse');
                }}
                className="px-4 py-2 bg-[#D95743] text-white text-xs font-semibold uppercase tracking-wider rounded-[2px] transition-colors cursor-pointer"
              >
                Catalogue
              </button>
            )}
          </div>
        </div>
      </main>

      {/* Floating Bottom Navigation Bar */}
      <div
        className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1.5 bg-[#1B1B1B]/95 backdrop-blur-md border border-[#2B2B28] px-2.5 py-1.5 rounded-[3px] shadow-2xl transition-transform duration-200 ${
          controlsVisible ? 'translate-y-0' : 'translate-y-24'
        }`}
      >
        <button
          onClick={() => prevChapter && navigate(`/read/${series.slug}/${prevChapter.chapterNumber}`)}
          disabled={!prevChapter}
          className={`p-1.5 rounded-[2px] transition-colors cursor-pointer ${
            prevChapter
              ? 'text-[#F5F3EE] hover:bg-[#2B2B28]'
              : 'text-[#444440] cursor-not-allowed'
          }`}
          title="Previous Chapter"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          onClick={() => setChapterDrawerOpen(true)}
          className="px-2.5 py-1 text-xs font-mono font-semibold text-[#F5F3EE] hover:bg-[#2B2B28] rounded-[2px] transition-colors cursor-pointer"
        >
          Ch. {chapter.chapterNumber}/{chapters.length}
        </button>

        <button
          onClick={() => nextChapter && navigate(`/read/${series.slug}/${nextChapter.chapterNumber}`)}
          disabled={!nextChapter}
          className={`p-1.5 rounded-[2px] transition-colors cursor-pointer ${
            nextChapter
              ? 'text-[#F5F3EE] hover:bg-[#2B2B28]'
              : 'text-[#444440] cursor-not-allowed'
          }`}
          title="Next Chapter"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Chapter Drawer / Selector Sidebar */}
      {chapterDrawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            onClick={() => setChapterDrawerOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
          />

          <div className="relative ml-auto w-full max-w-sm bg-[#161616] text-[#F5F3EE] h-full shadow-2xl flex flex-col z-10 border-l border-[#2B2B28]">
            <div className="p-4 border-b border-[#2B2B28] flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-[#F5F3EE]">All Issues</h3>
                <p className="text-xs text-[#A7A7A2] truncate">{series.title}</p>
              </div>
              <button
                onClick={() => setChapterDrawerOpen(false)}
                className="p-1 rounded-[2px] text-[#A7A7A2] hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-[#232321]">
              {chapters.map((ch) => {
                const isCurrent = ch.chapterNumber === chapter.chapterNumber;

                return (
                  <div
                    key={ch.id}
                    onClick={() => {
                      navigate(`/read/${series.slug}/${ch.chapterNumber}`);
                      setChapterDrawerOpen(false);
                    }}
                    className={`flex items-center justify-between p-3.5 hover:bg-[#232321] transition-colors cursor-pointer ${
                      isCurrent ? 'bg-[#232321] border-l-2 border-[#D95743]' : ''
                    }`}
                  >
                    <div>
                      <p className={`text-xs font-mono font-bold ${isCurrent ? 'text-[#D95743]' : 'text-[#F5F3EE]'}`}>
                        Chapter {ch.chapterNumber}
                      </p>
                      <p className="text-[11px] text-[#A7A7A2] truncate max-w-[200px]">
                        {ch.title}
                      </p>
                    </div>
                    <span className="text-[10px] font-mono text-[#666660]">{ch.releaseDate}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

