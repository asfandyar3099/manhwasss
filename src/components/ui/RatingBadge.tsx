import React from 'react';
import { Star } from 'lucide-react';

interface RatingBadgeProps {
  rating: number;
  totalRatings?: number;
  size?: 'sm' | 'md' | 'lg';
  showCount?: boolean;
}

export const RatingBadge: React.FC<RatingBadgeProps> = ({
  rating,
  totalRatings,
  size = 'sm',
  showCount = false,
}) => {
  return (
    <div className="inline-flex items-center gap-1 text-[#181817] font-medium">
      <Star
        className={`fill-[#D95743] text-[#D95743] ${
          size === 'sm' ? 'w-3 h-3' : size === 'md' ? 'w-3.5 h-3.5' : 'w-4 h-4'
        }`}
      />
      <span className={size === 'sm' ? 'text-xs' : size === 'md' ? 'text-sm' : 'text-base font-semibold'}>
        {rating.toFixed(2)}
      </span>
      {showCount && totalRatings && (
        <span className="text-[#92908A] text-xs font-normal">
          ({totalRatings >= 1000 ? `${(totalRatings / 1000).toFixed(1)}k` : totalRatings})
        </span>
      )}
    </div>
  );
};
