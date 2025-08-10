
import AuthForm from '../components/forms/AuthForm';
import { useAuth } from '../contexts/AuthContext';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const { setToken } = useAuth();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: (data: any) => axios.post('http://localhost:5001/api/auth/login', data),
    onSuccess: (response) => {
      setToken(response.data.token);
      navigate('/');
    },
  });

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded shadow-md">
        <h1 className="text-2xl font-bold text-center">Login</h1>
        <AuthForm onSubmit={mutation.mutate} />
        {mutation.isError && <p className="text-red-500">Login failed</p>}
        <p className="text-center">
          Don't have an account? <Link to="/signup" className="text-blue-500">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
