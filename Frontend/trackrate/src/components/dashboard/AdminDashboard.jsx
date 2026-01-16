import React from 'react';
import { Routes, Route } from 'react-router-dom';
import DashboardLayout from '../layout/DashboardLayout';
import { authAPI } from '../../services/api';

 
import AdminHome from './admin/AdminHome';
import UsersManagement from './admin/UsersManagement';
import StoresManagement from './admin/StoresManagement';
import UnifiedProfile from '../profile/UnifiedProfile';




const AdminDashboard = () => {
  const user = authAPI.getCurrentUser();

  if (!user || user.role !== 'admin') {
    return null;
  }

  return (
    <DashboardLayout user={user}>
      <Routes>
        <Route path="/" element={<AdminHome />} />
        <Route path="/users" element={<UsersManagement />} />
        <Route path="/stores" element={<StoresManagement />} />
        <Route path="/profile" element={<UnifiedProfile />} />
      </Routes>
    </DashboardLayout>
  );
};

export default AdminDashboard;