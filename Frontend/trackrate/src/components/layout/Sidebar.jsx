import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { authAPI } from '../../services/api';

const Sidebar = ({ user }) => {
  const navigate = useNavigate();

  const getNavigation = () => {
    if (user?.role === 'admin') {
      return [
        { name: 'Dashboard', href: '/admin-dashboard', icon: '📊' },
        { name: 'Users', href: '/admin-dashboard/users', icon: '👥' },
        { name: 'Stores', href: '/admin-dashboard/stores', icon: '🏪' },
        { name: 'Profile', href: '/admin-dashboard/profile', icon: '👤' },
      ];
    } else if (user?.role === 'owner') {
      return [
        { name: 'Dashboard', href: '/owner-dashboard', icon: '📊' },
        { name: 'Profile', href: '/owner-dashboard/profile', icon: '👤' },
      ];
    } else if (user?.role === 'user') {
      return [
        { name: 'Stores', href: '/user-dashboard/stores', icon: '🏪' },
        { name: 'My Ratings', href: '/user-dashboard/my-ratings', icon: '⭐' },
        { name: 'Profile', href: '/user-dashboard/profile', icon: '👤' },
      ];
    }
    return [];
  };

  const navigation = getNavigation();

  const handleLogout = () => {
    authAPI.logout();
    navigate('/login');
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-64px)]">
      <div className="p-6 h-full flex flex-col">
       

 
        <nav className="flex-1">
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
            Menu
          </h2>
          
          <div className="space-y-1">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                end={item.href.includes('dashboard')}
                className={({ isActive }) =>
                  `flex items-center px-3 py-3 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? 'bg-gray-100 text-gray-900'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  }`
                }
              >
                <span className="mr-3">{item.icon}</span>
                {item.name}
              </NavLink>
            ))}
          </div>
        </nav>

     
        <div className="pt-6 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center px-4 py-3 text-sm font-medium text-white bg-gray-800 rounded-lg hover:bg-black transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;