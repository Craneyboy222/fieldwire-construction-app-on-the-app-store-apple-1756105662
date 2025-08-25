import React from 'react';
import { StarIcon } from '@heroicons/react/solid';

interface ReviewProps {
  rating: number;
  count: number;
}

const Review: React.FC<ReviewProps> = ({ rating, count }) => {
  const stars = Array.from({ length: 5 }, (_, i) => i < rating);

  return (
    <div className="flex items-center">
      {stars.map((filled, index) => (
        <StarIcon
          key={index}
          className={`h-5 w-5 ${filled ? 'text-yellow-500' : 'text-gray-300'}`}
          aria-hidden="true"
        />
      ))}
      <span className="ml-2 text-sm text-gray-600">({count} reviews)</span>
    </div>
  );
};

export default Review;
