import React, { useState, useEffect } from 'react';
import { StarIcon } from '@heroicons/react/24/solid';
import { ratingAPI } from '../../services/api';
import { useNavigate } from 'react-router-dom';

const MyRatings = () => {
  const navigate = useNavigate();
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyRatings();
  }, []);

  const fetchMyRatings = async () => {
    try {
      setLoading(true);
      const response = await ratingAPI.getMyRatings();
      if (response.data.success) {
        setRatings(response.data.ratings);
      }
    } catch (error) {
      console.error('Error fetching ratings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBackToStores = () => {
    navigate('/user-dashboard/stores');
  };

  const handleUpdateRating = (storeId) => {
    navigate(`/user-dashboard/stores`);
 
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
      </div>
    );
  }

  return (
    <div>
     
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Ratings</h1>
            <p className="text-gray-600">
              You have rated <span className="font-bold">{ratings.length}</span> stores
            </p>
          </div>
          <button
            onClick={handleBackToStores}
            className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition text-sm font-medium"
          >
            ← Back to Stores
          </button>
        </div>
      </div>

      {ratings.length === 0 ? (
        <div className="bg-white p-8 rounded-lg border border-gray-200 text-center">
          <div className="text-4xl mb-4">⭐</div>
          <p className="text-gray-500 text-lg mb-2">No ratings yet</p>
          <p className="text-gray-400 mb-4">Start rating stores to see them here!</p>
          <button
            onClick={handleBackToStores}
            className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
          >
            Browse Stores
          </button>
        </div>
      ) : (
        <div className="space-y-4">
       
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ratings.map((rating) => (
              <div key={rating.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{rating.store_name}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {rating.store_address}
                  </p>
                </div>
                
                <div className="mb-4">
                  <div className="flex items-center mb-2">
                    <div className="flex mr-2">
                      {Array.from({ length: 5 }, (_, i) => (
                        <StarIcon
                          key={i}
                          className={`w-4 h-4 ${
                            i < rating.rating
                              ? 'text-gray-800'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-gray-800 font-bold text-lg">
                      {rating.rating}/5
                    </span>
                  </div>
                  
                  <div className="text-xs text-gray-500 space-y-1">
                    <p>Rated on: {new Date(rating.created_at).toLocaleDateString()}</p>
                    {rating.updated_at !== rating.created_at && (
                      <p>Updated: {new Date(rating.updated_at).toLocaleDateString()}</p>
                    )}
                  </div>
                </div>
                
                <button
                  onClick={() => handleUpdateRating(rating.store_id)}
                  className="w-full py-2 bg-gray-800 text-white text-sm rounded hover:bg-gray-900 transition font-medium"
                >
                  Update Rating
                </button>
              </div>
            ))}
          </div>
          
           
          <div className="text-center pt-6 border-t border-gray-200">
            <button
              onClick={handleBackToStores}
              className="text-gray-600 hover:text-gray-800 transition text-sm"
            >
              ← Back to all stores
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyRatings;