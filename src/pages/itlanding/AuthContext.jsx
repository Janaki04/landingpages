import React, { createContext, useContext, useState, useEffect } from 'react';

const SlikonuesAuthContext = createContext(null);

export function SlikonuesAuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authView, setAuthView] = useState('login'); 
  const [resetEmail, setResetEmail] = useState('');

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem('slikonues_user');
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load session user', e);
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
    const sessionUser = {
      id: userData.id || 'usr_' + Math.random().toString(36).substr(2, 9),
      name: userData.name || userData.email.split('@')[0],
      email: userData.email,
      avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80`,
      role: 'Enterprise Member',
      loggedInAt: new Date().toISOString()
    };
    sessionStorage.setItem('slikonues_user', JSON.stringify(sessionUser));
    setUser(sessionUser);
    closeAuth();
  };

  const signup = (userData) => {
    login(userData);
  };

  const logout = () => {
    sessionStorage.removeItem('slikonues_user');
    setUser(null);
  };

  const initiatePasswordReset = (email) => {
    setResetEmail(email);
    setAuthView('reset');
  };

  return (
    <SlikonuesAuthContext.Provider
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
    </SlikonuesAuthContext.Provider>
  );
}

export const useSlikonuesAuth = () => {
  const context = useContext(SlikonuesAuthContext);
  if (!context) {
    throw new Error('useSlikonuesAuth must be used within SlikonuesAuthProvider');
  }
  return context;
};