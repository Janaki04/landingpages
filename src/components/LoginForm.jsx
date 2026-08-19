import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Loader2 } from 'lucide-react';

export default function LoginForm({ onSwitchToSignUp, onSwitchToForgot, onSuccess }) {
  const [formData, setFormData] = useState({ email: '', password: '', rememberMe: false });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.email || !formData.password) {
      setError('Please fill in all required fields.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      if (formData.password.length < 6) {
        setError('Invalid email or password.');
        return;
      }

      let registeredUsers = [];
      try {
        const storedUsers = sessionStorage.getItem('meneto_registered_users');
        registeredUsers = storedUsers ? JSON.parse(storedUsers) : [];
      } catch (err) {
        console.error('Failed to parse registered users:', err);
      }

      const existingUser = registeredUsers.find(
        (u) => u.email.toLowerCase() === formData.email.toLowerCase()
      );

      if (existingUser && existingUser.password !== formData.password) {
        setError('Incorrect password. Please try again.');
        return;
      }

      const activeUser = {
        fullName: existingUser?.fullName || formData.email.split('@')[0],
        email: formData.email,
        phone: existingUser?.phone || '+1 (555) 000-1122',
        loginTime: new Date().toISOString()
      };

      try {
        sessionStorage.setItem('meneto_user_session', JSON.stringify(activeUser));
      } catch (err) {
        console.error('Failed to write user session:', err);
      }

      if (onSuccess) {
        onSuccess(activeUser);
      }
    }, 1000);
  };

  return (
    <div>
      <div className="text-center mb-6">
        <span className="font-bon-script text-3xl text-[#c3a878] block mb-1">
          Welcome Back
        </span>
        <h2 className="text-xl sm:text-2xl font-bon-serif tracking-wide text-white">
          Sign In to Meneto
        </h2>
      </div>

      {error && (
        <div className="mb-4 p-3 text-xs bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">Email Address</label>
          <div className="relative flex items-center">
            <Mail className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="email"
              required
              placeholder="name@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-[#08111e]/90 border border-slate-700/80 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#c3a878] transition"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-medium text-slate-300">Password</label>
            <button
              type="button"
              onClick={onSwitchToForgot}
              className="text-xs text-[#c3a878] hover:text-[#b09464] transition"
            >
              Forgot password?
            </button>
          </div>
          <div className="relative flex items-center">
            <Lock className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type={showPassword ? 'text' : 'password'}
              required
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full bg-[#08111e]/90 border border-slate-700/80 rounded-xl pl-10 pr-10 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#c3a878] transition"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 text-slate-400 hover:text-white"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="flex items-center pt-1">
          <input
            id="rememberMe"
            type="checkbox"
            checked={formData.rememberMe}
            onChange={(e) => setFormData({ ...formData, rememberMe: e.target.checked })}
            className="w-4 h-4 rounded bg-[#08111e] border-slate-700 text-[#c3a878] focus:ring-0 cursor-pointer"
          />
          <label htmlFor="rememberMe" className="ml-2 text-xs text-slate-400 select-none cursor-pointer">
            Remember me
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-2 bg-[#c3a878] hover:bg-[#b09464] active:scale-[0.99] disabled:opacity-60 text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 text-xs sm:text-sm shadow-md shadow-[#c3a878]/20 transition"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Sign In"}
        </button>

        <div className="text-center pt-4 border-t border-white/5">
          <p className="text-xs text-slate-400">
            Don&apos;t have an account?{' '}
            <button
              type="button"
              onClick={onSwitchToSignUp}
              className="text-[#c3a878] hover:text-[#b09464] font-medium transition"
            >
              Sign Up
            </button>
          </p>
        </div>
      </form>
    </div>
  );
}