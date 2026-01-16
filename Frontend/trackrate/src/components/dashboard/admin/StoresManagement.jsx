import React, { useState, useEffect } from 'react';
import { storeAPI } from '../../../services/api';

const StoresManagement = () => {
  const [stores, setStores] = useState([]);
  const [allStores, setAllStores] = useState([]);  
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newStore, setNewStore] = useState({
    name: '',
    address: '',
    email: '',
    owner_id: ''
  });
  const [search, setSearch] = useState('');
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      setLoading(true);
      const response = await storeAPI.getStores();  
      if (response.data.success) {
        setStores(response.data.stores);
        setAllStores(response.data.stores);  
      }
    } catch (error) {
      console.error('Error fetching stores:', error);
    } finally {
      setLoading(false);
    }
  };

  const validateForm = () => {
    const errors = {};
    
    if (!newStore.name.trim()) {
      errors.name = 'Store name is required';
    }
    
    if (!newStore.address.trim()) {
      errors.address = 'Address is required';
    }
    
    if (newStore.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newStore.email)) {
      errors.email = 'Invalid email format';
    }
    
    return errors;
  };

  
const handleCreateStore = async (e) => {
  e.preventDefault();
  const errors = validateForm();
  
  if (Object.keys(errors).length > 0) {
    setFormErrors(errors);
    return;
  }
  
  try {
    
    const storeData = {
      name: newStore.name.trim(),
      address: newStore.address.trim(),
      email: newStore.email ? newStore.email.trim() : null  
    };
    
     
    if (newStore.owner_id && newStore.owner_id.trim() !== '') {
      const ownerId = parseInt(newStore.owner_id.trim());
      if (!isNaN(ownerId)) {
        storeData.owner_id = ownerId;
      }
    }

    console.log('Sending store data:', storeData);  

    const response = await storeAPI.createStore(storeData);
    if (response.data.success) {
      alert('✅ Store created successfully!');
      setNewStore({ name: '', address: '', email: '', owner_id: '' });
      setShowAddForm(false);
      setFormErrors({});
      fetchStores();  
    }
  } catch (error) {
    console.error('Create store error:', error);
    alert(error.response?.data?.message || 'Error creating store');
  }
};

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim() === '') {
      setStores(allStores);
      return;
    }
    
    const filtered = allStores.filter(store => 
      store.name.toLowerCase().includes(search.toLowerCase()) ||
      store.address.toLowerCase().includes(search.toLowerCase()) ||
      (store.email && store.email.toLowerCase().includes(search.toLowerCase())) ||
      (store.owner_name && store.owner_name.toLowerCase().includes(search.toLowerCase()))
    );
    setStores(filtered);
  };

  const handleClearSearch = () => {
    setSearch('');
    setStores(allStores);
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
        <h1 className="text-3xl font-bold text-gray-900">Stores Management</h1>
        <p className="text-gray-600 mt-2">View and manage all stores</p>
      </div>

     
      <div className="flex justify-between items-center mb-6">
        <form onSubmit={handleSearch} className="flex-1 max-w-md">
          <div className="flex gap-2">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search stores..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
            >
              Search
            </button>
            <button
              type="button"
              onClick={handleClearSearch}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
            >
              Clear
            </button>
          </div>
        </form>
        
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="ml-4 px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition flex items-center gap-2"
        >
          <span>+</span> Add New Store
        </button>
      </div>

      
      {showAddForm && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Add New Store</h2>
          <form onSubmit={handleCreateStore} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Store Name *
                </label>
                <input
                  type="text"
                  placeholder="Enter store name"
                  value={newStore.name}
                  onChange={(e) => setNewStore({...newStore, name: e.target.value})}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black ${
                    formErrors.name ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {formErrors.name && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  placeholder="store@example.com"
                  value={newStore.email}
                  onChange={(e) => setNewStore({...newStore, email: e.target.value})}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black ${
                    formErrors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {formErrors.email && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.email}</p>
                )}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Owner ID (Optional)
              </label>
              <input
                type="text"
                placeholder="Enter owner user ID"
                value={newStore.owner_id}
                onChange={(e) => setNewStore({...newStore, owner_id: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Address *
              </label>
              <textarea
                placeholder="Full store address"
                value={newStore.address}
                onChange={(e) => setNewStore({...newStore, address: e.target.value})}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black ${
                  formErrors.address ? 'border-red-500' : 'border-gray-300'
                }`}
                rows="3"
              />
              {formErrors.address && (
                <p className="mt-1 text-sm text-red-600">{formErrors.address}</p>
              )}
            </div>
            
            <div className="flex gap-3">
              <button
                type="submit"
                className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition"
              >
                Create Store
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddForm(false);
                  setFormErrors({});
                }}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">All Stores ({stores.length})</h2>
        </div>
        
        {stores.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No stores found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Address</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Owner</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rating</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {stores.map((store) => (
                  <tr key={store.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{store.name}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-700">
                        {store.email || <span className="text-gray-400">—</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-700 max-w-xs">{store.address}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-700">
                        {store.owner_name || <span className="text-gray-400">No owner</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <span className="text-yellow-500 mr-1">★</span>
                        <span className="font-medium text-gray-900">{store.average_rating ? store.average_rating.toFixed(1) : '0.0'}</span>
                        <span className="text-gray-500 text-xs ml-1">
                          ({store.total_ratings || 0})
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default StoresManagement;