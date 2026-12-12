import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, BarChart3, CheckCircle2 } from 'lucide-react';
import internNetworkLogo from '../assets/internnetwork-logo.png';

export default function LoginForm({
  defaultEmail = 'rejina@university.wlv.uk',
  onSubmit,
  isLoading = false,
  errorMessage = '',
}) {
  const [email, setEmail] = useState(defaultEmail);
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedEmail = email.trim();

    if (!trimmedEmail || !password.trim()) {
      setValidationError('Please enter both your email address and password.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setValidationError('Please enter a valid email address.');
      return;
    }

    setValidationError('');
    onSubmit({
      email: trimmedEmail,
      password,
      rememberMe,
    });
  };

  const activeError = validationError || errorMessage;

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#F8FAFC] text-[#1E293B]">
      {/* Left Navy Brand & Match Showcase Panel */}
      <aside className="relative lg:col-span-5 bg-[#0A192F] text-white flex flex-col justify-between p-8 sm:p-10 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-16 h-60 w-60 rounded-full bg-[#1D4ED8]/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-[#2563EB]/30"
        />

        <svg
          aria-hidden="true"
          viewBox="0 0 800 140"
          className="pointer-events-none absolute bottom-0 left-0 w-full h-24 text-[#172B4D]/80 fill-current"
          preserveAspectRatio="none"
        >
          <path d="M0 140V82h42V64h14v18h36V52h10V38h8v14h10v30h46V68h18v14h52V46h12V28h8v18h12v36h48V62h16v20h64V54h10V34h8v20h10v28h54V70h16v12h76v58H0z" />
        </svg>

        {/* Top-Left Logo */}
        <div className="relative z-10">
          <img
            src={internNetworkLogo}
            alt="InternNetwork — Match, Apply, Grow"
            className="h-14 sm:h-16 w-auto max-w-[280px] object-contain mix-blend-screen"
          />
        </div>

        {/* Center Headline, Description & Sample Match Card */}
        <div className="relative z-10 my-10 space-y-5">
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-white">
            Transparent skill matching for{' '}
            <span className="text-[#38BDF8]">students</span> and{' '}
            <span className="text-[#3B82F6]">recruiters.</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-md">
            Sign in to manage your CV skills, inspect deterministic match breakdowns, and track
            every internship application.
          </p>

          <div className="rounded-xl bg-[#112545]/95 border border-[#3B82F6]/35 px-4 py-3.5 max-w-md flex items-center justify-between gap-3 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-[#1D4ED8]/35 border border-[#38BDF8]/30 flex items-center justify-center shrink-0">
                <BarChart3 className="h-4 w-4 text-[#38BDF8]" />
              </div>
              <div className="border-l border-white/15 pl-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Sample Match Explanation
                </p>
                <p className="mt-0.5 text-sm font-mono font-semibold text-white">
                  4 / 5 required skills = 80%
                </p>
              </div>
            </div>
            <CheckCircle2 className="h-5 w-5 text-[#38BDF8] shrink-0" />
          </div>
        </div>

        <p className="relative z-10 text-xs text-slate-400">© 2026 InternNetwork</p>
      </aside>

      {/* Right Unified Login Card */}
      <main className="lg:col-span-7 flex items-center justify-center p-6 sm:p-10 bg-[#F8FAFC]">
        <div className="w-full max-w-md rounded-xl bg-white border border-[#E2E8F0] p-7 sm:p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-[#172B4D]">Welcome back</h2>
          <p className="mt-1.5 text-sm text-[#64748B]">
            Enter your credentials to access your Student, Recruiter, or Admin portal.
          </p>

          {activeError && (
            <div
              role="alert"
              className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs sm:text-sm text-[#DC2626]"
            >
              {activeError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            {/* Email Address */}
            <div>
              <label
                htmlFor="login-email"
                className="block text-sm font-medium text-[#1E293B] mb-1.5"
              >
                Email address
              </label>
              <div className="relative">
                <Mail className="h-4 w-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="rejina@university.wlv.uk"
                  autoComplete="email"
                  className="w-full rounded-lg border border-[#E2E8F0] bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-2 focus:ring-[#DBEAFE] focus:outline-none"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="login-password"
                className="block text-sm font-medium text-[#1E293B] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="h-4 w-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full rounded-lg border border-[#E2E8F0] bg-white pl-10 pr-10 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-2 focus:ring-[#DBEAFE] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="text-[#64748B] hover:text-[#1E293B] absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-xs sm:text-sm pt-1">
              <label className="inline-flex items-center gap-2 text-[#1E293B] cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-[#E2E8F0] text-[#2563EB] focus:ring-[#2563EB]"
                />
                <span>Remember me</span>
              </label>

              <Link to="/forgot-password" className="font-medium text-[#2563EB] hover:underline">
                Forgot password?
              </Link>
            </div>

            {/* Primary Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 focus:ring-2 focus:ring-[#DBEAFE] focus:outline-none disabled:opacity-60 transition cursor-pointer"
            >
              {isLoading ? 'Signing in...' : 'Login'}
            </button>
          </form>

          {/* Single Registration Link */}
          <div className="mt-6 pt-5 border-t border-[#E2E8F0] text-center text-xs sm:text-sm text-[#64748B]">
            <p>
              Don&apos;t have an account?{' '}
              <Link to="/register" className="font-medium text-[#2563EB] hover:underline">
                Register
              </Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}