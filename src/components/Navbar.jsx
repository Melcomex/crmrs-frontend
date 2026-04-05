import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem('role');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="bg-green-700 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">CRMRS - WSU</h1>
      <div className="flex gap-4 items-center">
        <Link to="/dashboard" className="hover:underline">Dashboard</Link>

        {role === 'student' && (
          <>
            <Link to="/my-complaints" className="hover:underline">My Complaints</Link>
            <Link to="/submit" className="hover:underline">Submit</Link>
          </>
        )}

        {role === 'admin' && (
          <Link to="/admin" className="hover:underline">Admin Panel</Link>
        )}

        <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded hover:bg-red-600">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;