import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

     
    useEffect(() => {
        const token = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');
        
        if (token && storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

  
    const login = async (email, password) => {
        try {
            setError(null);
            const response = await authAPI.login(email, password);
            
            if (response.data.success) {
                const { token, user } = response.data;
                
                
                localStorage.setItem('token', token);
                localStorage.setItem('user', JSON.stringify(user));
                
              
                setUser(user);
                return { success: true, data: response.data };
            }
        } catch (err) {
            const errorMessage = err.response?.data?.message || 'Login failed';
            setError(errorMessage);
            return { success: false, message: errorMessage };
        }
    };

     
    const logout = () => {
        authAPI.logout();
        setUser(null);
        setError(null);
        window.location.href = '/login';
    };

  
    const changePassword = async (currentPassword, newPassword) => {
        try {
            const response = await authAPI.changePassword(currentPassword, newPassword);
            return { success: true, data: response.data };
        } catch (err) {
            const errorMessage = err.response?.data?.message || 'Password change failed';
            return { success: false, message: errorMessage };
        }
    };
 
    const hasRole = (role) => {
        return user?.role === role;
    };

    
    const isAuthenticated = !!user;

    const value = {
        user,
        loading,
        error,
        login,
        logout,
        changePassword,
        hasRole,
        isAuthenticated,
        clearError: () => setError(null)
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};