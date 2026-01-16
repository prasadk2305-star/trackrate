import React, { useState, useEffect } from 'react';
import { storeAPI, ratingAPI } from '../../../services/api';
import CreateStoreForm from './CreateStoreForm';
import StoreStats from './StoreStats';

const OwnerDashboardPage = () => {
  const [hasStore, setHasStore] = useState(false);
  const [storeData, setStoreData] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkStoreAndFetchData();
  }, []);

  
const checkStoreAndFetchData = async () => {
  try {
   
    const storeCheck = await storeAPI.checkOwnerHasStore();
    const hasStoreResult = storeCheck.data.hasStore;
    setHasStore(hasStoreResult);

    if (hasStoreResult) {
      
      const storeResponse = await storeAPI.getMyStores();
      if (storeResponse.data.stores && storeResponse.data.stores.length > 0) {
        setStoreData(storeResponse.data.stores[0]);
      } else {
        
        setHasStore(false);
      }

      
      const ratingsResponse = await ratingAPI.getOwnerRatings();
      setRatings(ratingsResponse.data.ratings || []);
    }
  } catch (error) {
    console.error('Error fetching data:', error);
    
    setHasStore(false);
  } finally {
    setLoading(false);
  }
};

  const handleStoreCreated = () => {
    checkStoreAndFetchData();
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!hasStore) {
    return <CreateStoreForm onSuccess={handleStoreCreated} />;
  }

  return <StoreStats store={storeData} ratings={ratings} />;
};

export default OwnerDashboardPage;