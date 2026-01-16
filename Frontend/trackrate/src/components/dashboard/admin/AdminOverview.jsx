import React from 'react';

const AdminOverview = () => {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">System Overview</h1>
        <p className="text-gray-600 mt-2">Complete system statistics and analytics</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
       
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">System Metrics</h2>
          <div className="space-y-4">
            {[
              { metric: 'Server Uptime', value: '99.9%', status: 'good' },
              { metric: 'Database Load', value: '42%', status: 'normal' },
              { metric: 'API Response Time', value: '128ms', status: 'good' },
              { metric: 'Error Rate', value: '0.2%', status: 'normal' },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                <span className="text-gray-700">{item.metric}</span>
                <div className="flex items-center">
                  <span className="font-medium text-gray-900 mr-2">{item.value}</span>
                  <span className={`w-2 h-2 rounded-full ${
                    item.status === 'good' ? 'bg-green-500' : 'bg-yellow-500'
                  }`}></span>
                </div>
              </div>
            ))}
          </div>
        </div>

        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Admin Actions</h2>
          <div className="space-y-3">
            {[
              { title: 'Manage Users', desc: 'Add, edit or remove users', icon: '👥' },
              { title: 'View Logs', desc: 'System and error logs', icon: '📋' },
              { title: 'Backup Database', desc: 'Create system backup', icon: '💾' },
              { title: 'System Settings', desc: 'Configure system parameters', icon: '⚙️' },
            ].map((action, index) => (
              <button
                key={index}
                className="w-full text-left p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition flex items-center"
              >
                <span className="text-2xl mr-4">{action.icon}</span>
                <div className="flex-1">
                  <p className="font-medium text-gray-800">{action.title}</p>
                  <p className="text-sm text-gray-500">{action.desc}</p>
                </div>
                <span className="text-gray-400">→</span>
              </button>
            ))}
          </div>
        </div>
      </div>

     
      <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">User Distribution</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg mr-4">
                <span className="text-blue-600">👤</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">856</p>
                <p className="text-sm text-gray-600">Regular Users</p>
              </div>
            </div>
          </div>
          
          <div className="p-4 bg-red-50 rounded-lg">
            <div className="flex items-center">
              <div className="p-3 bg-red-100 rounded-lg mr-4">
                <span className="text-red-600">👑</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">24</p>
                <p className="text-sm text-gray-600">Administrators</p>
              </div>
            </div>
          </div>
          
          <div className="p-4 bg-purple-50 rounded-lg">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg mr-4">
                <span className="text-purple-600">🏢</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">18</p>
                <p className="text-sm text-gray-600">Business Owners</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;