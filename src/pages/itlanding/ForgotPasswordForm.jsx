import React, { useState } from 'react';
import { Mail, ArrowLeft, Send } from 'lucide-react';
import { useSlikonuesAuth } from './AuthContext';

export default function ForgotPasswordForm() {
  const { initiatePasswordReset, setAuthView } = useSlikonuesAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Please provide a valid email address');
      return;
    }
    initiatePasswordReset(email);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 font-raleway text-left">
      <div className="text-center space-y-1">
        <h3 className="text-2xl font-bold text-[#152338]">Forgot Password</h3>
        <p className="text-xs text-gray-400">Enter your email to receive recovery instructions</p>
      </div>

      {error && (
        <div className="p-2.5 rounded-xl bg-rose-50 text-rose-600 text-xs font-medium text-center">
          {error}
        </div>
      )}

      <div className="pt-2">
        <label className="text-xs font-semibold text-gray-700 block mb-1">Registered Email</label>
        <div className="relative">
          <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError(''); }}
            placeholder="alex@slikonues.com"
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-[#008ba8] focus:bg-white transition-all"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full py-3 rounded-xl bg-[#008ba8] hover:bg-[#00768f] text-white text-xs sm:text-sm font-semibold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
      >
        <span>Send Verification Code</span>
        <Send className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={() => setAuthView('login')}
        className="w-full flex items-center justify-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-gray-800 transition-colors pt-2"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Login</span>
      </button>
    </form>
  );
}