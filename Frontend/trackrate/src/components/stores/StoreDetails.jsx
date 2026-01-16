import React, { useState, useEffect } from 'react';
import { StarIcon, XMarkIcon } from '@heroicons/react/24/solid';
import { ratingAPI } from '../../services/api';

const StoreDetails = ({ store, userCurrentRating, onClose, onRatingSuccess }) => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [storeRatings, setStoreRatings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [ratingsLoading, setRatingsLoading] = useState(true);

  useEffect(() => {
    fetchStoreRatings();
    if (userCurrentRating) {
      setRating(userCurrentRating.rating);
    }
  }, [store.id, userCurrentRating]);

  const fetchStoreRatings = async () => {
    try {
      setRatingsLoading(true);
      const response = await ratingAPI.getStoreRatings(store.id);
      if (response.data.success) {
        setStoreRatings(response.data.ratings);
      }
    } catch (error) {
      console.error('Error fetching store ratings:', error);
    } finally {
      setRatingsLoading(false);
    }
  };

  const handleSubmitRating = async () => {
    if (rating === 0) {
      alert('Please select a rating');
      return;
    }

    try {
      setLoading(true);
      const response = await ratingAPI.addRating({
        store_id: store.id,
        rating: rating
      });

      if (response.data.success) {
        const message = userCurrentRating 
          ? 'Rating updated successfully!' 
          : 'Rating submitted successfully!';
        alert(message);
        onRatingSuccess();
        onClose();
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Error submitting rating');
    } finally {
      setLoading(false);
    }
  };

 
  const renderRatingStars = (isInput = false) => {
    return Array.from({ length: 5 }, (_, i) => i + 1).map((star) => (
      <button
        key={star}
        type="button"
        onClick={isInput ? () => setRating(star) : undefined}
        onMouseEnter={isInput ? () => setHoverRating(star) : undefined}
        onMouseLeave={isInput ? () => setHoverRating(0) : undefined}
        className="focus:outline-none"
      >
        <StarIcon
          className={`w-8 h-8 ${
            star <= (hoverRating || rating)
              ? 'text-gray-800'
              : 'text-gray-300'
          } ${isInput ? 'cursor-pointer hover:scale-110 transition-transform' : ''}`}
        />
      </button>
    ));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{store.name}</h2>
            <p className="text-gray-600">{store.address}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <XMarkIcon className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
           
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Store Information
              </h3>
              <div className="space-y-3">
                {store.email && (
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="text-gray-900">{store.email}</p>
                  </div>
                )}
                {store.owner_name && (
                  <div>
                    <p className="text-sm text-gray-600">Owner</p>
                    <p className="text-gray-900">{store.owner_name}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm text-gray-600">Overall Rating</p>
                  <div className="flex items-center mt-1">
                    <div className="flex mr-2">
                      {renderRatingStars(false)}
                    </div>
                    <span className="text-gray-900 font-bold text-lg">
                      {store.average_rating ? store.average_rating.toFixed(1) : '0.0'}
                    </span>
                    <span className="text-gray-500 ml-2">
                      ({store.total_ratings || 0} ratings)
                    </span>
                  </div>
                </div>
              </div>
            </div>

        
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                {userCurrentRating ? 'Update Your Rating' : 'Rate This Store'}
              </h3>
              
              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">Your Rating</p>
                <div className="flex space-x-1 mb-2">
                  {renderRatingStars(true)}
                </div>
                <p className="text-sm text-gray-500">
                  {rating === 0 ? 'Select a rating' : `You selected: ${rating} stars`}
                </p>
                {userCurrentRating && (
                  <p className="text-sm text-gray-700 mt-1">
                    Previous rating: {userCurrentRating.rating} stars
                  </p>
                )}
              </div>

              <button
                onClick={handleSubmitRating}
                disabled={loading || rating === 0}
                className="w-full py-3 bg-black text-white rounded-lg hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition font-medium"
              >
                {loading ? 'Submitting...' : userCurrentRating ? 'Update Rating' : 'Submit Rating'}
              </button>
            </div>
          </div>

         
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Recent Ratings ({storeRatings.length})
            </h3>
            
            {ratingsLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-800 mx-auto"></div>
              </div>
            ) : storeRatings.length === 0 ? (
              <div className="bg-gray-50 p-6 rounded-lg text-center border border-gray-200">
                <p className="text-gray-500">No ratings yet. Be the first to rate!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {storeRatings.slice(0, 10).map((ratingItem) => (
                  <div key={ratingItem.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-medium text-gray-900">{ratingItem.user_name}</p>
                        <div className="flex items-center mt-1">
                          <div className="flex">
                            {Array.from({ length: 5 }, (_, i) => (
                              <StarIcon
                                key={i}
                                className={`w-4 h-4 ${
                                  i < ratingItem.rating
                                    ? 'text-gray-800'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-gray-700 font-medium ml-2">
                            {ratingItem.rating}
                          </span>
                        </div>
                      </div>
                      <span className="text-sm text-gray-500">
                        {new Date(ratingItem.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoreDetails;