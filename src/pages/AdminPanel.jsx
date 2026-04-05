import { useEffect, useState } from 'react';
import { getAllComplaints, updateComplaintStatus } from '../services/api';
import Navbar from '../components/Navbar';

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  in_progress: 'bg-blue-100 text-blue-800',
  resolved: 'bg-green-100 text-green-800',
};

const AdminPanel = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllComplaints()
      .then((res) => setComplaints(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await updateComplaintStatus(id, { status });
      setComplaints(complaints.map((c) => c.id === id ? { ...c, status } : c));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto p-8">
        <h2 className="text-2xl font-bold text-green-700 mb-6">Admin Panel - All Complaints</h2>
        {loading ? (
          <p>Loading...</p>
        ) : complaints.length === 0 ? (
          <p className="text-gray-500">No complaints submitted yet.</p>
        ) : (
          <div className="space-y-4">
            {complaints.map((c) => (
              <div key={c.id} className="bg-white p-6 rounded shadow">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg font-semibold">{c.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[c.status]}`}>
                    {c.status.replace('_', ' ')}
                  </span>
                </div>
                <p className="text-gray-600 text-sm">{c.description}</p>
                <p className="text-gray-400 text-xs mt-2">Category: {c.category} | User ID: {c.user_id}</p>
                {c.image_url && (
                <img
                     src={`http://127.0.0.1:8000${c.image_url}`}
                     alt="Complaint"
                     className="mt-4 w-full h-48 object-cover rounded"
                />
                        )}
                        
                <div className="mt-4">
                  <select
                    value={c.status}
                    onChange={(e) => handleStatusChange(c.id, e.target.value)}
                    className="border p-2 rounded text-sm"
                  >
                    <option value="pending">Pending</option>
                    <option value="in_progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;