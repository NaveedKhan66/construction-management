
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold">Welcome to the Construction Management App</h1>
      <Link to="/projects" className="text-blue-500">Go to Projects</Link>
    </div>
  );
};

export default Home;
