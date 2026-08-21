import React from 'react';
import { X } from 'lucide-react';
import { useSlikonuesAuth } from './AuthContext';
import SlikonuesLoginForm from './LoginForm';
import SlikonuesSignUpForm from './SignUpForm';
import SlikonuesForgotPasswordForm from './ForgotPasswordForm';
import SlikonuesResetPasswordForm from './ResetPasswordForm';

export default function AuthModal() {
  const { authModalOpen, authView, closeAuth } = useSlikonuesAuth();

  if (!authModalOpen) return null;

  return (
    <div className="fixed font-raleway inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        onClick={closeAuth} 
        className="absolute inset-0 bg-[#0f2438]/50 backdrop-blur-sm animate-in fade-in duration-200" 
      />

      <div className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-gray-100 z-10 animate-in zoom-in-95 fade-in duration-200">
        <button
          onClick={closeAuth}
          className="absolute top-5 right-5 p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {authView === 'login' && <SlikonuesLoginForm />}
        {authView === 'signup' && <SlikonuesSignUpForm />}
        {authView === 'forgot' && <SlikonuesForgotPasswordForm />}
        {authView === 'reset' && <SlikonuesResetPasswordForm />}
      </div>
    </div>
  );
}