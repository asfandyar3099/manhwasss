import React from 'react';
import { ManhwaSeries } from '../../types';
import { useApp } from '../../context/AppContext';
import { Clock, ArrowRight, BookOpen } from 'lucide-react';

interface LatestUpdatesProps {
  seriesList: ManhwaSeries[];
}

export const LatestUpdates: React.FC<LatestUpdatesProps> = ({ seriesList }) => {
  const { navigate } = useApp();
  // Take first 6 recently updated series
  const latestSeries = seriesList.slice(0, 6);

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between border-b border-[#E3E0D9] pb-3">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-[#D95743]" />
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#181817]">
            Latest Updates
          </h2>
        </div>
        <button
          onClick={() => navigate('/latest')}
          className="text-xs font-semibold uppercase tracking-wider text-[#6B6A66] hover:text-[#181817] flex items-center gap-1 transition-colors cursor-pointer"
        >
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Clean 2-column or 3-column editorial rows */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {latestSeries.map((series) => (
          <div
            key={series.id}
            onClick={() => navigate(`/series/${series.slug}`)}
            className="group flex items-center justify-between p-2.5 rounded-[8px] bg-white border border-[#E3E0D9] hover:border-[#C8C5BD] hover:shadow-xs transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0 pr-2">
              <div className="relative w-12 h-16 shrink-0 rounded-[4px] overflow-hidden bg-[#EFEDE8]">
                <img
                  src={series.coverUrl}
                  alt={series.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  loading="lazy"
                />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#92908A]">
                  {series.genres[0]}
                </span>
                <h3 className="text-sm font-semibold text-[#181817] truncate group-hover:text-[#D95743] transition-colors">
                  {series.title}
                </h3>
                <p className="text-xs font-medium text-[#181817] mt-0.5">
                  Chapter {series.latestChapter}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-end shrink-0 pl-2">
              <span className="text-[11px] font-medium text-[#D95743] bg-[#FBF0EE] px-2 py-0.5 rounded-full">
                {series.latestChapterDate}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/read/${series.slug}/${series.latestChapter}`);
                }}
                className="mt-1.5 p-1 rounded hover:bg-[#EFEDE8] text-[#6B6A66] hover:text-[#181817] transition-colors"
                title="Read Chapter"
              >
                <BookOpen className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
