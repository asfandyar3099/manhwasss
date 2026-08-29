import React from 'react';
import { BookOpen, SearchX, BookmarkX, Layers } from 'lucide-react';

interface EmptyStateProps {
  type?: 'search' | 'library' | 'chapters' | 'generic';
  title?: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  type = 'generic',
  title,
  description,
  actionText,
  onAction,
}) => {
  const getIcon = () => {
    switch (type) {
      case 'search':
        return <SearchX className="w-8 h-8 text-[#92908A]" strokeWidth={1.5} />;
      case 'library':
        return <BookmarkX className="w-8 h-8 text-[#92908A]" strokeWidth={1.5} />;
      case 'chapters':
        return <BookOpen className="w-8 h-8 text-[#92908A]" strokeWidth={1.5} />;
      default:
        return <Layers className="w-8 h-8 text-[#92908A]" strokeWidth={1.5} />;
    }
  };

  const defaultTitle =
    type === 'search'
      ? 'No stories found'
      : type === 'library'
      ? 'Your library is empty'
      : type === 'chapters'
      ? 'No chapters published yet'
      : 'No content available';

  const defaultDesc =
    type === 'search'
      ? 'Try searching for another title, author, or genre keyword.'
      : type === 'library'
      ? 'Bookmark series while browsing to track your reading progress and updates.'
      : type === 'chapters'
      ? 'Check back soon for new serialized updates from the editorial team.'
      : 'There are no items to display right now.';

  return (
    <div className="py-16 px-4 text-center flex flex-col items-center justify-center max-w-md mx-auto">
      <div className="w-14 h-14 rounded-full bg-[#EFEDE8] flex items-center justify-center mb-4">
        {getIcon()}
      </div>
      <h3 className="text-base font-semibold text-[#181817] mb-1">
        {title || defaultTitle}
      </h3>
      <p className="text-sm text-[#6B6A66] mb-6 leading-relaxed">
        {description || defaultDesc}
      </p>
      {actionText && onAction && (
        <button
          onClick={onAction}
          className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide uppercase bg-[#181817] text-[#F7F6F2] hover:bg-[#232321] transition-colors rounded-sm cursor-pointer"
        >
          {actionText}
        </button>
      )}
    </div>
  );
};
