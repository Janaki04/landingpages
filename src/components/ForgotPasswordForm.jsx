import React, { useState } from 'react';
import { Mail, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';

export default function ForgotPasswordForm({ onSwitchToLogin, onSwitchToReset }) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1200);
  };

  return (
    <div>
      <button
        type="button"
        onClick={onSwitchToLogin}
        className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-[#c3a878] transition mb-4"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to login</span>
      </button>

      <div className="text-center mb-6">
        <span className="font-bon-script text-3xl text-[#c3a878] block mb-1">
          Recovery
        </span>
        <h2 className="text-xl sm:text-2xl font-bon-serif tracking-wide text-white">
          Forgot Password
        </h2>
      </div>

      {sent ? (
        <div className="text-center space-y-4 py-2">
          <div className="w-14 h-14 bg-[#c3a878]/20 border border-[#c3a878]/40 rounded-full flex items-center justify-center mx-auto text-[#c3a878]">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <p className="text-xs sm:text-sm text-slate-300">
            Recovery link sent to <span className="text-white font-medium">{email}</span>.
          </p>
          <button
            type="button"
            onClick={() => onSwitchToReset(email)}
            className="w-full bg-[#c3a878] hover:bg-[#b09464] text-white font-medium py-2.5 rounded-xl text-xs sm:text-sm transition"
          >
            Enter Reset Token
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-xs text-slate-400 text-center font-light">
            Enter your email address and we will send you instructions to reset your password.
          </p>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Email Address</label>
            <div className="relative flex items-center">
              <Mail className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                type="email"
                required
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#08111e]/90 border border-slate-700/80 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#c3a878] transition"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#c3a878] hover:bg-[#b09464] disabled:opacity-60 text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 text-xs sm:text-sm shadow-md transition"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Send Reset Link"}
          </button>
        </form>
      )}
    </div>
  );
}