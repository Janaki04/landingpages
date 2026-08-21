import React, { useState } from 'react';
import { Lock, Eye, EyeOff, Loader2, CheckCircle } from 'lucide-react';

export default function ResetPasswordForm({ email, onSwitchToLogin, onSuccess }) {
  const [formData, setFormData] = useState({ password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setCompleted(true);
    }, 1400);
  };

  return (
    <div>
      <div className="text-center mb-6">
        <span className="font-bon-script text-3xl text-[#c3a878] block mb-1">
          Security
        </span>
        <h2 className="text-xl sm:text-2xl font-bon-serif tracking-wide text-white">
          Reset Password
        </h2>
      </div>

      {completed ? (
        <div className="text-center space-y-4 py-2">
          <div className="w-14 h-14 bg-[#c3a878]/20 border border-[#c3a878]/40 rounded-full flex items-center justify-center mx-auto text-[#c3a878]">
            <CheckCircle className="w-7 h-7" />
          </div>
          <p className="text-xs sm:text-sm text-slate-300">
            Password has been updated successfully.
          </p>
          <button
            type="button"
            onClick={onSwitchToLogin}
            className="w-full bg-[#c3a878] hover:bg-[#b09464] text-white font-medium py-2.5 rounded-xl text-xs sm:text-sm transition"
          >
            Sign In with New Password
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 text-xs bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">New Password</label>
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

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Confirm Password</label>
            <div className="relative flex items-center">
              <Lock className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="w-full bg-[#08111e]/90 border border-slate-700/80 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#c3a878] transition"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#c3a878] hover:bg-[#b09464] disabled:opacity-60 text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 text-xs sm:text-sm shadow-md transition"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save New Password"}
          </button>
        </form>
      )}
    </div>
  );
}