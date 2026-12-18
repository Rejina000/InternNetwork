import { Link } from 'react-router-dom';
import internNetworkLogo from '../assets/internnetwork-logo.png';

export default function Footer() {
  return (
    <footer className="bg-[#172B4D] py-12 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand Summary */}
        <div>
          <Link to="/" className="flex items-center gap-2.5 text-white">
            <img
              src={internNetworkLogo}
              alt="InternNetwork"
              className="h-8 w-auto max-w-[180px] rounded-md object-contain brightness-0 invert"
            />
          </Link>
          <p className="mt-3 text-xs leading-relaxed text-slate-400">
            Transparent, rule-based internship recruitment and skill-matching
            platform built for university students and recruiters.
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
            Navigation
          </h4>
          <ul className="mt-3 space-y-2 text-xs">
            <li>
              <a href="#home" className="transition hover:text-white">
                Home
              </a>
            </li>
            <li>
              <a href="#internships" className="transition hover:text-white">
                Explore Internships
              </a>
            </li>
            <li>
              <a href="#for-recruiters" className="transition hover:text-white">
                For Recruiters
              </a>
            </li>
            <li>
              <a href="#how-it-works" className="transition hover:text-white">
                How It Works
              </a>
            </li>
          </ul>
        </div>

        {/* Portals */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
            Portals
          </h4>
          <ul className="mt-3 space-y-2 text-xs">
            <li>
              <Link
                to="/register/student"
                className="transition hover:text-white"
              >
                Student Portal
              </Link>
            </li>
            <li>
              <Link
                to="/register/recruiter"
                className="transition hover:text-white"
              >
                Recruiter Portal
              </Link>
            </li>
            <li>
              <Link to="/login" className="transition hover:text-white">
                Admin Portal
              </Link>
            </li>
            <li>
              <Link to="/login" className="transition hover:text-white">
                Login
              </Link>
            </li>
          </ul>
        </div>

        {/* Project & Support */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
            Project &amp; Support
          </h4>
          <ul className="mt-3 space-y-2 text-xs">
            <li>support@internnetwork.edu.np</li>
            <li>Kathmandu, Nepal</li>
            <li>
              <a href="#how-it-works" className="transition hover:text-white">
                Skill Matching Guide
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mx-auto mt-10 flex max-w-7xl flex-wrap items-center justify-between gap-2 border-t border-white/10 px-6 pt-6 text-xs text-slate-400">
        <span>© 2026 InternNetwork. All rights reserved.</span>
     
      </div>
    </footer>
  );
}