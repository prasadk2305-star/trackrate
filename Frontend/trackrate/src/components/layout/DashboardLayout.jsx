import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const DashboardLayout = ({ children, user }) => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar user={user} />
      
      <div className="flex">
         
        <Sidebar user={user} />
        
       
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;