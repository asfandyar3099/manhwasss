import React from 'react';

interface GenreBadgeProps {
  genre: string;
  size?: 'sm' | 'md';
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
  selected?: boolean;
}

export const GenreBadge: React.FC<GenreBadgeProps> = ({
  genre,
  size = 'sm',
  onClick,
  className = '',
  selected = false,
}) => {
  const isClickable = Boolean(onClick);

  return (
    <span
      onClick={onClick}
      className={`inline-flex items-center font-medium transition-colors select-none ${
        size === 'sm'
          ? 'text-[11px] px-2 py-0.5 rounded-sm'
          : 'text-[13px] px-2.5 py-1 rounded-sm'
      } ${
        selected
          ? 'bg-[#181817] text-[#F7F6F2]'
          : 'bg-[#EFEDE8] text-[#6B6A66] hover:bg-[#E5E2DA] hover:text-[#181817]'
      } ${isClickable ? 'cursor-pointer' : ''} ${className}`}
    >
      {genre}
    </span>
  );
};
