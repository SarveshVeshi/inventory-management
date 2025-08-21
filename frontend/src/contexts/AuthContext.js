import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    // Simulate authentication with demo credentials
    if (email === 'admin@demo.com' && password === 'admin123') {
      const userData = {
        id: 1,
        name: 'Admin User',
        email: email,
        role: 'admin',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
      };
      setUser(userData);
      setIsAuthenticated(true);
      return { success: true };
    } else if (email === 'manager@demo.com' && password === 'manager123') {
      const userData = {
        id: 2,
        name: 'Manager User',
        email: email,
        role: 'manager',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
      };
      setUser(userData);
      setIsAuthenticated(true);
      return { success: true };
    } else if (email === 'staff@demo.com' && password === 'staff123') {
      const userData = {
        id: 3,
        name: 'Staff User',
        email: email,
        role: 'staff',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
      };
      setUser(userData);
      setIsAuthenticated(true);
      return { success: true };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  const hasPermission = (requiredRole) => {
    if (!user) return false;
    
    const roleHierarchy = {
      'staff': 1,
      'manager': 2,
      'admin': 3
    };
    
    return roleHierarchy[user.role] >= roleHierarchy[requiredRole];
  };

  const value = {
    isAuthenticated,
    user,
    login,
    logout,
    hasPermission
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
