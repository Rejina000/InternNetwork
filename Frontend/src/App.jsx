import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/public/LandingPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import StudentDashboard from './pages/student/StudentDashboard';

function PlaceholderView({ title }) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B] p-8">
      <div className="max-w-3xl mx-auto rounded-xl bg-white border border-[#E2E8F0] p-6 shadow-sm">
        <h1 className="text-xl font-semibold text-[#172B4D]">{title}</h1>
        <p className="mt-2 text-sm text-[#64748B]">
          Placeholder screen ready for implementation.
        </p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public landing page */}
        <Route path="/" element={<LandingPage />} />

        {/* Auth routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/register"
          element={<RegisterPage initialRole="student" />}
        />
        <Route
          path="/register/student"
          element={<RegisterPage initialRole="student" />}
        />
        <Route
          path="/register/recruiter"
          element={<RegisterPage initialRole="recruiter" />}
        />
        <Route
          path="/forgot-password"
          element={<PlaceholderView title="Forgot Password" />}
        />

        {/* Role-based dashboards */}
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route
          path="/recruiter/dashboard"
          element={<PlaceholderView title="Recruiter Dashboard" />}
        />
        <Route
          path="/admin/dashboard"
          element={<PlaceholderView title="Admin Dashboard" />}
        />

        {/* Fallback to landing page */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}