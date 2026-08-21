import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { useSlikonuesAuth } from './AuthContext';

export default function LoginForm() {
  const { login, setAuthView } = useSlikonuesAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    login({ email });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 font-raleway text-left">
      <div className="text-center space-y-1">
        <h3 className="text-2xl font-bold text-[#152338]">Welcome Back</h3>
        <p className="text-xs text-gray-400">Sign in to your Slikonues business workspace</p>
      </div>

      {error && (
        <div className="p-2.5 rounded-xl bg-rose-50 text-rose-600 text-xs font-medium text-center">
          {error}
        </div>
      )}

      <div className="space-y-3 pt-2">
        <div>
          <label className="text-xs font-semibold text-gray-700 block mb-1">Email Address</label>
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

        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="text-xs font-semibold text-gray-700">Password</label>
            <button
              type="button"
              onClick={() => setAuthView('forgot')}
              className="text-[11px] font-semibold text-[#008ba8] hover:underline"
            >
              Forgot Password?
            </button>
          </div>
          <div className="relative">
            <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(''); }}
              placeholder="••••••••"
              className="w-full pl-10 pr-10 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-[#008ba8] focus:bg-white transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="w-full py-3 rounded-xl bg-[#008ba8] hover:bg-[#00768f] text-white text-xs sm:text-sm font-semibold shadow-md shadow-[#008ba8]/20 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
      >
        <span>Login</span>
        <ArrowRight className="w-4 h-4" />
      </button>

      <p className="text-center text-xs text-gray-500 pt-2">
        Don't have an account?{' '}
        <button
          type="button"
          onClick={() => setAuthView('signup')}
          className="font-bold text-[#008ba8] hover:underline cursor-pointer"
        >
          Sign up
        </button>
      </p>
    </form>
  );
}