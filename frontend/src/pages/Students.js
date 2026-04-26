import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ course: 'All', status: 'All', year: 'All', sort: 'newest' });
  const navigate = useNavigate();

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const params = { search, ...filters };
      const res = await axios.get('/api/students', { params });
      setStudents(res.data.data);
    } catch (err) {
      toast.error('Failed to fetch students');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(fetchStudents, 400);
    return () => clearTimeout(timer);
  }, [search, filters]);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete ${name}?`)) return;
    try {
      await axios.delete(`/api/students/${id}`);
      toast.success('Student deleted successfully');
      fetchStudents();
    } catch (err) {
      toast.error('Failed to delete student');
    }
  };

  const handleFilterChange = (key, value) => setFilters(prev => ({ ...prev, [key]: value }));

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Students</h1>
          <p>{students.length} students found</p>
        </div>
        <Link to="/students/add" className="btn btn-primary">➕ Add Student</Link>
      </div>

      {/* Search & Filters */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', gap: '16px', alignItems: 'end' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Search</label>
            <input
              type="text" className="form-control" placeholder="Search by name or email..."
              value={search} onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Course</label>
            <select className="form-control" value={filters.course} onChange={(e) => handleFilterChange('course', e.target.value)}>
              <option value="All">All Courses</option>
              {['BCA', 'BBA', 'BSc', 'BTech', 'MCA', 'MBA', 'MSc', 'MTech', 'Other'].map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Status</label>
            <select className="form-control" value={filters.status} onChange={(e) => handleFilterChange('status', e.target.value)}>
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Graduated">Graduated</option>
            </select>
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Year</label>
            <select className="form-control" value={filters.year} onChange={(e) => handleFilterChange('year', e.target.value)}>
              <option value="All">All Years</option>
              {[1, 2, 3, 4, 5, 6].map(y => <option key={y} value={y}>Year {y}</option>)}
            </select>
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Sort By</label>
            <select className="form-control" value={filters.sort} onChange={(e) => handleFilterChange('sort', e.target.value)}>
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="name">Name A-Z</option>
              <option value="marks">Highest Marks</option>
            </select>
          </div>
        </div>
      </div>

      {/* Students Table */}
      <div className="card">
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px' }}><div className="spinner" style={{ margin: '0 auto' }}></div></div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Student</th>
                  <th>Course</th>
                  <th>Year</th>
                  <th>Phone</th>
                  <th>Marks</th>
                  <th>Grade</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student, index) => (
                  <tr key={student._id}>
                    <td style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{index + 1}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{
                          width: '36px', height: '36px', background: 'var(--primary)',
                          borderRadius: '50%', display: 'flex', alignItems: 'center',
                          justifyContent: 'center', fontWeight: 700, fontSize: '14px', flexShrink: 0
                        }}>{student.name.charAt(0).toUpperCase()}</div>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '14px' }}>{student.name}</div>
                          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{student.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>{student.course}</td>
                    <td>Year {student.year}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{student.phone}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{
                          height: '6px', width: '60px', background: 'var(--dark3)', borderRadius: '3px', overflow: 'hidden'
                        }}>
                          <div style={{ height: '100%', width: `${student.marks}%`, background: student.marks >= 70 ? '#22c55e' : student.marks >= 50 ? '#f59e0b' : '#ef4444', borderRadius: '3px' }}></div>
                        </div>
                        <span style={{ fontSize: '13px' }}>{student.marks}%</span>
                      </div>
                    </td>
                    <td><span className="badge badge-grade">{student.grade}</span></td>
                    <td><span className={`badge badge-${student.status.toLowerCase()}`}>{student.status}</span></td>
                    <td>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button onClick={() => navigate(`/students/edit/${student._id}`)} className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '12px' }}>✏️ Edit</button>
                        <button onClick={() => handleDelete(student._id, student.name)} className="btn btn-danger" style={{ padding: '6px 12px', fontSize: '12px' }}>🗑️</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {students.length === 0 && (
                  <tr><td colSpan={9} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '60px' }}>
                    <div style={{ fontSize: '40px', marginBottom: '12px' }}>🎓</div>
                    <div>No students found. <Link to="/students/add" style={{ color: 'var(--primary)' }}>Add one?</Link></div>
                  </td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Students;
