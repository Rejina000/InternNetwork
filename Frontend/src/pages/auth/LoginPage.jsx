import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginForm from '../../components/LoginForm';
import { loginUser } from '../../api/authApi';

export default function LoginPage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleLogin = async ({ email, password, rememberMe }) => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      const data = await loginUser({ email, password });
      const userRole = data?.user?.role || data?.role;

      if (data?.token) {
        const storage = rememberMe ? localStorage : sessionStorage;
        storage.setItem('token', data.token);
        if (userRole) storage.setItem('role', userRole);
      }

      if (userRole === 'admin') {
        navigate('/admin/dashboard');
      } else if (userRole === 'recruiter') {
        navigate('/recruiter/dashboard');
      } else {
        navigate('/student/dashboard');
      }
    } catch (error) {
      setErrorMessage(error.message || 'Unable to sign in. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <LoginForm
      defaultEmail="rejina@university.wlv.uk"
      onSubmit={handleLogin}
      isLoading={isLoading}
      errorMessage={errorMessage}
    />
  );
}