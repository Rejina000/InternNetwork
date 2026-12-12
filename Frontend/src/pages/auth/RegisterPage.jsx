import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RegisterForm from '../../components/RegisterForm';
import { registerUser } from '../../api/authApi';

export default function RegisterPage({ initialRole = 'student' }) {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleRegister = async (payload) => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      const data = await registerUser(payload);
      const userRole = data?.user?.role || data?.role || payload.role;

      if (data?.token) {
        localStorage.setItem('token', data.token);
        if (userRole) localStorage.setItem('role', userRole);

        if (userRole === 'recruiter') {
          navigate('/recruiter/dashboard');
        } else {
          navigate('/student/dashboard');
        }
      } else {
        navigate('/login');
      }
    } catch (error) {
      setErrorMessage(
        error.message || 'Unable to create account. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <RegisterForm
      initialRole={initialRole}
      onSubmit={handleRegister}
      isLoading={isLoading}
      errorMessage={errorMessage}
    />
  );
}