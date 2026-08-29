import React from 'react';
import { ManhwaSeries } from '../../types';
import { SeriesCard } from '../series/SeriesCard';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface CompletedSectionProps {
  seriesList: ManhwaSeries[];
}

export const CompletedSection: React.FC<CompletedSectionProps> = ({ seriesList }) => {
  const { navigate } = useApp();
  const completedList = seriesList.filter((s) => s.status === 'Completed' || s.isCompleted).slice(0, 6);

  if (completedList.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between border-b border-[#E3E0D9] pb-3">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-[#D95743]" />
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#181817]">
              Completed Series
            </h2>
          </div>
        </div>
        <button
          onClick={() => navigate('/browse?status=Completed')}
          className="text-xs font-semibold uppercase tracking-wider text-[#6B6A66] hover:text-[#181817] flex items-center gap-1 transition-colors cursor-pointer"
        >
          <span>All Completed</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
        {completedList.map((series) => (
          <SeriesCard key={series.id} series={series} />
        ))}
      </div>
    </section>
  );
};
