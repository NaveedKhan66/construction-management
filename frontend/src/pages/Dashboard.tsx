
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import { useParams } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const { token } = useAuth();
  const { projectId } = useParams<{ projectId: string }>();

  const { data: expenses, isLoading } = useQuery({
    queryKey: ['expenses', projectId],
    queryFn: () =>
      axios.get(`http://localhost:5001/api/expenses/${projectId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      ).then(res => res.data),
  });

  const totalEstimated = expenses?.filter((e: any) => e.type === 'ESTIMATED').reduce((acc: number, curr: any) => acc + curr.amount, 0) || 0;
  const totalActual = expenses?.filter((e: any) => e.type === 'ACTUAL').reduce((acc: number, curr: any) => acc + curr.amount, 0) || 0;
  const variance = totalEstimated - totalActual;
  const variancePercentage = totalEstimated > 0 ? (variance / totalEstimated) * 100 : 0;

  const chartData = [
    {
      name: 'Expenses',
      estimated: totalEstimated,
      actual: totalActual,
    },
  ];

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Project Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <div className="p-4 border rounded">
          <h2 className="text-lg font-semibold">Total Estimated</h2>
          <p>${totalEstimated.toFixed(2)}</p>
        </div>
        <div className="p-4 border rounded">
          <h2 className="text-lg font-semibold">Total Actual</h2>
          <p>${totalActual.toFixed(2)}</p>
        </div>
        <div className="p-4 border rounded">
          <h2 className="text-lg font-semibold">Variance</h2>
          <p className={variance >= 0 ? 'text-green-500' : 'text-red-500'}>${variance.toFixed(2)}</p>
        </div>
        <div className="p-4 border rounded">
          <h2 className="text-lg font-semibold">Variance %</h2>
          <p className={variancePercentage >= 0 ? 'text-green-500' : 'text-red-500'}>{variancePercentage.toFixed(2)}%</p>
        </div>
      </div>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="estimated" fill="#8884d8" />
            <Bar dataKey="actual" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;
