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
      await registerUser(payload);

      // Do not store auth tokens here; send the user to /login to sign in
      navigate('/login', {
        replace: true,
        state: {
          registeredEmail: payload.email,
          registeredMessage: 'Account created. Please log in to continue.',
        },
      });
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message ||
          'Registration failed. Please check your details and try again.'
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