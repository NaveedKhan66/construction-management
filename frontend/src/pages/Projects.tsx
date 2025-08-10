
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import ProjectForm from '../components/forms/ProjectForm';
import { Link } from 'react-router-dom';

const Projects = () => {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  const { data: projects, isLoading } = useQuery({
    queryKey: ['projects'],
    queryFn: () =>
      axios.get('http://localhost:5001/api/projects', {
        headers: { Authorization: `Bearer ${token}` },
      }).then(res => res.data),
  });

  const createMutation = useMutation({
    mutationFn: (data: any) =>
      axios.post('http://localhost:5001/api/projects', data, {
        headers: { Authorization: `Bearer ${token}` },
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) =>
      axios.delete(`http://localhost:5001/api/projects/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Projects</h1>
      <div className="mb-4">
        <h2 className="text-xl font-semibold">Create Project</h2>
        <ProjectForm onSubmit={createMutation.mutate} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project: any) => (
          <div key={project.id} className="p-4 mb-2 border rounded">
            {project.imageUrl && <img src={`http://localhost:5001${project.imageUrl}`} alt={project.name} className="w-full h-32 object-cover mb-2" />}
            <Link to={`/projects/${project.id}`}>
              <h3 className="text-lg font-semibold">{project.name}</h3>
            </Link>
            <p>{project.description}</p>
            <button onClick={() => deleteMutation.mutate(project.id)} className="text-red-500">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
