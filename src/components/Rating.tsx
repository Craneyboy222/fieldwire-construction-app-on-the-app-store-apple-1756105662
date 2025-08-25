import React, { useState } from 'react';

interface RatingProps {
  initialRating?: number;
  maxRating: number;
  onRate: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ initialRating = 0, maxRating, onRate }) => {
  const [rating, setRating] = useState(initialRating);

  const handleRating = (rate: number) => {
    setRating(rate);
    onRate(rate);
  };

  return (
    <div className="flex items-center">
      {[...Array(maxRating)].map((_, index) => (
        <span
          key={index}
          onClick={() => handleRating(index + 1)}
          className={`cursor-pointer ${index < rating ? 'text-yellow-500' : 'text-gray-300'}`}
          aria-label={`Rate ${index + 1} out of ${maxRating}`}
        >
          ★
        </span>
      ))}
    </div>
  );
};

export default Rating;