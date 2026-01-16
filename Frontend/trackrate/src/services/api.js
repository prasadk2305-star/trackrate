import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

 
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);
 
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

const authAPI = {
  login: async (email, password) => {
    return api.post('/auth/login', { email, password });
  },

  register: async (userData) => {
    return api.post('/auth/register', userData);
  },

  changePassword: async (currentPassword, newPassword) => {
    return api.post('/auth/change-password', { currentPassword, newPassword });
  },

  getProfile: async () => {
    return api.get('/auth/profile');
  },

  isLoggedIn: () => {
    const token = localStorage.getItem('token');
    return !!token;
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
};

const storeAPI = {
   
  getStores: (search = '') => {
    return api.get(`/stores${search ? `?search=${encodeURIComponent(search)}` : ''}`);
  },

   
  getStore: (id) => {
    return api.get(`/stores/${id}`);
  },

 
  createStore: (storeData) => {
    return api.post('/stores', storeData);
  },

  
  deleteStore: (id) => {
    return api.delete(`/stores/${id}`);
  },

   
  checkOwnerHasStore: () => {
    return api.get('/stores/owner/has-store');
  },

  getMyStores: () => {
    return api.get('/stores/owner/my-stores');
  },

  
  updateStore: (id, storeData) => {
    return api.put(`/stores/${id}`, storeData);
  }
};

const ratingAPI = {
 
  getStoreRatings: (storeId) => {
    return api.get(`/ratings/store/${storeId}`);
  },

   
  getUserRatingForStore: (storeId) => {
    return api.get(`/ratings/store/${storeId}/user-rating`);
  },

  
  addRating: (ratingData) => {
    return api.post('/ratings', ratingData);
  },

   
  getMyRatings: () => {
    return api.get('/ratings/my-ratings');
  },

  
  getStoreRaters: () => {
    return api.get('/ratings/owner/store-raters');
  },

  
  getOwnerRatings: () => {
    return api.get('/ratings/owner');
  },

 
  deleteRating: (id) => {
    return api.delete(`/ratings/${id}`);
  }
};

const adminAPI = {
 
  getDashboardStats: () => {
    return api.get('/admin/stats');
  },

  
  getUsers: () => {
    return api.get('/admin/users');
  },

 
  createUser: (userData) => {
    return api.post('/admin/users', userData);
  },

 
  deleteUser: (id) => {
    return api.delete(`/admin/users/${id}`);
  },

  
  getAllRatings: () => {
    return api.get('/ratings');
  }
};

export { authAPI, storeAPI, ratingAPI, adminAPI };