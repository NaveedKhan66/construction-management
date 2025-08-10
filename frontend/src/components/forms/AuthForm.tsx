
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

interface AuthFormProps {
  onSubmit: (data: any) => void;
  isRegister?: boolean;
}

const AuthForm = ({ onSubmit, isRegister = false }: AuthFormProps) => {
  const schema = z.object({
    email: z.string().email(),
    password: z.string().min(8),
    ...(isRegister && {
      firstName: z.string().min(1),
      lastName: z.string().min(1),
    }),
  });

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {isRegister && (
        <div className="flex space-x-4">
          <div>
            <input {...register('firstName')} placeholder="First Name" className="w-full p-2 border" />
            {errors.firstName && <p className="text-red-500">{errors.firstName.message?.toString()}</p>}
          </div>
          <div>
            <input {...register('lastName')} placeholder="Last Name" className="w-full p-2 border" />
            {errors.lastName && <p className="text-red-500">{errors.lastName.message?.toString()}</p>}
          </div>
        </div>
      )}
      <div>
        <input {...register('email')} placeholder="Email" className="w-full p-2 border" />
        {errors.email && <p className="text-red-500">{errors.email.message?.toString()}</p>}
      </div>
      <div>
        <input type="password" {...register('password')} placeholder="Password" className="w-full p-2 border" />
        {errors.password && <p className="text-red-500">{errors.password.message?.toString()}</p>}
      </div>
      <button type="submit" className="w-full p-2 text-white bg-blue-500 rounded">
        {isRegister ? 'Register' : 'Login'}
      </button>
    </form>
  );
};

export default AuthForm;
