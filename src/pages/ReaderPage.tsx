import React from 'react';
import { useApp } from '../context/AppContext';
import { Reader } from '../components/reader/Reader';
import { EmptyState } from '../components/ui/EmptyState';

interface ReaderPageProps {
  seriesSlug: string;
  chapterNumber: number;
}

export const ReaderPage: React.FC<ReaderPageProps> = ({ seriesSlug, chapterNumber }) => {
  const { getChapter, navigate } = useApp();

  const data = getChapter(seriesSlug, chapterNumber);

  if (!data || !data.series || !data.chapter) {
    return (
      <div className="min-h-screen bg-[#101010] text-[#F5F3EE] flex items-center justify-center p-6">
        <EmptyState
          type="chapters"
          title="Chapter Not Found"
          description="This chapter may have been archived or is not yet serialized."
          actionText="Back to Series"
          onAction={() => navigate(`/series/${seriesSlug}`)}
        />
      </div>
    );
  }

  return <Reader series={data.series} chapter={data.chapter} />;
};
