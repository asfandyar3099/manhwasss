import React from 'react';
import { useApp } from '../../context/AppContext';
import { Home, Compass, Bookmark, User, Trophy, X, Shield, Search, Flame, Clock, Layers } from 'lucide-react';
import { GENRES_LIST } from '../../data/manhwaData';

interface MobileNavProps {
  drawerOpen: boolean;
  onCloseDrawer: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ drawerOpen, onCloseDrawer }) => {
  const { currentPath, navigate, bookmarkedSlugs } = useApp();

  const handleNav = (path: string) => {
    navigate(path);
    onCloseDrawer();
  };

  const bottomItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Browse', path: '/browse', icon: Compass },
    { label: 'Rankings', path: '/rankings', icon: Trophy },
    { label: 'Library', path: '/library', icon: Bookmark, badge: bookmarkedSlugs.length },
    { label: 'Account', path: '/account', icon: User },
  ];

  return (
    <>
      {/* Bottom Thumb Navigation Bar (Mobile only) */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#F7F6F2]/95 backdrop-blur-md border-t border-[#E3E0D9] px-2 py-1.5 pb-safe">
        <div className="flex items-center justify-around">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.path === '/'
                ? currentPath === '/'
                : currentPath.startsWith(item.path);

            return (
              <button
                key={item.path}
                onClick={() => handleNav(item.path)}
                className={`relative flex flex-col items-center justify-center py-1 px-3 min-w-[56px] transition-colors cursor-pointer ${
                  isActive ? 'text-[#D95743]' : 'text-[#6B6A66] hover:text-[#181817]'
                }`}
              >
                <div className="relative">
                  <Icon className="w-5 h-5" strokeWidth={isActive ? 2.3 : 1.8} />
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="absolute -top-1.5 -right-2.5 px-1 py-0.2 bg-[#D95743] text-white text-[9px] font-bold rounded-full min-w-[14px] text-center">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-medium tracking-tight mt-0.5">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Slide-out Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div
            onClick={onCloseDrawer}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
          />

          {/* Drawer Panel */}
          <div className="relative ml-auto w-[85%] max-w-sm bg-[#F7F6F2] h-full shadow-2xl flex flex-col z-10 border-l border-[#E3E0D9] overflow-y-auto">
            {/* Header */}
            <div className="p-4 border-b border-[#E3E0D9] flex items-center justify-between">
              <div className="flex items-center gap-1">
                <span className="font-extrabold text-lg tracking-tight text-[#181817]">
                  MANHWAS
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#D95743]" />
              </div>
              <button
                onClick={onCloseDrawer}
                className="p-1.5 rounded-sm text-[#6B6A66] hover:text-[#181817] hover:bg-[#EFEDE8]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Search CTA in Drawer */}
            <div className="p-4 border-b border-[#E3E0D9]">
              <button
                onClick={() => handleNav('/search')}
                className="w-full flex items-center gap-2.5 px-3 py-2 bg-white border border-[#E3E0D9] rounded-sm text-xs text-[#6B6A66] hover:border-[#181817] transition-all text-left cursor-pointer"
              >
                <Search className="w-4 h-4 text-[#92908A]" />
                <span>Search catalog...</span>
              </button>
            </div>

            {/* Navigation Sections */}
            <div className="p-4 space-y-6 flex-1">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#92908A] mb-2 px-2">
                  Discover
                </p>
                <div className="space-y-1">
                  <button
                    onClick={() => handleNav('/')}
                    className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-[#181817] hover:bg-[#EFEDE8] rounded-sm text-left cursor-pointer"
                  >
                    <Home className="w-4 h-4 text-[#6B6A66]" />
                    Home
                  </button>
                  <button
                    onClick={() => handleNav('/browse')}
                    className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-[#181817] hover:bg-[#EFEDE8] rounded-sm text-left cursor-pointer"
                  >
                    <Compass className="w-4 h-4 text-[#6B6A66]" />
                    Browse Catalog
                  </button>
                  <button
                    onClick={() => handleNav('/latest')}
                    className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-[#181817] hover:bg-[#EFEDE8] rounded-sm text-left cursor-pointer"
                  >
                    <Clock className="w-4 h-4 text-[#6B6A66]" />
                    Latest Releases
                  </button>
                  <button
                    onClick={() => handleNav('/popular')}
                    className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-[#181817] hover:bg-[#EFEDE8] rounded-sm text-left cursor-pointer"
                  >
                    <Flame className="w-4 h-4 text-[#6B6A66]" />
                    Popular Series
                  </button>
                  <button
                    onClick={() => handleNav('/rankings')}
                    className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-[#181817] hover:bg-[#EFEDE8] rounded-sm text-left cursor-pointer"
                  >
                    <Trophy className="w-4 h-4 text-[#6B6A66]" />
                    Top Rankings
                  </button>
                  <button
                    onClick={() => handleNav('/genres')}
                    className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-[#181817] hover:bg-[#EFEDE8] rounded-sm text-left cursor-pointer"
                  >
                    <Layers className="w-4 h-4 text-[#6B6A66]" />
                    Genre Directory
                  </button>
                </div>
              </div>

              {/* Popular Genres Quick List */}
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#92908A] mb-2 px-2">
                  Popular Genres
                </p>
                <div className="flex flex-wrap gap-1.5 px-2">
                  {GENRES_LIST.slice(0, 8).map((g) => (
                    <button
                      key={g.name}
                      onClick={() => handleNav(`/genres/${g.name.toLowerCase().replace(/\s+/g, '-')}`)}
                      className="text-xs px-2.5 py-1 rounded-sm bg-[#EFEDE8] text-[#6B6A66] hover:bg-[#E5E2DA] hover:text-[#181817] transition-colors cursor-pointer"
                    >
                      {g.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Admin Desk Link */}
              <div className="pt-4 border-t border-[#E3E0D9]">
                <button
                  onClick={() => handleNav('/admin')}
                  className="w-full flex items-center gap-3 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#6B6A66] hover:text-[#181817] hover:bg-[#EFEDE8] rounded-sm text-left cursor-pointer"
                >
                  <Shield className="w-4 h-4 text-[#D95743]" />
                  Admin Portal Prototype
                </button>
              </div>
            </div>

            {/* Footer note in drawer */}
            <div className="p-4 border-t border-[#E3E0D9] text-[11px] text-[#92908A]">
              MANHWAS.SITE · Stage 1 Frontend
            </div>
          </div>
        </div>
      )}
    </>
  );
};
