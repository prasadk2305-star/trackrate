import React from 'react';
import { StarIcon } from '@heroicons/react/24/solid';

const StoreCard = ({ store, userRating, onClick }) => {
  // Function to render star rating
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<StarIcon key={i} className="w-4 h-4 text-gray-700" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(
          <div key={i} className="relative">
            <StarIcon className="w-4 h-4 text-gray-300" />
            <div className="absolute top-0 left-0 w-1/2 overflow-hidden">
              <StarIcon className="w-4 h-4 text-gray-700" />
            </div>
          </div>
        );
      } else {
        stars.push(<StarIcon key={i} className="w-4 h-4 text-gray-300" />);
      }
    }
    return stars;
  };

  // Different background based on whether user has rated
  const getCardBgClass = () => {
    if (userRating) {
      return 'bg-gray-50 border border-gray-300'; // Light gray for rated stores
    }
    return 'bg-white border border-gray-200'; // White for unrated stores
  };

  return (
    <div
      onClick={onClick}
      className={`rounded-lg ${getCardBgClass()} p-6 cursor-pointer hover:shadow-md transition-all duration-300`}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">{store.name}</h3>
          {store.owner_name && (
            <p className="text-xs text-gray-500 mt-1">Owner: {store.owner_name}</p>
          )}
        </div>
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
        {store.address}
      </p>

      {/* Overall Rating */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <div className="flex mr-2">{renderStars(store.average_rating)}</div>
          <div>
            <span className="text-gray-700 font-medium text-sm ml-2">
              {store.average_rating ? store.average_rating.toFixed(1) : '0.0'}
            </span>
            <span className="text-gray-500 text-xs ml-1">
              ({store.total_ratings || 0})
            </span>
          </div>
        </div>
      </div>

     
      {userRating && (
        <div className="mb-4 p-3 bg-gray-100 rounded border border-gray-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-700 font-medium">Your Rating</p>
              <div className="flex items-center mt-1">
                <div className="flex">
                  {Array.from({ length: 5 }, (_, i) => (
                    <StarIcon
                      key={i}
                      className={`w-3 h-3 ${i < userRating.rating ? 'text-gray-800' : 'text-gray-400'}`}
                    />
                  ))}
                </div>
                <span className="text-gray-800 font-bold text-sm ml-2">{userRating.rating}/5</span>
              </div>
            </div>
            <span className="text-xs text-gray-600">
              Click to update
            </span>
          </div>
        </div>
      )}

      
      <button
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        className={`w-full py-2 text-sm rounded font-medium transition ${
          userRating 
            ? 'bg-gray-800 text-white hover:bg-gray-900' 
            : 'bg-black text-white hover:bg-gray-800'
        }`}
      >
        {userRating ? 'Update Rating' : 'Rate Store'}
      </button>
    </div>
  );
};

export default StoreCard;