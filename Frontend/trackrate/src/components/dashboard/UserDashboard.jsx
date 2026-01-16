import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import UserLayout from '../layout/UserLayout';
 
import StoreList from '../stores/StoreList';
import MyRatings from '../stores/MyRatings';
import UnifiedProfile from '../profile/UnifiedProfile';
import { authAPI } from '../../services/api';

const UserDashboard = () => {
  const user = authAPI.getCurrentUser();

 
  if (!authAPI.isLoggedIn() || !user) {
    return <Navigate to="/login" replace />;
  }

 
  if (user.role !== 'user') {
    return <Navigate to={`/${user.role}-dashboard`} replace />;
  }

  return (
    <UserLayout>
      <Routes>
 
        <Route index element={<StoreList />} />
 
        <Route path="stores" element={<StoreList />} />
  
        <Route path="my-ratings" element={<MyRatings />} />
        <Route path="/profile" element={<UnifiedProfile />} />
 
        <Route path="*" element={<Navigate to="/user-dashboard" replace />} />
      </Routes>
    </UserLayout>
  );
};

export default UserDashboard;