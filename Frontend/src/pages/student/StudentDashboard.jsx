import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutGrid,
  User,
  FileText,
  Briefcase,
  SlidersHorizontal,
  ClipboardCheck,
  Settings,
  LogOut,
  Bell,
  Search,
  AlertCircle,
} from "lucide-react";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5001/api";

function getInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  return parts
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function getAuthToken() {
  return localStorage.getItem("token") || sessionStorage.getItem("token");
}

function clearAuthStorage() {
  ["token", "role", "user"].forEach((key) => {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  });
}

export default function StudentDashboard() {
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [cv, setCv] = useState(null); // { fileName, verified, confirmedSkillsCount, pendingSkillsCount, updatedText }
  const [recommendations, setRecommendations] = useState([]);
  const [applications, setApplications] = useState([]);
  const [matchingCount, setMatchingCount] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      const token = getAuthToken();
      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      setLoading(true);
      setError("");

      try {
        const res = await fetch(`${API_BASE_URL}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.status === 401 || res.status === 403) {
          clearAuthStorage();
          navigate("/login", { replace: true });
          return;
        }

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.message || "Failed to load user profile.");
        }

        const data = await res.json();
        const user = data?.user || data;

        if (!active) return;

        if (user?.role && user.role !== "student") {
          navigate(`/${user.role}/dashboard`, { replace: true });
          return;
        }

        setStudent(user);

        // Keep these empty/null until your real endpoints are wired:
        // GET /api/students/me/cv, GET /api/matches/me, GET /api/applications/me
        setCv(null);
        setRecommendations([]);
        setApplications([]);
        setMatchingCount(0);
      } catch (err) {
        if (active) {
          setError(err.message || "Could not load dashboard.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadDashboard();
    return () => {
      active = false;
    };
  }, [navigate]);

  const handleLogout = () => {
    clearAuthStorage();
    setStudent(null);
    setCv(null);
    setRecommendations([]);
    setApplications([]);
    setMatchingCount(0);
    navigate("/login", { replace: true });
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] text-sm font-medium text-[#172B4D]">
        Loading dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] p-6">
        <div className="max-w-md rounded-2xl border border-rose-200 bg-white p-6 text-center shadow-xs">
          <AlertCircle className="mx-auto h-8 w-8 text-rose-600" />
          <h2 className="mt-3 text-base font-bold text-[#172B4D]">
            Unable to load dashboard
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">{error}</p>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-4 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
          >
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  const fullName = student?.name || student?.email || "Student";
  const firstName = fullName.trim().split(/\s+/)[0];
  const subtitle =
    student?.course || student?.degree || student?.email || "Student Portal";

  const confirmedSkillsCount = cv?.confirmedSkillsCount ?? 0;
  const pendingSkillsCount = cv?.pendingSkillsCount ?? 0;

  // Real completion based only on actual fields present
  const completionChecks = [
    Boolean(student?.name),
    Boolean(student?.email),
    Boolean(student?.course || student?.degree),
    Boolean(cv?.fileName),
    confirmedSkillsCount > 0,
  ];
  const profileCompletion = Math.round(
    (completionChecks.filter(Boolean).length / completionChecks.length) * 100
  );

  const pendingCount = applications.filter((a) => a.status === "Pending").length;
  const shortlistedCount = applications.filter(
    (a) => a.status === "Shortlisted"
  ).length;

  const navItems = [
    { label: "Dashboard", to: "/student/dashboard", icon: LayoutGrid, active: true },
    { label: "My Profile", to: "/student/profile", icon: User },
    { label: "My CV & Skills", to: "/student/cv", icon: FileText },
    { label: "Browse Internships", to: "/internships", icon: Briefcase },
    { label: "Skill Matches", to: "/student/matches", icon: SlidersHorizontal },
    {
      label: "My Applications",
      to: "/applications",
      icon: ClipboardCheck,
      badge: applications.length > 0 ? applications.length : null,
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] text-[#1E293B]">
      {/* Left Navy Sidebar */}
      <aside className="flex w-64 shrink-0 flex-col justify-between bg-[#172B4D] text-white">
        <div>
          <div className="flex items-center gap-3 px-5 pt-6 pb-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB] shadow-sm">
              <LayoutGrid className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-base font-bold leading-tight">InternNetwork</p>
              <p className="text-xs text-slate-300">Student Portal</p>
            </div>
          </div>

          <nav className="space-y-1 px-3">
            {navItems.map(({ label, to, icon: Icon, active, badge }) => (
              <Link
                key={label}
                to={to}
                className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-[#2563EB] text-white shadow-sm"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4" />
                  {label}
                </span>
                {typeof badge === "number" && (
                  <span className="rounded-full bg-[#3B82F6] px-2 py-0.5 text-[11px] font-semibold text-white">
                    {badge}
                  </span>
                )}
              </Link>
            ))}
          </nav>
        </div>

        <div className="space-y-1 border-t border-white/10 px-3 py-4">
          <Link
            to="/student/profile"
            className="flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <Settings className="h-4 w-4" />
            Settings
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-[#E2E8F0] bg-white px-8">
          <h1 className="text-lg font-semibold text-[#172B4D]">Dashboard</h1>

          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Notifications"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:bg-slate-100"
            >
              <Bell className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#172B4D] text-xs font-bold text-white">
                {getInitials(fullName)}
              </div>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-[#172B4D]">{fullName}</p>
                <p className="text-xs text-[#64748B]">{subtitle}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl space-y-6 px-8 py-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-[#172B4D]">
                Welcome back, {firstName}!
              </h2>
              <p className="mt-1 text-sm text-[#64748B]">
                {student?.email} · Internship overview and application progress.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/student/cv"
                className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-semibold text-[#172B4D] transition hover:bg-slate-50"
              >
                <FileText className="h-4 w-4" />
                Manage CV &amp; Skills
              </Link>
              <Link
                to="/internships"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8]"
              >
                <Search className="h-4 w-4" />
                Browse Internships
              </Link>
            </div>
          </div>

          {/* Profile Completion + CV Upload Status */}
          <section className="grid gap-5 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs lg:col-span-7">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-base font-semibold text-[#172B4D]">
                      Profile Completion
                    </h3>
                    <p className="mt-0.5 text-sm text-[#64748B]">
                      {pendingSkillsCount > 0
                        ? `Confirm ${pendingSkillsCount} pending skills to reach 100%.`
                        : "Complete your profile and upload a CV to improve matching."}
                    </p>
                  </div>
                  <span className="text-xl font-bold text-[#2563EB]">
                    {profileCompletion}%
                  </span>
                </div>

                <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                  <div
                    className="h-full rounded-full bg-[#2563EB] transition-all"
                    style={{ width: `${profileCompletion}%` }}
                  />
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between text-xs text-[#64748B]">
                <span>{confirmedSkillsCount} confirmed skills</span>
                <Link
                  to="/student/profile"
                  className="font-semibold text-[#2563EB] hover:underline"
                >
                  Complete profile -&gt;
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs lg:col-span-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#64748B]">
                <FileText className="h-7 w-7" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
                  CV Upload Status
                </p>
                <p className="mt-1 truncate text-sm font-bold text-[#172B4D]">
                  {cv?.fileName || "No CV uploaded yet"}
                </p>
                <p className="mt-1.5 text-xs text-[#64748B]">
                  {cv?.fileName
                    ? `${confirmedSkillsCount} confirmed skills`
                    : "Upload a PDF CV or add skills manually."}
                </p>
              </div>
            </div>
          </section>

          {/* KPI Cards */}
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
              <p className="text-sm font-medium text-[#64748B]">Matching Internships</p>
              <p className="mt-2 text-3xl font-bold text-[#172B4D]">{matchingCount}</p>
              <p className="mt-1.5 text-xs text-[#64748B]">
                Based on {confirmedSkillsCount} confirmed skills
              </p>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
              <p className="text-sm font-medium text-[#64748B]">Total Applications</p>
              <p className="mt-2 text-3xl font-bold text-[#172B4D]">
                {applications.length}
              </p>
              <p className="mt-1.5 text-xs text-[#64748B]">Submitted this semester</p>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
              <p className="text-sm font-medium text-[#64748B]">Pending Applications</p>
              <p className="mt-2 text-3xl font-bold text-amber-600">{pendingCount}</p>
              <p className="mt-1.5 text-xs text-[#64748B]">Awaiting recruiter review</p>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
              <p className="text-sm font-medium text-[#64748B]">Shortlisted</p>
              <p className="mt-2 text-3xl font-bold text-[#2563EB]">
                {shortlistedCount}
              </p>
              <p className="mt-1.5 text-xs text-[#64748B]">No shortlists yet</p>
            </div>
          </section>

          {/* Empty States */}
          <section className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#172B4D]">
                  Recommended Internships
                </h3>
                <Link
                  to="/internships"
                  className="text-sm font-semibold text-[#2563EB] hover:underline"
                >
                  View all -&gt;
                </Link>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-8 text-center shadow-xs">
                <p className="text-sm font-semibold text-[#172B4D]">
                  No recommended internships yet
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  Upload your CV or confirm skills to see matching roles.
                </p>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#172B4D]">
                  Recent Applications
                </h3>
                <Link
                  to="/applications"
                  className="text-sm font-semibold text-[#2563EB] hover:underline"
                >
                  View all -&gt;
                </Link>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-8 text-center shadow-xs">
                <p className="text-sm font-semibold text-[#172B4D]">
                  No applications yet
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  Applications you submit will appear here.
                </p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}