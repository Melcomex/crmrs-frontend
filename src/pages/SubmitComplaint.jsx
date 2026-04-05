import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { submitComplaint } from '../services/api';
import Navbar from '../components/Navbar';

const SubmitComplaint = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', description: '', category: 'plumbing' });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('title', form.title);
      formData.append('description', form.description);
      formData.append('category', form.category);
      if (image) formData.append('image', image);

      await submitComplaint(formData);
      setSuccess('Complaint submitted successfully!');
      setTimeout(() => navigate('/my-complaints'), 2000);
    } catch (err) {
      setError('Failed to submit complaint. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-lg mx-auto p-8">
        <h2 className="text-2xl font-bold text-green-700 mb-6">Submit a Complaint</h2>
        {success && <p className="text-green-600 mb-4">{success}</p>}
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow space-y-4">
          <input
            type="text"
            name="title"
            placeholder="Title (e.g. Blocked sink)"
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
          <select name="category" onChange={handleChange} className="w-full border p-2 rounded">
            <option value="plumbing">Plumbing</option>
            <option value="electrical">Electrical</option>
            <option value="carpentry">Carpentry</option>
            <option value="general">General</option>
          </select>
          <textarea
            name="description"
            placeholder="Describe the issue in detail..."
            onChange={handleChange}
            className="w-full border p-2 rounded h-32"
            required
          />

          {/* Image Upload */}
          <div className="border-2 border-dashed border-gray-300 rounded p-4 text-center">
            <label className="cursor-pointer">
              <p className="text-gray-500 mb-2">📸 Click to upload an image of the issue</p>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
              <span className="bg-gray-100 px-4 py-2 rounded text-sm text-gray-600 hover:bg-gray-200">
                Choose Image
              </span>
            </label>
            {preview && (
              <div className="mt-4">
                <img src={preview} alt="Preview" className="w-full h-48 object-cover rounded" />
              </div>
            )}
          </div>

          <button type="submit" className="w-full bg-green-700 text-white py-2 rounded hover:bg-green-800">
            Submit Complaint
          </button>
        </form>
      </div>
    </div>
  );
};

export default SubmitComplaint;