import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, Bookmark, User, Menu, X, Shield, ArrowRight } from 'lucide-react';

interface NavbarProps {
  onOpenMobileMenu: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenMobileMenu }) => {
  const { currentPath, navigate, bookmarkedSlugs, seriesList, addRecentSearch } = useApp();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Browse', path: '/browse' },
    { label: 'Latest', path: '/latest' },
    { label: 'Popular', path: '/popular' },
    { label: 'Rankings', path: '/rankings' },
    { label: 'Genres', path: '/genres' },
  ];

  // Filter live matching series for instant dropdown
  const quickSearchResults = searchQuery.trim()
    ? seriesList
        .filter(
          (s) =>
            s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.genres.some((g) => g.toLowerCase().includes(searchQuery.toLowerCase()))
        )
        .slice(0, 5)
    : [];

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  // Click outside to close quick search
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      addRecentSearch(searchQuery.trim());
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
    }
  };

  const handleSelectSeries = (slug: string) => {
    if (searchQuery.trim()) {
      addRecentSearch(searchQuery.trim());
    }
    navigate(`/series/${slug}`);
    setSearchOpen(false);
    setSearchQuery('');
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F7F6F2]/95 backdrop-blur-md border-b border-[#E3E0D9]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4">
        {/* Left: Brand Wordmark */}
        <div className="flex items-center gap-8">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-1 text-left cursor-pointer group select-none"
          >
            <span className="font-extrabold text-xl md:text-2xl tracking-tighter text-[#181817] group-hover:text-[#D95743] transition-colors">
              MANHWAS
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#D95743] mb-2 inline-block" />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive =
                link.path === '/'
                  ? currentPath === '/'
                  : currentPath.startsWith(link.path);

              return (
                <button
                  key={link.path}
                  onClick={() => navigate(link.path)}
                  className={`px-3 py-1.5 text-[13.5px] font-medium tracking-normal transition-colors rounded-sm cursor-pointer ${
                    isActive
                      ? 'text-[#181817] bg-[#EAE8E1]'
                      : 'text-[#6B6A66] hover:text-[#181817] hover:bg-[#EFEDE8]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right: Search, Library, Account, Admin */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Search Bar / Popover */}
          <div ref={searchContainerRef} className="relative">
            {searchOpen ? (
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center bg-white border border-[#181817] rounded-sm px-2.5 py-1 w-64 md:w-80 shadow-sm"
              >
                <Search className="w-4 h-4 text-[#6B6A66] shrink-0 mr-2" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search series, author, genre..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-xs md:text-sm bg-transparent text-[#181817] placeholder:text-[#92908A] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="text-[#92908A] hover:text-[#181817] ml-1 p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </form>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-sm text-xs font-medium text-[#6B6A66] hover:text-[#181817] hover:bg-[#EFEDE8] border border-transparent hover:border-[#E3E0D9] transition-all cursor-pointer"
                title="Search (Click to type)"
              >
                <Search className="w-4 h-4" />
                <span className="hidden md:inline">Search</span>
              </button>
            )}

            {/* Quick Search Live Results Dropdown */}
            {searchOpen && searchQuery.trim() && (
              <div className="absolute right-0 top-full mt-1.5 w-80 md:w-96 bg-white border border-[#E3E0D9] rounded-[6px] shadow-lg overflow-hidden z-50 animate-in fade-in duration-100">
                <div className="p-2 border-b border-[#EFEDE8] flex items-center justify-between text-[11px] font-semibold uppercase text-[#92908A] tracking-wider">
                  <span>Results for "{searchQuery}"</span>
                  <button
                    onClick={handleSearchSubmit}
                    className="text-[#D95743] hover:underline flex items-center gap-0.5 font-medium cursor-pointer"
                  >
                    View all <ArrowRight className="w-3 h-3 inline" />
                  </button>
                </div>
                {quickSearchResults.length > 0 ? (
                  <div className="divide-y divide-[#EFEDE8] max-h-80 overflow-y-auto">
                    {quickSearchResults.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => handleSelectSeries(item.slug)}
                        className="flex items-center gap-3 p-2.5 hover:bg-[#F7F6F2] cursor-pointer transition-colors"
                      >
                        <img
                          src={item.coverUrl}
                          alt={item.title}
                          className="w-9 h-12 object-cover rounded-[3px] bg-[#EFEDE8]"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-[#181817] truncate">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-[#6B6A66] truncate">
                            {item.genres.join(' · ')}
                          </p>
                          <p className="text-[10px] text-[#92908A]">
                            ★ {item.rating.toFixed(2)} · Ch. {item.latestChapter}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 text-center text-xs text-[#6B6A66]">
                    No immediate match. Press Enter to search catalog.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Library button */}
          <button
            onClick={() => navigate('/library')}
            className={`relative p-2 rounded-sm transition-colors cursor-pointer ${
              currentPath === '/library'
                ? 'bg-[#181817] text-[#F7F6F2]'
                : 'text-[#6B6A66] hover:text-[#181817] hover:bg-[#EFEDE8]'
            }`}
            title="Library"
          >
            <Bookmark className="w-4 h-4" />
            {bookmarkedSlugs.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#D95743] text-white text-[10px] font-bold flex items-center justify-center">
                {bookmarkedSlugs.length}
              </span>
            )}
          </button>

          {/* Account button */}
          <button
            onClick={() => navigate('/account')}
            className={`p-2 rounded-sm transition-colors cursor-pointer ${
              currentPath === '/account'
                ? 'bg-[#181817] text-[#F7F6F2]'
                : 'text-[#6B6A66] hover:text-[#181817] hover:bg-[#EFEDE8]'
            }`}
            title="Account Profile"
          >
            <User className="w-4 h-4" />
          </button>

          {/* Admin link */}
          <button
            onClick={() => navigate('/admin')}
            className={`hidden sm:flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium tracking-wide uppercase border rounded-sm transition-colors cursor-pointer ${
              currentPath.startsWith('/admin')
                ? 'bg-[#181817] text-[#F7F6F2] border-[#181817]'
                : 'border-[#E3E0D9] text-[#6B6A66] hover:text-[#181817] hover:border-[#181817]'
            }`}
            title="Admin Desk"
          >
            <Shield className="w-3 h-3" />
            <span>Admin</span>
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={onOpenMobileMenu}
            className="lg:hidden p-2 rounded-sm text-[#181817] hover:bg-[#EFEDE8] transition-colors cursor-pointer"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
