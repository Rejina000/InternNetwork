import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import LoginForm from '../../components/LoginForm';
import { loginUser } from '../../api/authApi';

export default function LoginPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const registeredMessage = location.state?.registeredMessage || '';
  const registeredEmail =
    location.state?.registeredEmail || 'rejina@university.wlv.uk';

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleLogin = async ({ email, password, rememberMe }) => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      const data = await loginUser({ email, password });

      // Clear any previous session before saving the new one
      localStorage.removeItem('token');
      localStorage.removeItem('role');
      localStorage.removeItem('user');
      sessionStorage.removeItem('token');
      sessionStorage.removeItem('role');
      sessionStorage.removeItem('user');

      const storage = rememberMe ? localStorage : sessionStorage;

      if (data?.token) {
        storage.setItem('token', data.token);
      }

      const role = data?.user?.role || data?.role || 'student';
      storage.setItem('role', role);

      if (data?.user) {
        storage.setItem('user', JSON.stringify(data.user));
      }

      if (role === 'admin') {
        navigate('/admin/dashboard', { replace: true });
      } else if (role === 'recruiter') {
        navigate('/recruiter/dashboard', { replace: true });
      } else {
        navigate('/student/dashboard', { replace: true });
      }
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message ||
          err.message ||
          'Login failed. Please check your credentials.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {registeredMessage && (
        <div
          role="status"
          className="fixed top-4 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-700 shadow-sm"
        >
          {registeredMessage}
        </div>
      )}

      <LoginForm
        defaultEmail={registeredEmail}
        onSubmit={handleLogin}
        isLoading={isLoading}
        errorMessage={errorMessage}
      />
    </div>
  );
}