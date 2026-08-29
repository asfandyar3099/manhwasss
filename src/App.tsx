import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { MobileNav } from './components/layout/MobileNav';
import { Footer } from './components/layout/Footer';
import { Toast } from './components/ui/Toast';

// Pages
import { HomePage } from './pages/HomePage';
import { BrowsePage } from './pages/BrowsePage';
import { LatestPage } from './pages/LatestPage';
import { PopularPage } from './pages/PopularPage';
import { RankingsPage } from './pages/RankingsPage';
import { GenresDirectoryPage } from './pages/GenresDirectoryPage';
import { GenreDetailPage } from './pages/GenreDetailPage';
import { SearchPage } from './pages/SearchPage';
import { SeriesDetailPage } from './pages/SeriesDetailPage';
import { ReaderPage } from './pages/ReaderPage';
import { LibraryPage } from './pages/LibraryPage';
import { AccountPage } from './pages/AccountPage';
import { AdminPage } from './pages/AdminPage';
import { NotFoundPage } from './pages/NotFoundPage';

const AppContent: React.FC = () => {
  const { currentPath } = useApp();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Route matching logic
  const renderCurrentRoute = () => {
    // 1. Reader Route: /read/[seriesSlug]/[chapterNumber]
    if (currentPath.startsWith('/read/')) {
      const parts = currentPath.split('/').filter(Boolean);
      const seriesSlug = parts[1] || 'the-ashen-crown';
      const chapterNumber = parseInt(parts[2] || '1', 10) || 1;
      return <ReaderPage seriesSlug={seriesSlug} chapterNumber={chapterNumber} />;
    }

    // 2. Series Detail Route: /series/[slug]
    if (currentPath.startsWith('/series/')) {
      const parts = currentPath.split('/').filter(Boolean);
      const seriesSlug = parts[1] || '';
      return <SeriesDetailPage seriesSlug={seriesSlug} />;
    }

    // 3. Genre Detail Route: /genres/[slug]
    if (currentPath.startsWith('/genres/') && currentPath !== '/genres') {
      const parts = currentPath.split('/').filter(Boolean);
      const genreSlug = parts[1] || '';
      return <GenreDetailPage genreSlug={genreSlug} />;
    }

    // Standard static routes
    switch (currentPath) {
      case '/':
      case '':
        return <HomePage />;
      case '/browse':
        return <BrowsePage />;
      case '/latest':
        return <LatestPage />;
      case '/popular':
        return <PopularPage />;
      case '/rankings':
        return <RankingsPage />;
      case '/genres':
        return <GenresDirectoryPage />;
      case '/search':
        return <SearchPage />;
      case '/library':
        return <LibraryPage />;
      case '/account':
        return <AccountPage />;
      case '/admin':
      case '/admin/series':
      case '/admin/series/new':
      case '/admin/chapters':
        return <AdminPage />;
      default:
        return <NotFoundPage />;
    }
  };

  // If inside the reader, render only the reader without website navbar/footer
  const isReaderView = currentPath.startsWith('/read/');

  if (isReaderView) {
    return (
      <div className="min-h-screen bg-[#101010]">
        {renderCurrentRoute()}
        <Toast />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#181817]">
      {/* Desktop & Mobile Top Header */}
      <Navbar onOpenMobileMenu={() => setMobileDrawerOpen(true)} />

      {/* Main Page Content */}
      <main className="max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 flex-1">
        {renderCurrentRoute()}
      </main>

      {/* Editorial Footer */}
      <Footer />

      {/* Mobile Navigation Drawer & Bottom Thumb Bar */}
      <MobileNav
        drawerOpen={mobileDrawerOpen}
        onCloseDrawer={() => setMobileDrawerOpen(false)}
      />

      {/* Toast Notification Container */}
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
