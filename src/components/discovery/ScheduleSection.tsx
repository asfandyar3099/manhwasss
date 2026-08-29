import React, { useState } from 'react';
import { ManhwaSeries, ReleaseDay } from '../../types';
import { SeriesCard } from '../series/SeriesCard';
import { Calendar } from 'lucide-react';

interface ScheduleSectionProps {
  seriesList: ManhwaSeries[];
}

export const ScheduleSection: React.FC<ScheduleSectionProps> = ({ seriesList }) => {
  const days: (ReleaseDay | 'COMPLETED')[] = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN', 'COMPLETED'];
  
  // Default to today's weekday in local time
  const currentDayIndex = new Date().getDay(); // 0 is Sunday, 1 is Monday...
  const dayMap: (ReleaseDay | 'COMPLETED')[] = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const todayCode = dayMap[currentDayIndex] || 'MON';

  const [activeDay, setActiveDay] = useState<ReleaseDay | 'COMPLETED'>(todayCode);

  const filteredSeries = seriesList.filter((s) => {
    if (activeDay === 'COMPLETED') {
      return s.status === 'Completed' || s.isCompleted;
    }
    return s.releaseSchedule === activeDay && s.status !== 'Completed';
  });

  return (
    <section className="space-y-3.5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#E3E0D9] pb-2.5">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#D95743]" />
          <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#181817]">
            Serialization Calendar
          </h2>
        </div>

        {/* Days selector */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          {days.map((day) => {
            const isToday = day === todayCode;
            const isSelected = activeDay === day;

            return (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={`relative px-2.5 py-1 text-xs font-semibold tracking-wider uppercase rounded-[2px] transition-colors whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-[#181817] text-[#F7F6F2]'
                    : 'text-[#6B6A66] hover:text-[#181817] hover:bg-[#EFEDE8]'
                }`}
              >
                <span>{day}</span>
                {isToday && !isSelected && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#D95743]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid of series scheduled for this day */}
      {filteredSeries.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-3.5">
          {filteredSeries.map((series) => (
            <SeriesCard key={series.id} series={series} />
          ))}
        </div>
      ) : (
        <div className="py-10 text-center text-xs text-[#92908A] bg-white rounded-[3px] border border-[#E3E0D9]">
          No serialization drops scheduled for {activeDay}. Check back for upcoming releases.
        </div>
      )}
    </section>
  );
};

