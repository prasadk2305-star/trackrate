import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import DashboardLayout from '../layout/DashboardLayout';
import { authAPI, storeAPI } from '../../services/api';

 
import OwnerDashboardPage from './owner/OwnerDashboardPage';
import UnifiedProfile from '../profile/UnifiedProfile';



const OwnerDashboard = () => {
  const user = authAPI.getCurrentUser();

  if (!user || user.role !== 'owner') {
    return null;
  }

  return (
    <DashboardLayout user={user}>
      <Routes>
        <Route path="/" element={<OwnerDashboardPage />} />
        <Route path="/profile" element={<UnifiedProfile />} />
      </Routes>
    </DashboardLayout>
  );
};

export default OwnerDashboard;