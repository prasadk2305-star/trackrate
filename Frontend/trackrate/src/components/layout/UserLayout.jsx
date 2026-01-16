import React from 'react';
import Navbar from './Navbar';

const UserLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
    
      <Navbar />
      
    
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

     
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 border-t border-gray-200">
        <div className="text-center">
          <p className="text-xs text-gray-400">
            Click the profile icon in the top right to logout
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserLayout;