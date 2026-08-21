import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authView, setAuthView] = useState('login'); 
  const [resetEmail, setResetEmail] = useState('');

  useEffect(() => {
    try {
      const storedUser = sessionStorage.getItem('money_app_user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (err) {
      console.error('Failed to load user from session storage', err);
    }
  }, []);

  const openAuth = (view = 'login') => {
    setAuthView(view);
    setAuthModalOpen(true);
  };

  const closeAuth = () => {
    setAuthModalOpen(false);
  };

  const login = (userData) => {
    const sessionData = {
      id: userData.id || 'usr_' + Date.now(),
      name: userData.name || userData.email.split('@')[0],
      email: userData.email,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.email}`,
      loggedInAt: new Date().toISOString()
    };
    sessionStorage.setItem('money_app_user', JSON.stringify(sessionData));
    setUser(sessionData);
    closeAuth();
  };

  const signup = (userData) => {
    login(userData);
  };

  const logout = () => {
    sessionStorage.removeItem('money_app_user');
    setUser(null);
  };

  const initiatePasswordReset = (email) => {
    setResetEmail(email);
    setAuthView('reset');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        authModalOpen,
        authView,
        resetEmail,
        openAuth,
        closeAuth,
        setAuthView,
        login,
        signup,
        logout,
        initiatePasswordReset
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};