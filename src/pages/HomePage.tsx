import React from 'react';
import { useApp } from '../context/AppContext';
import { FeaturedStory } from '../components/discovery/FeaturedStory';
import { TrendingSection } from '../components/discovery/TrendingSection';
import { LatestUpdates } from '../components/discovery/LatestUpdates';
import { PopularSection } from '../components/discovery/PopularSection';
import { ScheduleSection } from '../components/discovery/ScheduleSection';
import { GenreSection } from '../components/discovery/GenreSection';
import { ContinueReading } from '../components/discovery/ContinueReading';
import { CompletedSection } from '../components/discovery/CompletedSection';
import { StaffPicks } from '../components/discovery/StaffPicks';

export const HomePage: React.FC = () => {
  const { seriesList } = useApp();

  const featuredSeries = seriesList.filter((s) => s.isFeatured || s.rank <= 3);

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* 1. Featured Story Discovery Area */}
      <FeaturedStory featuredList={featuredSeries} />

      {/* 2. Trending Now (Rank 1-5 Horizontal Discovery) */}
      <TrendingSection seriesList={seriesList} />

      {/* 3. Latest Chapter Updates */}
      <LatestUpdates seriesList={seriesList} />

      {/* 4. Continue Reading (if user has active history) */}
      <ContinueReading />

      {/* 5. Popular This Week (with genre tabs) */}
      <PopularSection seriesList={seriesList} />

      {/* 6. New This Week / Daily Schedule */}
      <ScheduleSection seriesList={seriesList} />

      {/* 7. Browse by Genre Grid */}
      <GenreSection />

      {/* 8. Completed Stories */}
      <CompletedSection seriesList={seriesList} />

      {/* 9. Worth Reading / Curated Editorial Staff Picks */}
      <StaffPicks seriesList={seriesList} />
    </div>
  );
};
