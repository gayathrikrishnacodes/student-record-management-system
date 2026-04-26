import { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Link } from 'react-router-dom';

const COLORS = ['#6c63ff', '#ff6584', '#22c55e', '#f59e0b', '#06b6d4', '#8b5cf6'];

const StatCard = ({ title, value, icon, color, subtitle }) => (
  <div className="card" style={{ borderLeft: `4px solid ${color}` }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div>
        <p style={{ color: 'var(--text-muted)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>{title}</p>
        <h2 style={{ fontSize: '36px', fontWeight: 800, fontFamily: 'Syne', color }}>{value}</h2>
        {subtitle && <p style={{ color: 'var(--text-muted)', fontSize: '12px', marginTop: '4px' }}>{subtitle}</p>}
      </div>
      <div style={{ fontSize: '32px' }}>{icon}</div>
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get('/api/dashboard');
        setStats(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;
  if (!stats) return <div>Failed to load dashboard</div>;

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const monthlyData = stats.monthlyEnrollment.map(item => ({
    month: monthNames[item._id.month - 1],
    students: item.count
  }));

  const genderData = stats.studentsByGender.map(item => ({
    name: item._id,
    value: item.count
  }));

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's what's happening.</p>
        </div>
        <Link to="/students/add" className="btn btn-primary">➕ Add Student</Link>
      </div>

      {/* Stat Cards */}
      <div className="grid-4" style={{ marginBottom: '28px' }}>
        <StatCard title="Total Students" value={stats.totalStudents} icon="🎓" color="#6c63ff" subtitle="All records" />
        <StatCard title="Active" value={stats.activeStudents} icon="✅" color="#22c55e" subtitle="Currently enrolled" />
        <StatCard title="Graduated" value={stats.graduatedStudents} icon="🏆" color="#f59e0b" subtitle="Completed" />
        <StatCard title="Avg Marks" value={`${stats.averageMarks}%`} icon="📈" color="#06b6d4" subtitle={`High: ${stats.maxMarks}%`} />
      </div>

      {/* Charts Row 1 */}
      <div className="grid-2" style={{ marginBottom: '28px' }}>
        {/* Students by Course */}
        <div className="card">
          <h3 style={{ marginBottom: '20px', fontSize: '16px' }}>📚 Students by Course</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={stats.studentsByCourse.map(item => ({ course: item._id, count: item.count }))}>
              <XAxis dataKey="course" tick={{ fill: '#9997b3', fontSize: 12 }} />
              <YAxis tick={{ fill: '#9997b3', fontSize: 12 }} />
              <Tooltip contentStyle={{ background: 'var(--dark3)', border: '1px solid var(--border)', borderRadius: '8px' }} />
              <Bar dataKey="count" fill="#6c63ff" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Gender Distribution */}
        <div className="card">
          <h3 style={{ marginBottom: '20px', fontSize: '16px' }}>👥 Gender Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={genderData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {genderData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: 'var(--dark3)', border: '1px solid var(--border)', borderRadius: '8px' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid-2" style={{ marginBottom: '28px' }}>
        {/* Monthly Enrollment */}
        <div className="card">
          <h3 style={{ marginBottom: '20px', fontSize: '16px' }}>📅 Monthly Enrollment</h3>
          {monthlyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={monthlyData}>
                <XAxis dataKey="month" tick={{ fill: '#9997b3', fontSize: 12 }} />
                <YAxis tick={{ fill: '#9997b3', fontSize: 12 }} />
                <Tooltip contentStyle={{ background: 'var(--dark3)', border: '1px solid var(--border)', borderRadius: '8px' }} />
                <Line type="monotone" dataKey="students" stroke="#6c63ff" strokeWidth={3} dot={{ fill: '#6c63ff', r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
              No enrollment data yet
            </div>
          )}
        </div>

        {/* Grade Distribution */}
        <div className="card">
          <h3 style={{ marginBottom: '20px', fontSize: '16px' }}>🎯 Grade Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={stats.studentsByGrade.map(item => ({ grade: item._id, count: item.count }))}>
              <XAxis dataKey="grade" tick={{ fill: '#9997b3', fontSize: 12 }} />
              <YAxis tick={{ fill: '#9997b3', fontSize: 12 }} />
              <Tooltip contentStyle={{ background: 'var(--dark3)', border: '1px solid var(--border)', borderRadius: '8px' }} />
              <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                {stats.studentsByGrade.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Students */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '16px' }}>🕐 Recently Added Students</h3>
          <Link to="/students" className="btn btn-outline" style={{ padding: '8px 16px', fontSize: '13px' }}>View All</Link>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Course</th>
                <th>Year</th>
                <th>Marks</th>
                <th>Grade</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentStudents.map(student => (
                <tr key={student._id}>
                  <td><div style={{ fontWeight: 600 }}>{student.name}</div><div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{student.email}</div></td>
                  <td>{student.course}</td>
                  <td>Year {student.year}</td>
                  <td>{student.marks}%</td>
                  <td><span className="badge badge-grade">{student.grade}</span></td>
                  <td><span className={`badge badge-${student.status.toLowerCase()}`}>{student.status}</span></td>
                </tr>
              ))}
              {stats.recentStudents.length === 0 && (
                <tr><td colSpan={6} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '40px' }}>No students added yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
