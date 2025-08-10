
import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import { useParams, Link } from 'react-router-dom';
import ExpenseForm from '../components/forms/ExpenseForm';

const ProjectDetails = () => {
  const { token } = useAuth();
  const { projectId } = useParams<{ projectId: string }>();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState('ESTIMATED');

  const { data: expenses, isLoading } = useQuery({
    queryKey: ['expenses', projectId],
    queryFn: () =>
      axios.get(`http://localhost:5001/api/expenses/${projectId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      ).then(res => res.data),
  });

  const createMutation = useMutation({
    mutationFn: (data: any) =>
      axios.post('http://localhost:5001/api/expenses', { ...data, projectId }, {
        headers: { Authorization: `Bearer ${token}` },
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses', projectId] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) =>
      axios.delete(`http://localhost:5001/api/expenses/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses', projectId] });
    },
  });

  const filteredExpenses = expenses?.filter((expense: any) => expense.type === activeTab);

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="p-4">
      <Link to={`/projects/${projectId}/dashboard`} className="text-blue-500 mb-4 inline-block">View Dashboard</Link>
      <div className="flex border-b">
        <button onClick={() => setActiveTab('ESTIMATED')} className={`py-2 px-4 ${activeTab === 'ESTIMATED' ? 'border-b-2 border-blue-500' : ''}`}>Estimated</button>
        <button onClick={() => setActiveTab('ACTUAL')} className={`py-2 px-4 ${activeTab === 'ACTUAL' ? 'border-b-2 border-blue-500' : ''}`}>Actual</button>
      </div>
      <div className="mt-4">
        <h2 className="text-xl font-semibold">Create Expense</h2>
        <ExpenseForm onSubmit={createMutation.mutate} type={activeTab} />
      </div>
      <div className="mt-4">
        {filteredExpenses?.map((expense: any) => (
          <div key={expense.id} className="p-4 mb-2 border rounded">
            <p>{expense.description}</p>
            <p>${expense.amount}</p>
            <button onClick={() => deleteMutation.mutate(expense.id)} className="text-red-500">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectDetails;
