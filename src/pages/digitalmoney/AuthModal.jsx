import React from 'react';
import { X } from 'lucide-react';
import { useAuth } from './AuthContext';
import LoginForm from './LoginForm';
import SignUpForm from './SignUpForm';
import ForgotPasswordForm from './ForgotPasswordForm';
import ResetPasswordForm from './ResetPasswordForm';

export default function AuthModal() {
  const { authModalOpen, authView, closeAuth } = useAuth();

  if (!authModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        onClick={closeAuth} 
        className="absolute inset-0 bg-[#151329]/40 backdrop-blur-sm animate-in fade-in duration-200" 
      />

      <div className="relative w-full max-w-md bg-white rounded-[2rem] p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.15)] border border-gray-100/80 z-10 animate-in zoom-in-95 fade-in duration-200">
        <button
          onClick={closeAuth}
          className="absolute top-5 right-5 p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {authView === 'login' && <LoginForm />}
        {authView === 'signup' && <SignUpForm />}
        {authView === 'forgot' && <ForgotPasswordForm />}
        {authView === 'reset' && <ResetPasswordForm />}
      </div>
    </div>
  );
}