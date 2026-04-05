import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser, getMe } from '../services/api';

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ student_number: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser(form);
      localStorage.setItem('token', res.data.access_token);

      // Fetch user role and save it
      const userRes = await getMe();
      localStorage.setItem('role', userRes.data.role);
      localStorage.setItem('user', JSON.stringify(userRes.data));

      navigate('/dashboard');
    } catch (err) {
      setError('Invalid student number or password');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-green-700 mb-6 text-center">CRMRS Login</h2>
        <p className="text-center text-gray-500 mb-4 text-sm">Walter Sisulu University</p>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="student_number"
            placeholder="Student Number"
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
          <button type="submit" className="w-full bg-green-700 text-white py-2 rounded hover:bg-green-800">
            Login
          </button>
        </form>
        <p className="mt-4 text-center text-sm">
          Don't have an account? <Link to="/register" className="text-green-700 font-semibold">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;