import React, { useState } from 'react';
import { Mail, Lock, User, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { useAuth } from './AuthContext';

export default function SignUpForm() {
  const { signup, setAuthView } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError('Please fill in all fields');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    signup({ name, email });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 font-outfit">
      <div className="text-center space-y-1">
        <h3 className="text-2xl font-black text-[#151329] tracking-tight">Create Account</h3>
        <p className="text-xs text-gray-400">Join thousands of smart spenders</p>
      </div>

      {error && (
        <div className="p-2.5 rounded-xl bg-rose-50 text-rose-600 text-xs font-medium text-center">
          {error}
        </div>
      )}

      <div className="space-y-3 pt-2">
        <div>
          <label className="flex text-xs font-semibold text-gray-700 block mb-1">Full Name</label>
          <div className="relative">
            <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={name}
              onChange={(e) => { setName(e.target.value); setError(''); }}
              placeholder="Alex Johnson"
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-[#9381ff] focus:bg-white transition-all"
            />
          </div>
        </div>

        <div>
          <label className="flex text-xs font-semibold text-gray-700 block mb-1">Email Address</label>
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

        <div>
          <label className="flex text-xs font-semibold text-gray-700 block mb-1">Password</label>
          <div className="relative">
            <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(''); }}
              placeholder="••••••••"
              className="w-full pl-10 pr-10 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-[#9381ff] focus:bg-white transition-all"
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
        className="w-full py-3 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#9f8fff] to-[#8d79ff] shadow-[0_8px_20px_rgba(147,129,255,0.35)] hover:shadow-[0_12px_24px_rgba(147,129,255,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
      >
        <span>Create Account</span>
        <ArrowRight className="w-4 h-4" />
      </button>

      <p className="text-center text-xs text-gray-500 pt-2">
        Already have an account?{' '}
        <button
          type="button"
          onClick={() => setAuthView('login')}
          className="font-bold text-[#8f7cff] hover:underline cursor-pointer"
        >
          Sign in
        </button>
      </p>
    </form>
  );
}