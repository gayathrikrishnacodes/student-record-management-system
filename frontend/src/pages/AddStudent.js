import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const AddStudent = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', age: '',
    course: 'BCA', year: '1', gender: 'Male',
    address: '', status: 'Active', marks: ''
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('/api/students', formData);
      toast.success('Student added successfully!');
      navigate('/students');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add student');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Add Student</h1>
          <p>Fill in the details to add a new student</p>
        </div>
        <Link to="/students" className="btn btn-outline">← Back to Students</Link>
      </div>

      <div className="card" style={{ maxWidth: '800px' }}>
        <form onSubmit={handleSubmit}>
          <div className="grid-2">
            <div className="form-group">
              <label>Full Name *</label>
              <input type="text" name="name" className="form-control" placeholder="Student full name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Email Address *</label>
              <input type="email" name="email" className="form-control" placeholder="student@example.com" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Phone Number *</label>
              <input type="tel" name="phone" className="form-control" placeholder="+91 9876543210" value={formData.phone} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Age *</label>
              <input type="number" name="age" className="form-control" placeholder="Age" value={formData.age} onChange={handleChange} required min="5" max="100" />
            </div>
            <div className="form-group">
              <label>Course *</label>
              <select name="course" className="form-control" value={formData.course} onChange={handleChange} required>
                {['BCA', 'BBA', 'BSc', 'BTech', 'MCA', 'MBA', 'MSc', 'MTech', 'Other'].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Year *</label>
              <select name="year" className="form-control" value={formData.year} onChange={handleChange} required>
                {[1, 2, 3, 4, 5, 6].map(y => (
                  <option key={y} value={y}>Year {y}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Gender *</label>
              <select name="gender" className="form-control" value={formData.gender} onChange={handleChange} required>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Status</label>
              <select name="status" className="form-control" value={formData.status} onChange={handleChange}>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Graduated">Graduated</option>
              </select>
            </div>
            <div className="form-group">
              <label>Marks (0-100)</label>
              <input type="number" name="marks" className="form-control" placeholder="Enter marks" value={formData.marks} onChange={handleChange} min="0" max="100" />
            </div>
            <div className="form-group">
              <label>Address</label>
              <input type="text" name="address" className="form-control" placeholder="Student address" value={formData.address} onChange={handleChange} />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
            <button type="submit" className="btn btn-primary" disabled={loading} style={{ padding: '12px 28px' }}>
              {loading ? 'Adding...' : '✅ Add Student'}
            </button>
            <button type="button" className="btn btn-outline" onClick={() => navigate('/students')}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStudent;
