import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import './index.css';

 
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
 
import UserDashboard from './components/dashboard/UserDashboard';
import AdminDashboard from './components/dashboard/AdminDashboard';
import OwnerDashboard from './components/dashboard/OwnerDashboard';

 
import { authAPI } from './services/api';

function App() {
  
  const RequireAuth = ({ children, requiredRole }) => {
    const user = authAPI.getCurrentUser();
    
    if (!authAPI.isLoggedIn() || !user) {
      return <Navigate to="/login" replace />;
    }
    
    if (requiredRole && user.role !== requiredRole) {
      return <Navigate to={`/${user.role}-dashboard`} replace />;
    }
    
    return children;
  };

  return (
    <AuthProvider>
      <Router>
        <div className="App font-sf-pro">
          <Routes>
           
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            
     
            <Route path="/user-dashboard/*" element={
              <RequireAuth requiredRole="user">
                <UserDashboard />
              </RequireAuth>
            } />
            
            <Route path="/admin-dashboard/*" element={
              <RequireAuth requiredRole="admin">
                <AdminDashboard />
              </RequireAuth>
            } />
            
            <Route path="/owner-dashboard/*" element={
              <RequireAuth requiredRole="owner">
                <OwnerDashboard />
              </RequireAuth>
            } />
            
           
            <Route path="*" element={
              authAPI.isLoggedIn() ? (
                (() => {
                  const user = authAPI.getCurrentUser();
                  return <Navigate to={`/${user?.role}-dashboard`} replace />;
                })()
              ) : (
                <Navigate to="/login" replace />
              )
            } />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;