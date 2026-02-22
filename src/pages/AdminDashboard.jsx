import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import './Dashboard.css';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [users, setUsers] = useState([]);
  const [lands, setLands] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, [activeTab]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      if (activeTab === 'overview') {
        const response = await api.get('/admin/dashboard');
        if (response.data.success) {
          setDashboardData(response.data.data);
        }
      } else if (activeTab === 'users') {
        const response = await api.get('/admin/users');
        if (response.data.success) {
          setUsers(response.data.data);
        }
      } else if (activeTab === 'lands') {
        const response = await api.get('/admin/lands');
        if (response.data.success) {
          setLands(response.data.data);
        }
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (landId, status) => {
    try {
      const response = await api.put(`/admin/lands/${landId}/status`, { status });
      if (response.data.success) {
        fetchDashboardData();
        alert(`Land ${status} successfully`);
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update status');
    }
  };

  const handleUserUpdate = async (userId, updates) => {
    try {
      const response = await api.put(`/admin/users/${userId}`, updates);
      if (response.data.success) {
        fetchDashboardData();
        alert('User updated successfully');
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update user');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return;
    }

    try {
      const response = await api.delete(`/admin/users/${userId}`);
      if (response.data.success) {
        fetchDashboardData();
        alert('User deleted successfully');
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete user');
    }
  };

  const handleDeleteLand = async (landId) => {
    if (!window.confirm('Are you sure you want to delete this land listing?')) {
      return;
    }

    try {
      const response = await api.delete(`/admin/lands/${landId}`);
      if (response.data.success) {
        fetchDashboardData();
        alert('Land listing deleted successfully');
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete listing');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-sidebar">
        <h2 className="dashboard-logo">LandLink Admin</h2>
        <div className="dashboard-user-info">
          <p className="user-name">{user?.name}</p>
          <p className="user-role">Administrator</p>
        </div>
        <nav className="dashboard-nav">
          <button
            className={`nav-button ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button
            className={`nav-button ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            Users
          </button>
          <button
            className={`nav-button ${activeTab === 'lands' ? 'active' : ''}`}
            onClick={() => setActiveTab('lands')}
          >
            Land Listings
          </button>
          {/* <button className="nav-button" onClick={() => navigate('/profile')}>
            Profile
          </button>
          // <button className="nav-button" onClick={handleLogout}>Logout</button> */}
        </nav>
      </div>

      <div className="dashboard-main">
        {activeTab === 'overview' && (
          <>
            <div className="dashboard-header">
              <h1>Admin Dashboard</h1>
            </div>
            {loading ? (
              <div className="loading">Loading...</div>
            ) : dashboardData && (
              <div>
                <div className="stats-grid">
                  <div className="stat-card">
                    <h3>{dashboardData.users?.total}</h3>
                    <p>Total Users</p>
                  </div>
                  <div className="stat-card">
                    <h3>{dashboardData.users?.sellers}</h3>
                    <p>Sellers</p>
                  </div>
                  <div className="stat-card">
                    <h3>{dashboardData.users?.buyers}</h3>
                    <p>Buyers</p>
                  </div>
                  <div className="stat-card">
                    <h3>{dashboardData.lands?.total}</h3>
                    <p>Total Listings</p>
                  </div>
                  <div className="stat-card">
                    <h3>{dashboardData.lands?.pending}</h3>
                    <p>Pending Approval</p>
                  </div>
                  <div className="stat-card">
                    <h3>{dashboardData.lands?.approved}</h3>
                    <p>Approved</p>
                  </div>
                  {/* <div className="stat-card">
                    <h3>{dashboardData.lands?.sold}</h3>
                    <p>Sold</p>
                  </div> */}
                </div>
              </div>
            )}
          </>
        )}

        {activeTab === 'users' && (
          <>
            <div className="dashboard-header">
              <h1>User Management</h1>
            </div>
            {loading ? (
              <div className="loading">Loading users...</div>
            ) : (
              <div className="table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Verified</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u._id}>
                        <td>{u.name}</td>
                        <td>{u.email}</td>
                        <td>
                          <select
                            value={u.role}
                            onChange={(e) => handleUserUpdate(u._id, { role: e.target.value })}
                          >
                            <option value="buyer">Buyer</option>
                            <option value="seller">Seller</option>
                            <option value="admin">Admin</option>
                          </select>
                        </td>
                        <td>
                          <input
                            type="checkbox"
                            checked={u.isVerified}
                            onChange={(e) => handleUserUpdate(u._id, { isVerified: e.target.checked })}
                          />
                        </td>
                        <td>
                          <button
                            className="btn-delete"
                            onClick={() => handleDeleteUser(u._id)}
                            disabled={u.role === 'admin'}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {activeTab === 'lands' && (
          <>
            <div className="dashboard-header">
              <h1>Land Listings Management</h1>
            </div>
            {loading ? (
              <div className="loading">Loading listings...</div>
            ) : (
              <div className="table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Seller</th>
                      <th>Location</th>
                      <th>Price</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lands.map((land) => (
                      <tr key={land._id}>
                        <td>{land.title}</td>
                        <td>{land.seller?.name}</td>
                        <td>{land.location?.city}, {land.location?.state}</td>
                        <td>₹{land.price?.toLocaleString()}</td>
                        <td>
                          <select
                            value={land.status}
                            onChange={(e) => handleStatusChange(land._id, e.target.value)}
                          >
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
                            <option value="rejected">Rejected</option>
                            {/* <option value="sold">Sold</option> */}
                          </select>
                        </td>
                        <td>
                          <button
                            className="btn-delete"
                            onClick={() => handleDeleteLand(land._id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

