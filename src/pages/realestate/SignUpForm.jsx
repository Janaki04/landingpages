import React, { useState } from 'react';
import { User, Mail, Lock, Phone, Eye, EyeOff, Loader2 } from 'lucide-react';

export default function SignUpForm({ onSwitchToLogin, onSuccess }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    agreeTerms: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.agreeTerms) {
      setError('Please agree to the Terms & Conditions.');
      return;
    }

    if (formData.password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      let registeredUsers = [];
      try {
        const storedUsers = sessionStorage.getItem('meneto_registered_users');
        registeredUsers = storedUsers ? JSON.parse(storedUsers) : [];
      } catch (err) {
        console.error('Failed to parse registered users from sessionStorage:', err);
      }

      const userExists = registeredUsers.some(
        (u) => u.email.toLowerCase() === formData.email.trim().toLowerCase()
      );

      if (userExists) {
        setError('An account with this email already exists. Please sign in.');
        return;
      }

      const newUserRecord = {
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim() || '+1 (555) 000-0000',
        password: formData.password,
        registeredAt: new Date().toISOString()
      };

      try {
        registeredUsers.push(newUserRecord);
        sessionStorage.setItem('meneto_registered_users', JSON.stringify(registeredUsers));
      } catch (err) {
        console.error('Failed to save user to registered list:', err);
      }

      const activeUser = {
        fullName: newUserRecord.fullName,
        email: newUserRecord.email,
        phone: newUserRecord.phone,
        loginTime: new Date().toISOString()
      };

      try {
        sessionStorage.setItem('meneto_user_session', JSON.stringify(activeUser));
      } catch (err) {
        console.error('Failed to save active session:', err);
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
          Join Meneto
        </span>
        <h2 className="text-xl sm:text-2xl font-bon-serif tracking-wide text-white">
          Create an Account
        </h2>
      </div>

      {error && (
        <div className="mb-4 p-3 text-xs bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
          <div className="relative flex items-center">
            <User className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              required
              placeholder="John Doe"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="w-full bg-[#08111e]/90 border border-slate-700/80 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#c3a878] transition"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
            <div className="relative flex items-center">
              <Mail className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                type="email"
                required
                placeholder="name@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-[#08111e]/90 border border-slate-700/80 rounded-xl pl-10 pr-3 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#c3a878] transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Phone Number</label>
            <div className="relative flex items-center">
              <Phone className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                type="tel"
                placeholder="+1 555-0199"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-[#08111e]/90 border border-slate-700/80 rounded-xl pl-10 pr-3 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#c3a878] transition"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">Password</label>
          <div className="relative flex items-center">
            <Lock className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type={showPassword ? 'text' : 'password'}
              required
              placeholder="Minimum 8 characters"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full bg-[#08111e]/90 border border-slate-700/80 rounded-xl pl-10 pr-10 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#c3a878] transition"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 text-slate-400 hover:text-white"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="flex items-center pt-1">
          <input
            id="terms"
            type="checkbox"
            checked={formData.agreeTerms}
            onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
            className="w-4 h-4 rounded bg-[#08111e] border-slate-700 text-[#c3a878] focus:ring-0 cursor-pointer"
          />
          <label htmlFor="terms" className="ml-2 text-xs text-slate-400 select-none cursor-pointer">
            I agree to the <span className="text-[#c3a878]">Terms & Conditions</span>
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-2 bg-[#c3a878] hover:bg-[#b09464] active:scale-[0.99] disabled:opacity-60 text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 text-xs sm:text-sm shadow-md shadow-[#c3a878]/20 transition"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Sign Up"}
        </button>

        <div className="text-center pt-3 border-t border-white/5">
          <p className="text-xs text-slate-400">
            Already have an account?{' '}
            <button
              type="button"
              onClick={onSwitchToLogin}
              className="text-[#c3a878] hover:text-[#b09464] font-medium transition"
            >
              Sign In
            </button>
          </p>
        </div>
      </form>
    </div>
  );
}