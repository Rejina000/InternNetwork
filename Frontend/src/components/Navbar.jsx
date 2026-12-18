import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Home, Briefcase, Building2, Info } from 'lucide-react';
import internNetworkLogoDark from '../assets/InternNetworklogo2.png';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('Home');

  const navLinks = [
    { label: 'Home', href: '#home', Icon: Home },
    { label: 'Internships', href: '#internships', Icon: Briefcase },
    { label: 'For Recruiters', href: '#for-recruiters', Icon: Building2 },
    { label: 'About Us', href: '#how-it-works', Icon: Info },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#E2E8F0] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        {/* Brand Logo (dark version for white navbar) */}
        <Link to="/" className="flex shrink-0 items-center">
  <img
    src={internNetworkLogoDark}
    alt="InternNetwork"
    className="h-14 w-auto max-w-[300px] object-contain sm:h-16"
  />
</Link>
        {/* Right Side: Stacked Nav + Divider + Auth Actions */}
        <div className="hidden items-center gap-5 md:flex">
          <nav className="flex items-center gap-2">
            {navLinks.map(({ label, href, Icon }) => {
              const isActive = activeNav === label;
              return (
                <a
                  key={label}
                  href={href}
                  onClick={() => setActiveNav(label)}
                  className={`group relative flex min-w-[104px] flex-col items-center justify-center rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-[#172B4D]'
                      : 'text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#172B4D]'
                  }`}
                >
                  <Icon
                    className={`mb-1 h-6 w-6 transition-transform duration-200 group-hover:-translate-y-0.5 ${
                      isActive
                        ? 'text-[#2563EB]'
                        : 'text-[#64748B] group-hover:text-[#2563EB]'
                    }`}
                  />
                  <span>{label}</span>

                  {/* Active / Hover Bottom Indicator */}
                  <span
                    className={`absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-[#2563EB] transition-transform duration-200 ${
                      isActive
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Segregator Line Between About Us and Login */}
          <span aria-hidden="true" className="h-10 w-px bg-[#CBD5E1]" />

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="rounded-lg px-5 py-2.5 text-base font-medium text-[#172B4D] transition hover:bg-[#F1F5F9]"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="rounded-lg bg-[#2563EB] px-5 py-2.5 text-base font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8]"
            >
              Join InternNetwork
            </Link>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center rounded-lg p-2.5 text-[#172B4D] hover:bg-[#F1F5F9] md:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#E2E8F0] bg-white px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-2 text-base font-medium text-[#475569]">
            {navLinks.map(({ label, href, Icon }) => {
              const isActive = activeNav === label;
              return (
                <a
                  key={label}
                  href={href}
                  onClick={() => {
                    setActiveNav(label);
                    setMobileOpen(false);
                  }}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 transition ${
                    isActive
                      ? 'bg-[#EFF6FF] text-[#2563EB]'
                      : 'hover:bg-[#F8FAFC] hover:text-[#172B4D]'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{label}</span>
                </a>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#F1F5F9] pt-4">
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-4 py-2.5 text-center text-base font-medium text-[#172B4D] hover:bg-[#F1F5F9]"
            >
              Login
            </Link>
            <Link
              to="/register"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg bg-[#2563EB] px-4 py-2.5 text-center text-base font-semibold text-white hover:bg-[#1D4ED8]"
            >
              Join InternNetwork
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}