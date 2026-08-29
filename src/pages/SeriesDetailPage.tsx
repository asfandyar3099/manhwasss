import React from 'react';
import { useApp } from '../context/AppContext';
import { SeriesHeader } from '../components/series/SeriesHeader';
import { ChapterList } from '../components/series/ChapterList';
import { SeriesCard } from '../components/series/SeriesCard';
import { EmptyState } from '../components/ui/EmptyState';
import { Sparkles } from 'lucide-react';

interface SeriesDetailPageProps {
  seriesSlug: string;
}

export const SeriesDetailPage: React.FC<SeriesDetailPageProps> = ({ seriesSlug }) => {
  const { getSeriesBySlug, seriesList, navigate } = useApp();
  const series = getSeriesBySlug(seriesSlug);

  if (!series) {
    return (
      <EmptyState
        type="generic"
        title="Series not found"
        description="The requested manhwa title may have been moved or unpublished."
        actionText="Back to Catalog"
        onAction={() => navigate('/browse')}
      />
    );
  }

  // Related titles sharing the same primary genre
  const relatedSeries = seriesList
    .filter(
      (s) => s.slug !== series.slug && s.genres.some((g) => series.genres.includes(g))
    )
    .slice(0, 6);

  return (
    <div className="space-y-12 max-w-6xl mx-auto">
      {/* Main Header & Overview */}
      <SeriesHeader series={series} />

      {/* Chapters Section */}
      <ChapterList series={series} />

      {/* Related Titles */}
      {relatedSeries.length > 0 && (
        <section className="space-y-4 pt-6 border-t border-[#E3E0D9]">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#D95743]" />
            <h2 className="text-xl font-bold tracking-tight text-[#181817]">
              Readers Also Enjoyed
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3.5 sm:gap-4">
            {relatedSeries.map((item) => (
              <SeriesCard key={item.id} series={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
