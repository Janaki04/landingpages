import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import LoginForm from './LoginForm';
import SignUpForm from './SignUpForm';
import ForgotPasswordForm from './ForgotPasswordForm';
import ResetPasswordForm from './ResetPasswordForm';

export default function AuthModal({ 
  isOpen, 
  onClose, 
  initialView = 'login', 
  onAuthSuccess 
}) {
  const [currentView, setCurrentView] = useState(initialView);
  const [resetEmail, setResetEmail] = useState('');

  useEffect(() => {
    if (isOpen) {
      setCurrentView(initialView);
      try {
        const storedResetEmail = sessionStorage.getItem('meneto_reset_email');
        if (storedResetEmail) {
          setResetEmail(storedResetEmail);
        }
      } catch (err) {
        console.error('Failed to read reset email from sessionStorage:', err);
      }
    }
  }, [initialView, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSuccess = (userData) => {
    let activeUser = userData;
    if (!activeUser) {
      try {
        const sessionData = sessionStorage.getItem('meneto_user_session');
        if (sessionData) {
          activeUser = JSON.parse(sessionData);
        }
      } catch (err) {
        console.error('Failed to parse session data:', err);
      }
    }

    try {
      sessionStorage.removeItem('meneto_reset_email');
    } catch (err) {
      console.error('Failed to remove temporary reset email from session:', err);
    }

    if (onAuthSuccess) {
      onAuthSuccess(activeUser);
    }
    onClose();
  };

  const handleSwitchToReset = (email) => {
    setResetEmail(email);
    try {
      if (email) {
        sessionStorage.setItem('meneto_reset_email', email);
      }
    } catch (err) {
      console.error('Failed to write reset email to sessionStorage:', err);
    }
    setCurrentView('reset');
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md transition-opacity duration-300"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-lg bg-[#0e1e33] border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl overflow-hidden font-sans text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute -top-24 -left-24 w-60 h-60 bg-[#c3a878]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-60 h-60 bg-[#c3a878]/10 rounded-full blur-3xl pointer-events-none" />

        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-20 p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative z-10">
          {currentView === 'login' && (
            <LoginForm 
              onSwitchToSignUp={() => setCurrentView('signup')}
              onSwitchToForgot={() => setCurrentView('forgot')}
              onSuccess={handleSuccess}
            />
          )}

          {currentView === 'signup' && (
            <SignUpForm 
              onSwitchToLogin={() => setCurrentView('login')}
              onSuccess={handleSuccess}
            />
          )}

          {currentView === 'forgot' && (
            <ForgotPasswordForm 
              onSwitchToLogin={() => setCurrentView('login')}
              onSwitchToReset={handleSwitchToReset}
            />
          )}

          {currentView === 'reset' && (
            <ResetPasswordForm 
              email={resetEmail}
              onSwitchToLogin={() => setCurrentView('login')}
              onSuccess={handleSuccess}
            />
          )}
        </div>
      </div>
    </div>
  );
}