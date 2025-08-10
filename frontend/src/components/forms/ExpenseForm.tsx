
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

interface ExpenseFormProps {
  onSubmit: (data: any) => void;
  type: string;
}

const schema = z.object({
  description: z.string().min(1, 'Description is required'),
  amount: z.number().min(0.01, 'Amount is required'),
});

const ExpenseForm = ({ onSubmit, type }: ExpenseFormProps) => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      description: '',
      amount: 0,
    }
  });

  const handleFormSubmit = (data: any) => {
    onSubmit({ ...data, type });
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <div>
        <input {...register('description')} placeholder="Expense Description" className="w-full p-2 border" />
        {errors.description && <p className="text-red-500">{errors.description.message?.toString()}</p>}
      </div>
      <div>
        <input type="number" step="0.01" {...register('amount', { valueAsNumber: true })} placeholder="Amount" className="w-full p-2 border" />
        {errors.amount && <p className="text-red-500">{errors.amount.message?.toString()}</p>}
      </div>
      <button type="submit" className="p-2 text-white bg-blue-500 rounded">Add Expense</button>
    </form>
  );
};

export default ExpenseForm;
