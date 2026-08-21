import React, { useState } from 'react';
import { Lock, CheckCircle2, ArrowRight } from 'lucide-react';
import { useAuth } from './AuthContext';

export default function ResetPasswordForm() {
  const { resetEmail, login, setAuthView } = useAuth();
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!code || !newPassword || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setSuccess(true);
    setTimeout(() => {
      login({ email: resetEmail || 'user@example.com' });
    }, 1200);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 font-outfit">
      <div className="text-center space-y-1">
        <h3 className="text-2xl font-black text-[#151329] tracking-tight">Set New Password</h3>
        <p className="text-xs text-gray-400">
          Enter the reset code sent to <span className="font-semibold text-gray-700">{resetEmail || 'your email'}</span>
        </p>
      </div>

      {error && (
        <div className="p-2.5 rounded-xl bg-rose-50 text-rose-600 text-xs font-medium text-center">
          {error}
        </div>
      )}

      {success && (
        <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 text-xs font-semibold text-center flex items-center justify-center gap-1.5">
          <CheckCircle2 className="w-4 h-4" />
          <span>Password reset successfully! Logging in...</span>
        </div>
      )}

      <div className="space-y-3 pt-2">
        <div>
          <label className="flex text-xs font-semibold text-gray-700 block mb-1">6-Digit Verification Code</label>
          <input
            type="text"
            maxLength={6}
            value={code}
            onChange={(e) => { setCode(e.target.value); setError(''); }}
            placeholder="123456"
            className="w-full tracking-widest text-center font-mono py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#9381ff] focus:bg-white transition-all"
          />
        </div>

        <div>
          <label className="flex text-xs font-semibold text-gray-700 block mb-1">New Password</label>
          <div className="relative">
            <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              value={newPassword}
              onChange={(e) => { setNewPassword(e.target.value); setError(''); }}
              placeholder="••••••••"
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-[#9381ff] focus:bg-white transition-all"
            />
          </div>
        </div>

        <div>
          <label className="flex text-xs font-semibold text-gray-700 block mb-1">Confirm Password</label>
          <div className="relative">
            <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => { setConfirmPassword(e.target.value); setError(''); }}
              placeholder="••••••••"
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-[#9381ff] focus:bg-white transition-all"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={success}
        className="w-full py-3 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#9f8fff] to-[#8d79ff] shadow-[0_8px_20px_rgba(147,129,255,0.35)] hover:shadow-[0_12px_24px_rgba(147,129,255,0.45)] transition-all flex items-center justify-center gap-2 cursor-pointer mt-2 disabled:opacity-70"
      >
        <span>Update & Sign In</span>
        <ArrowRight className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={() => setAuthView('login')}
        className="w-full text-center text-xs font-semibold text-gray-500 hover:text-gray-800 transition-colors pt-1"
      >
        Cancel
      </button>
    </form>
  );
}