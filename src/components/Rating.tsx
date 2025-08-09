import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';

interface RatingProps {
  count: number;
  onRate: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ count, onRate }) => {
  const [rating, setRating] = useState(0);

  const handleRating = (rate: number) => {
    setRating(rate);
    onRate(rate);
  };

  return (
    <div className="flex">
      {[...Array(count)].map((_, i) => (
        <FaStar
          key={i}
          size={24}
          className={i < rating ? 'text-yellow-500' : 'text-gray-300'}
          onClick={() => handleRating(i + 1)}
          onKeyPress={(e) => e.key === 'Enter' && handleRating(i + 1)}
          tabIndex={0}
          role="button"
          aria-label={`Rate ${i + 1} star${i > 0 ? 's' : ''}`}
        />
      ))}
    </div>
  );
};

export default Rating;