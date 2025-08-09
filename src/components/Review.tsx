import React from 'react';

interface ReviewProps {
  user: string;
  rating: number;
  comment: string;
}

const Review: React.FC<ReviewProps> = ({ user, rating, comment }) => {
  return (
    <div className="border rounded-lg p-4 mb-4">
      <div className="flex items-center mb-2">
        <span className="font-semibold">{user}</span>
        <div className="ml-2">
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i} className={i < rating ? 'text-yellow-500' : 'text-gray-300'}>
              ★
            </span>
          ))}
        </div>
      </div>
      <p>{comment}</p>
    </div>
  );
};

export default Review;