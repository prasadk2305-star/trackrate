import React, { useState, useEffect } from 'react';
import { storeAPI, ratingAPI } from '../../services/api';
import StoreCard from './StoreCard';
import StoreDetails from './StoreDetails';
import { useNavigate } from 'react-router-dom';

const StoreList = () => {
  const navigate = useNavigate();
  const [stores, setStores] = useState([]);
  const [allStores, setAllStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedStore, setSelectedStore] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [filterRated, setFilterRated] = useState('all');  
  const [userRatings, setUserRatings] = useState({});

  useEffect(() => {
    fetchStores();
    fetchUserRatings();
  }, []);

  const fetchStores = async () => {
    try {
      setLoading(true);
      const response = await storeAPI.getStores();
      if (response.data.success) {
        const fetchedStores = response.data.stores;
        setStores(fetchedStores);
        setAllStores(fetchedStores);
        applyFiltersAndSorting(fetchedStores, search, filterRated, sortBy, sortOrder);
      }
    } catch (error) {
      console.error('Error fetching stores:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserRatings = async () => {
    try {
      const response = await ratingAPI.getMyRatings();
      if (response.data.success) {
        const ratingsMap = {};
        response.data.ratings.forEach(rating => {
          ratingsMap[rating.store_id] = rating;
        });
        setUserRatings(ratingsMap);
      }
    } catch (error) {
      console.error('Error fetching user ratings:', error);
    }
  };

   
  const applyFiltersAndSorting = (storesToFilter, searchTerm, ratedFilter, sortField, sortOrder) => {
    let filtered = [...storesToFilter];

    
    if (searchTerm.trim() !== '') {
      filtered = filtered.filter(store => {
        const term = searchTerm.toLowerCase();
        return (
          store.name.toLowerCase().includes(term) ||
          store.address.toLowerCase().includes(term)
        );
      });
    }

    
    if (ratedFilter === 'rated') {
      filtered = filtered.filter(store => userRatings[store.id]);
    } else if (ratedFilter === 'unrated') {
      filtered = filtered.filter(store => !userRatings[store.id]);
    }

     
    let sorted = [...filtered];
    
    switch (sortField) {
      case 'name':
        sorted.sort((a, b) => {
          const nameA = a.name.toLowerCase();
          const nameB = b.name.toLowerCase();
          return sortOrder === 'asc' 
            ? nameA.localeCompare(nameB)
            : nameB.localeCompare(nameA);
        });
        break;
        
      case 'rating':
        sorted.sort((a, b) => {
          const ratingA = a.average_rating || 0;
          const ratingB = b.average_rating || 0;
          return sortOrder === 'asc' 
            ? ratingA - ratingB
            : ratingB - ratingA;
        });
        break;
        
      case 'ratingsCount':
        sorted.sort((a, b) => {
          const countA = a.total_ratings || 0;
          const countB = b.total_ratings || 0;
          return sortOrder === 'asc' 
            ? countA - countB
            : countB - countA;
        });
        break;
        
      default:
        break;
    }
    
    setStores(sorted);
  };

   
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    applyFiltersAndSorting(allStores, value, filterRated, sortBy, sortOrder);
  };

  
  const handleClearSearch = () => {
    setSearch('');
    applyFiltersAndSorting(allStores, '', filterRated, sortBy, sortOrder);
  };

   
  const handleFilterChange = (filter) => {
    setFilterRated(filter);
    applyFiltersAndSorting(allStores, search, filter, sortBy, sortOrder);
  };

  
  const handleSortChange = (newSortBy) => {
    const newOrder = newSortBy === sortBy && sortOrder === 'asc' ? 'desc' : 'asc';
    setSortBy(newSortBy);
    setSortOrder(newOrder);
    applyFiltersAndSorting(allStores, search, filterRated, newSortBy, newOrder);
  };

  const handleStoreClick = (store) => {
    setSelectedStore(store);
    setShowModal(true);
  };

  const handleRatingSuccess = () => {
    fetchStores();
    fetchUserRatings();  
  };

  const handleViewMyRatings = () => {
    navigate('/user-dashboard/my-ratings');
  };

  const countRatedStores = allStores.filter(store => userRatings[store.id]).length;

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
      </div>
    );
  }

  return (
    <div>
    
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Browse Stores</h1>
          <p className="text-gray-600 mt-2">Find and rate stores in your area</p>
        </div>
        <button
          onClick={handleViewMyRatings}
          className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition text-sm font-medium"
        >
          View My Ratings ({countRatedStores})
        </button>
      </div>

     
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
   
        <div className="mb-6">
          <div className="flex gap-2">
            <input
              type="text"
              value={search}
              onChange={handleSearchChange}
              placeholder="Search stores by name or address..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />
            <button
              type="button"
              onClick={handleClearSearch}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
              disabled={!search}
            >
              Clear
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Rating Status
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => handleFilterChange('all')}
                className={`px-4 py-2 text-sm rounded-lg transition ${
                  filterRated === 'all'
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All Stores ({allStores.length})
              </button>
              <button
                onClick={() => handleFilterChange('rated')}
                className={`px-4 py-2 text-sm rounded-lg transition ${
                  filterRated === 'rated'
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Rated by Me ({countRatedStores})
              </button>
              <button
                onClick={() => handleFilterChange('unrated')}
                className={`px-4 py-2 text-sm rounded-lg transition ${
                  filterRated === 'unrated'
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Not Rated ({allStores.length - countRatedStores})
              </button>
            </div>
          </div>

        
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sort by
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => handleSortChange('name')}
                className={`px-4 py-2 text-sm rounded-lg transition ${
                  sortBy === 'name'
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Name {sortBy === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
              </button>
              <button
                onClick={() => handleSortChange('rating')}
                className={`px-4 py-2 text-sm rounded-lg transition ${
                  sortBy === 'rating'
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Rating {sortBy === 'rating' && (sortOrder === 'asc' ? '↑' : '↓')}
              </button>
              <button
                onClick={() => handleSortChange('ratingsCount')}
                className={`px-4 py-2 text-sm rounded-lg transition ${
                  sortBy === 'ratingsCount'
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Reviews {sortBy === 'ratingsCount' && (sortOrder === 'asc' ? '↑' : '↓')}
              </button>
            </div>
          </div>
        </div>

        
        {(search || filterRated !== 'all') && (
          <div className="mt-4 p-3 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-700">
              Showing {stores.length} stores
              {search && <span> for "{search}"</span>}
              {filterRated === 'rated' && <span> that you have rated</span>}
              {filterRated === 'unrated' && <span> that you haven't rated</span>}
            </p>
          </div>
        )}
      </div>

     
      <div className="mb-4">
        <p className="text-gray-600">
          <span className="font-bold">{stores.length}</span> stores found
        </p>
      </div>

       
      {stores.length === 0 ? (
        <div className="bg-white p-8 rounded-lg border border-gray-200 text-center">
          <p className="text-gray-500 text-lg">No stores found</p>
          <p className="text-gray-400 mt-2">Try adjusting your search or filter criteria</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stores.map((store) => (
            <StoreCard
              key={store.id}
              store={store}
              userRating={userRatings[store.id]}
              onClick={() => handleStoreClick(store)}
            />
          ))}
        </div>
      )}

      
      {showModal && selectedStore && (
        <StoreDetails
          store={selectedStore}
          userCurrentRating={userRatings[selectedStore.id]}
          onClose={() => setShowModal(false)}
          onRatingSuccess={handleRatingSuccess}
        />
      )}
    </div>
  );
};

export default StoreList;