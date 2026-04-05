import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../services/api';

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    full_name: '', student_number: '', email: '',
    residence: '', room_number: '', password: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(form);
      navigate('/login');
    } catch (err) {
      setError('Registration failed. Email or student number may already exist.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-green-700 mb-6 text-center">Register</h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" name="full_name" placeholder="Full Name" onChange={handleChange} className="w-full border p-2 rounded" required />
          <input type="text" name="student_number" placeholder="Student Number" onChange={handleChange} className="w-full border p-2 rounded" required />
          <input type="email" name="email" placeholder="Email" onChange={handleChange} className="w-full border p-2 rounded" required />
          <input type="text" name="residence" placeholder="Residence Name" onChange={handleChange} className="w-full border p-2 rounded" required />
          <input type="text" name="room_number" placeholder="Room Number" onChange={handleChange} className="w-full border p-2 rounded" required />
          <input type="password" name="password" placeholder="Password" onChange={handleChange} className="w-full border p-2 rounded" required />
          <button type="submit" className="w-full bg-green-700 text-white py-2 rounded hover:bg-green-800">
            Register
          </button>
        </form>
        <p className="mt-4 text-center text-sm">
          Already have an account? <Link to="/login" className="text-green-700 font-semibold">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;