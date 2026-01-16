import React, { useState, useEffect } from 'react';
import { storeAPI } from '../../../services/api';

const StoreDashboard = () => {
  const [storeData, setStoreData] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStoreData();
  }, []);

  const fetchStoreData = async () => {
    try {
      
      const storeResponse = await storeAPI.getStoreDetails();
      setStoreData(storeResponse.data);
      
      
      const ratingsResponse = await storeAPI.getStoreRatings();
      setRatings(ratingsResponse.data);
    } catch (error) {
      console.error('Error fetching store data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64">Loading store data...</div>;
  }

  if (!storeData) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
        <p className="text-gray-500">No store data found.</p>
      </div>
    );
  }

  const averageRating = ratings.length > 0 
    ? (ratings.reduce((sum, rating) => sum + rating.value, 0) / ratings.length).toFixed(1)
    : 'No ratings yet';

  return (
    <div className="space-y-8">
       
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{storeData.name}</h2>
            <p className="text-gray-600 mt-1">{storeData.address}</p>
          </div>
          <div className="mt-4 md:mt-0">
            <div className="flex items-center space-x-2">
              <div className="text-3xl font-bold text-gray-900">{averageRating}</div>
              <div className="text-yellow-400 text-xl">⭐</div>
              <div className="text-gray-500">
                ({ratings.length} {ratings.length === 1 ? 'rating' : 'ratings'})
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-blue-600 font-medium">Total Ratings</p>
            <p className="text-2xl font-bold text-blue-900 mt-2">{ratings.length}</p>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-sm text-green-600 font-medium">Store Email</p>
            <p className="text-lg font-medium text-green-900 mt-2">{storeData.email}</p>
          </div>
          
          <div className="bg-purple-50 p-4 rounded-lg">
            <p className="text-sm text-purple-600 font-medium">Status</p>
            <p className="text-lg font-medium text-purple-900 mt-2">Active</p>
          </div>
        </div>
      </div>

      
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Recent Ratings</h3>
        
        {ratings.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">📝</div>
            <p className="text-gray-500">No ratings yet. Share your store link with customers!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {ratings.slice(0, 5).map((rating) => (
              <div key={rating.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50">
                <div className="flex items-center space-x-4">
                  <div className="h-10 w-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <span className="font-medium text-gray-700">
                      {rating.userName?.charAt(0).toUpperCase() || 'U'}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{rating.userName || 'Anonymous User'}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(rating.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-yellow-400">⭐</span>
                  <span className="font-bold text-lg">{rating.value}/5</span>
                  <span className="text-gray-400 text-sm">rating</span>
                </div>
              </div>
            ))}
            
            {ratings.length > 5 && (
              <div className="text-center pt-4">
                <button className="text-blue-600 hover:text-blue-800 font-medium">
                  View all {ratings.length} ratings →
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default StoreDashboard;