import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import './Dashboard.css';

const SellerDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [lands, setLands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    // total: 0,
    // pending: 0,
    // approved: 0,
    // sold: 0,
  });

  // useEffect(() => {
  //   fetchMyListings();
  // }, []);

  // const fetchMyListings = async () => {
  //   try {
  //     setLoading(true);
  //     const response = await api.get('/users/my-listings');
  //     if (response.data.success) {
  //       const listings = response.data.data;
  //       setLands(listings);
  //       setStats({
  //         total: listings.length,
  //         pending: listings.filter(l => l.status === 'pending').length,
  //         approved: listings.filter(l => l.status === 'approved').length,
  //         sold: listings.filter(l => l.status === 'sold').length,
  //       });
  //     }
  //   } catch (error) {
  //     console.error('Error fetching listings:', error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // const handleDelete = async (landId) => {
  //   if (!window.confirm('Are you sure you want to delete this listing?')) {
  //     return;
  //   }

  //   try {
  //     const response = await api.delete(`/lands/${landId}`);
  //     if (response.data.success) {
  //       fetchMyListings();
  //       alert('Listing deleted successfully');
  //     }
  //   } catch (error) {
  //     alert(error.response?.data?.message || 'Failed to delete listing');
  //   }
  // };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // const getStatusColor = (status) => {
  //   switch (status) {
  //     case 'approved':
  //       return 'status-approved';
  //     case 'pending':
  //       return 'status-pending';
  //     case 'rejected':
  //       return 'status-rejected';
  //     case 'sold':
  //       return 'status-sold';
  //     default:
  //       return '';
  //   }
  // };

  return (
    <div className="dashboard-container">
      <div className="dashboard-sidebar">
        <h2 className="dashboard-logo">LandLink</h2>
        <div className="dashboard-user-info">
          <p className="user-name">{user?.name}</p>
          <p className="user-role">Seller</p>
        </div>
        <nav className="dashboard-nav">
          <button className="nav-button active">My Listings</button>
          <button className="nav-button" onClick={() => navigate('/add-listing')}>
            Add New Listing
          </button>
          {/* <button className="nav-button" onClick={() => navigate('/profile')}>
            Profile
          </button> */}
          <button className="nav-button" onClick={handleLogout}>Logout</button>
        </nav>
      </div>

      <div className="dashboard-main">
        <div className="dashboard-header">
          {/* <h1>My Land Listings</h1> */}
          <button className="btn-primary" onClick={() => navigate('/add-listing')}>
            + Add New Listing
          </button>
        </div>
{/* 
        <div className="stats-grid">
          <div className="stat-card">
            <h3>{stats.total}</h3>
            <p>Total Listings</p>
          </div>
          <div className="stat-card">
            <h3>{stats.pending}</h3>
            <p>Pending</p>
          </div>
          <div className="stat-card">
            <h3>{stats.approved}</h3>
            <p>Approved</p>
          </div>
          <div className="stat-card">
            <h3>{stats.sold}</h3>
            <p>Sold</p>
          </div>
        </div> */}

        {loading ? (
          <div className="loading"></div>
        ) : lands.length === 0 ? (
          <div className="no-data">
            <p>You haven't created any listings yet.</p>
            <button className="btn-primary" onClick={() => navigate('/add-listing')}>
              Create Your First Listing
            </button>
          </div>
        ) : (
          <div className="listings-table-container">
            <table className="listings-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Title</th>
                  <th>Location</th>
                  <th>Area</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Views</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {lands.map((land) => (
                  <tr key={land._id}>
                    <td>
                      {land.images && land.images.length > 0 ? (
                        <img
                          src={`http://localhost:5000${land.images[0]}`}
                          alt={land.title}
                          className="table-image"
                        />
                      ) : (
                        <div className="table-image-placeholder">No Image</div>
                      )}
                    </td>
                    <td>{land.title}</td>
                    <td>{land.location?.city}, {land.location?.state}</td>
                    <td>{land.area?.value} {land.area?.unit}</td>
                    <td>₹{land.price?.toLocaleString()}</td>
                    <td>
                      <span className={`status-badge ${getStatusColor(land.status)}`}>
                        {land.status}
                      </span>
                    </td>
                    <td>{land.views || 0}</td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn-edit"
                          onClick={() => navigate(`/edit-listing/${land._id}`)}
                        >
                          Edit
                        </button>
                        {/* <button
                          className="btn-delete"
                          onClick={() => handleDelete(land._id)}
                        >
                          Delete
                        </button> */}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerDashboard;

