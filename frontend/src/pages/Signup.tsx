
import AuthForm from '../components/forms/AuthForm';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: (data: any) => axios.post('http://localhost:5001/api/auth/register', data),
    onSuccess: () => {
      navigate('/login');
    },
  });

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded shadow-md">
        <h1 className="text-2xl font-bold text-center">Register</h1>
        <AuthForm onSubmit={mutation.mutate} isRegister />
        {mutation.isError && <p className="text-red-500">Registration failed</p>}
      </div>
    </div>
  );
};

export default Signup;
