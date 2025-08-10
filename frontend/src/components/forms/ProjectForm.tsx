
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import { useAuth } from '../../contexts/AuthContext';
import { useState } from 'react';

interface ProjectFormProps {
  onSubmit: (data: any) => void;
}

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().min(1, 'Description is required'),
  imageUrl: z.string().optional(),
});

const ProjectForm = ({ onSubmit }: ProjectFormProps) => {
  const { register, handleSubmit, formState: { errors }, setValue } = useForm({ resolver: zodResolver(schema) });
  const { token } = useAuth();
  const [imageUrl, setImageUrl] = useState('');

  const uploadMutation = useMutation({
    mutationFn: (file: File) => {
      const formData = new FormData();
      formData.append('image', file);
      return axios.post('http://localhost:5001/api/upload', formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
    },
    onSuccess: (response) => {
      setImageUrl(response.data.filePath);
      setValue('imageUrl', response.data.filePath);
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      uploadMutation.mutate(e.target.files[0]);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <input {...register('name')} placeholder="Project Name" className="w-full p-2 border" />
        {errors.name && <p className="text-red-500">{errors.name.message?.toString()}</p>}
      </div>
      <div>
        <textarea {...register('description')} placeholder="Project Description" className="w-full p-2 border" />
        {errors.description && <p className="text-red-500">{errors.description.message?.toString()}</p>}
      </div>
      <div>
        <input type="file" onChange={handleFileChange} className="w-full p-2 border" />
        {imageUrl && <img src={`http://localhost:5001${imageUrl}`} alt="preview" className="mt-2 h-24" />}
      </div>
      <input type="hidden" {...register('imageUrl')} />
      <button type="submit" className="p-2 text-white bg-blue-500 rounded">Submit</button>
    </form>
  );
};

export default ProjectForm;
