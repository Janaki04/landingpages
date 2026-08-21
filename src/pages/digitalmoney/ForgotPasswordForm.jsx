import React, { useState } from 'react';
import { Mail, ArrowLeft, Send } from 'lucide-react';
import { useAuth } from './AuthContext';

export default function ForgotPasswordForm() {
  const { initiatePasswordReset, setAuthView } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Please provide a valid email');
      return;
    }
    initiatePasswordReset(email);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 font-outfit">
      <div className="text-center space-y-1">
        <h3 className="text-2xl font-black text-[#151329] tracking-tight">Forgot Password</h3>
        <p className="text-xs text-gray-400">We'll send you instructions to reset it</p>
      </div>

      {error && (
        <div className="p-2.5 rounded-xl bg-rose-50 text-rose-600 text-xs font-medium text-center">
          {error}
        </div>
      )}

      <div className="pt-2">
        <label className="flex text-xs font-semibold text-gray-700 block mb-1">Registered Email</label>
        <div className="relative">
          <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError(''); }}
            placeholder="alex@example.com"
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-[#9381ff] focus:bg-white transition-all"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full py-3 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#9f8fff] to-[#8d79ff] shadow-[0_8px_20px_rgba(147,129,255,0.35)] hover:shadow-[0_12px_24px_rgba(147,129,255,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
      >
        <span>Send Reset Link</span>
        <Send className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={() => setAuthView('login')}
        className="w-full flex items-center justify-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-gray-800 transition-colors pt-2"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to login</span>
      </button>
    </form>
  );
}