import React from 'react';

const StoreStats = ({ store, ratings }) => {
  const calculateAverage = () => {
    if (!ratings || ratings.length === 0) return 0;
    const sum = ratings.reduce((total, rating) => total + rating.rating, 0);
    return (sum / ratings.length).toFixed(1);
  };

  const getRatingCounts = () => {
    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    if (ratings) {
      ratings.forEach(rating => {
        counts[rating.rating]++;
      });
    }
    return counts;
  };

  const averageRating = calculateAverage();
  const ratingCounts = getRatingCounts();

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{store.name}</h1>
            <p className="text-gray-600 mt-1">{store.address}</p>
            {store.email && (
              <p className="text-gray-600 mt-1">Email: {store.email}</p>
            )}
          </div>
          <div className="mt-4 md:mt-0">
            <div className="flex items-center space-x-2">
              <div className="text-3xl font-bold text-gray-900">{averageRating}</div>
              <div className="text-yellow-400 text-xl">⭐</div>
              <div className="text-gray-500">
                ({ratings?.length || 0} {ratings?.length === 1 ? 'rating' : 'ratings'})
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
            <p className="text-sm text-blue-600 font-medium">Total Ratings</p>
            <p className="text-2xl font-bold text-blue-900 mt-2">{ratings?.length || 0}</p>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg border border-green-100">
            <p className="text-sm text-green-600 font-medium">Average Rating</p>
            <p className="text-2xl font-bold text-green-900 mt-2">{averageRating}/5</p>
          </div>
        </div>
      </div>

     

       
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Recent Ratings</h3>
        
        {!ratings || ratings.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">📝</div>
            <p className="text-gray-500">No ratings yet. Share your store link with customers!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {ratings.slice(0, 10).map((rating) => (
              <div key={rating.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50">
                <div className="flex items-center space-x-4">
                  <div className="h-10 w-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <span className="font-medium text-gray-700">
                      {rating.user_name?.charAt(0).toUpperCase() || 'U'}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{rating.user_name || 'Anonymous User'}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(rating.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-yellow-400">⭐</span>
                  <span className="font-bold text-lg">{rating.rating}/5</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StoreStats;