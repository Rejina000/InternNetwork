import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Briefcase,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Building2,
  MapPin,
  BookOpen,
  CheckCircle2,
} from 'lucide-react';
import internNetworkLogo from '../assets/internnetwork-logo.png';

export default function RegisterForm({
  initialRole = 'student',
  onSubmit,
  isLoading = false,
  errorMessage = '',
}) {
  const [role, setRole] = useState(initialRole);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState(
    initialRole === 'recruiter'
      ? 'priya@cloudtech.com.np'
      : 'rejina@university.wlv.uk'
  );
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Student-specific fields
  const [university, setUniversity] = useState('University of Wolverhampton');
  const [course, setCourse] = useState("Bachelor's in Computer Science (BCS)");

  // Recruiter-specific fields
  const [companyName, setCompanyName] = useState('');
  const [companyLocation, setCompanyLocation] = useState('Kathmandu, Nepal');

  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    setRole(initialRole);
    setEmail(
      initialRole === 'recruiter'
        ? 'priya@cloudtech.com.np'
        : 'rejina@university.wlv.uk'
    );
    setValidationError('');
  }, [initialRole]);

  const handleRoleSwitch = (selectedRole) => {
    setRole(selectedRole);
    setValidationError('');
    if (
      email === 'rejina@university.wlv.uk' ||
      email === 'priya@cloudtech.com.np' ||
      !email.trim()
    ) {
      setEmail(
        selectedRole === 'recruiter'
          ? 'priya@cloudtech.com.np'
          : 'rejina@university.wlv.uk'
      );
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail || !password || !confirmPassword) {
      setValidationError('Please fill in all required fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setValidationError('Please enter a valid email address.');
      return;
    }

    if (password.length < 8) {
      setValidationError('Password must be at least 8 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setValidationError('Passwords do not match.');
      return;
    }

    if (role === 'student' && (!university.trim() || !course.trim())) {
      setValidationError('Please enter your university and course/degree.');
      return;
    }

    if (role === 'recruiter' && (!companyName.trim() || !companyLocation.trim())) {
      setValidationError('Please enter your company name and location.');
      return;
    }

    setValidationError('');

    const payload =
      role === 'student'
        ? {
            role: 'student',
            name: trimmedName,
            email: trimmedEmail,
            password,
            university: university.trim(),
            course: course.trim(),
          }
        : {
            role: 'recruiter',
            name: trimmedName,
            email: trimmedEmail,
            password,
            companyName: companyName.trim(),
            location: companyLocation.trim(),
          };

    onSubmit(payload);
  };

  const activeError = validationError || errorMessage;

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#F8FAFC] text-[#1E293B]">
      {/* Left Navy Brand & Value Panel */}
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

        {/* Center Headline, Description & Checkpoints */}
        <div className="relative z-10 my-10 space-y-5">
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-white">
            Start matching skills with{' '}
            <span className="text-[#38BDF8]">real internship</span>{' '}
            <span className="text-[#3B82F6]">opportunities.</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-md">
            Students upload their CV and confirm extracted skills. Recruiters
            publish clear skill requirements and review transparent candidate
            scores.
          </p>

          <ul className="space-y-3 pt-1 text-sm text-slate-200">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-[#38BDF8] shrink-0" />
              <span>Explainable rule-based matching</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-[#38BDF8] shrink-0" />
              <span>Dedicated Student and Recruiter portals</span>
            </li>
          </ul>
        </div>

        <p className="relative z-10 text-xs text-slate-400">
          © 2026 InternNetwork
        </p>
      </aside>

      {/* Right Registration Card */}
      <main className="lg:col-span-7 flex items-center justify-center p-6 sm:p-10 bg-[#F8FAFC]">
        <div className="w-full max-w-lg rounded-xl bg-white border border-[#E2E8F0] p-7 sm:p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-[#172B4D]">
            Create your account
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Choose your role and set up your InternNetwork credentials.
          </p>

          {/* Role Selector Cards */}
          <div className="mt-5">
            <span className="block text-xs font-semibold text-[#1E293B] mb-2">
              I am registering as a
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleRoleSwitch('student')}
                className={`flex items-start gap-3 rounded-lg border p-3.5 text-left transition cursor-pointer ${
                  role === 'student'
                    ? 'border-[#2563EB] bg-[#EFF6FF] ring-1 ring-[#2563EB]'
                    : 'border-[#E2E8F0] bg-white hover:bg-slate-50'
                }`}
              >
                <GraduationCap
                  className={`h-5 w-5 mt-0.5 shrink-0 ${
                    role === 'student' ? 'text-[#2563EB]' : 'text-[#64748B]'
                  }`}
                />
                <div>
                  <p className="text-sm font-semibold text-[#172B4D]">
                    Student
                  </p>
                  <p className="text-xs text-[#64748B]">Find internships</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleRoleSwitch('recruiter')}
                className={`flex items-start gap-3 rounded-lg border p-3.5 text-left transition cursor-pointer ${
                  role === 'recruiter'
                    ? 'border-[#2563EB] bg-[#EFF6FF] ring-1 ring-[#2563EB]'
                    : 'border-[#E2E8F0] bg-white hover:bg-slate-50'
                }`}
              >
                <Briefcase
                  className={`h-5 w-5 mt-0.5 shrink-0 ${
                    role === 'recruiter' ? 'text-[#2563EB]' : 'text-[#64748B]'
                  }`}
                />
                <div>
                  <p className="text-sm font-semibold text-[#172B4D]">
                    Recruiter
                  </p>
                  <p className="text-xs text-[#64748B]">Hire interns</p>
                </div>
              </button>
            </div>
          </div>

          {activeError && (
            <div
              role="alert"
              className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs sm:text-sm text-[#DC2626]"
            >
              {activeError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            {/* Full Name */}
            <div>
              <label
                htmlFor="reg-name"
                className="block text-sm font-medium text-[#1E293B] mb-1.5"
              >
                Full name
              </label>
              <div className="relative">
                <User className="h-4 w-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="reg-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={
                    role === 'student' ? 'Rejina Rana Magar' : 'Priya Thapa'
                  }
                  autoComplete="name"
                  className="w-full rounded-lg border border-[#E2E8F0] bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-2 focus:ring-[#DBEAFE] focus:outline-none"
                />
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label
                htmlFor="reg-email"
                className="block text-sm font-medium text-[#1E293B] mb-1.5"
              >
                {role === 'student' ? 'Email address' : 'Work email address'}
              </label>
              <div className="relative">
                <Mail className="h-4 w-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="reg-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={
                    role === 'student'
                      ? 'rejina@university.wlv.uk'
                      : 'priya@cloudtech.com.np'
                  }
                  autoComplete="email"
                  className="w-full rounded-lg border border-[#E2E8F0] bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-2 focus:ring-[#DBEAFE] focus:outline-none"
                />
              </div>
            </div>

            {/* Role-Specific Fields */}
            {role === 'student' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="reg-university"
                    className="block text-sm font-medium text-[#1E293B] mb-1.5"
                  >
                    University
                  </label>
                  <div className="relative">
                    <GraduationCap className="h-4 w-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="reg-university"
                      type="text"
                      value={university}
                      onChange={(e) => setUniversity(e.target.value)}
                      placeholder="University of Wolverhampton"
                      className="w-full rounded-lg border border-[#E2E8F0] bg-white pl-10 pr-3 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-2 focus:ring-[#DBEAFE] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="reg-course"
                    className="block text-sm font-medium text-[#1E293B] mb-1.5"
                  >
                    Course / Degree
                  </label>
                  <div className="relative">
                    <BookOpen className="h-4 w-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="reg-course"
                      type="text"
                      value={course}
                      onChange={(e) => setCourse(e.target.value)}
                      placeholder="BSc (Hons) Computer Science"
                      className="w-full rounded-lg border border-[#E2E8F0] bg-white pl-10 pr-3 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-2 focus:ring-[#DBEAFE] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="reg-company"
                    className="block text-sm font-medium text-[#1E293B] mb-1.5"
                  >
                    Company name
                  </label>
                  <div className="relative">
                    <Building2 className="h-4 w-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="reg-company"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="CloudTech Solutions"
                      className="w-full rounded-lg border border-[#E2E8F0] bg-white pl-10 pr-3 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-2 focus:ring-[#DBEAFE] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="reg-location"
                    className="block text-sm font-medium text-[#1E293B] mb-1.5"
                  >
                    Company location
                  </label>
                  <div className="relative">
                    <MapPin className="h-4 w-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="reg-location"
                      type="text"
                      value={companyLocation}
                      onChange={(e) => setCompanyLocation(e.target.value)}
                      placeholder="Kathmandu, Nepal"
                      className="w-full rounded-lg border border-[#E2E8F0] bg-white pl-10 pr-3 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-2 focus:ring-[#DBEAFE] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Password & Confirm Password Side-by-Side */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="reg-password"
                  className="block text-sm font-medium text-[#1E293B] mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="h-4 w-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min. 8 characters"
                    autoComplete="new-password"
                    className="w-full rounded-lg border border-[#E2E8F0] bg-white pl-10 pr-9 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-2 focus:ring-[#DBEAFE] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="text-[#64748B] hover:text-[#1E293B] absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="reg-confirm-password"
                  className="block text-sm font-medium text-[#1E293B] mb-1.5"
                >
                  Confirm password
                </label>
                <div className="relative">
                  <Lock className="h-4 w-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="reg-confirm-password"
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    autoComplete="new-password"
                    className="w-full rounded-lg border border-[#E2E8F0] bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-2 focus:ring-[#DBEAFE] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Primary Register Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 focus:ring-2 focus:ring-[#DBEAFE] focus:outline-none disabled:opacity-60 transition cursor-pointer mt-2"
            >
              {isLoading ? 'Creating account...' : 'Register'}
            </button>
          </form>

          {/* Login Link */}
          <div className="mt-6 pt-5 border-t border-[#E2E8F0] text-center text-xs sm:text-sm text-[#64748B]">
            <p>
              Already have an account?{' '}
              <Link
                to="/login"
                className="font-medium text-[#2563EB] hover:underline"
              >
                Login
              </Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}