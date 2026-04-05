import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const categories = [
  { name: 'Plumbing', icon: '🚿', color: 'bg-blue-100' },
  { name: 'Electrical', icon: '⚡', color: 'bg-yellow-100' },
  { name: 'Carpentry', icon: '🪚', color: 'bg-orange-100' },
  { name: 'General', icon: '🔧', color: 'bg-gray-100' },
];

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto p-8">
        <h2 className="text-2xl font-bold text-green-700 mb-2">Welcome to CRMRS</h2>
        <p className="text-gray-600 mb-8">Select a category to submit a maintenance complaint</p>
        <div className="grid grid-cols-2 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.name}
              onClick={() => navigate('/submit')}
              className={`${cat.color} p-6 rounded-lg shadow cursor-pointer hover:scale-105 transition-transform`}
            >
              <div className="text-4xl mb-2">{cat.icon}</div>
              <h3 className="text-lg font-semibold">{cat.name}</h3>
              <p className="text-sm text-gray-500">Click to report a {cat.name.toLowerCase()} issue</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;