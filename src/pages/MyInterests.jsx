import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import './Dashboard.css';

const MyInterests = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [lands, setLands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInterests();
  }, []);

  const fetchInterests = async () => {
    try {
      setLoading(true);
      const response = await api.get('/users/my-interests');
      if (response.data.success) {
        setLands(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching interests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-sidebar">
        <h2 className="dashboard-logo">LandLink</h2>
        <div className="dashboard-user-info">
          <p className="user-name">{user?.name}</p>
          <p className="user-role">Buyer</p>
        </div>
        <nav className="dashboard-nav">
          <button className="nav-button" onClick={() => navigate('/dashboard')}>
            Browse Lands
          </button>
          <button className="nav-button active">My Interests</button>
          <button className="nav-button" onClick={() => navigate('/profile')}>
            Profile
          </button>
          <button className="nav-button" onClick={handleLogout}>Logout</button>
        </nav>
      </div>

      <div className="dashboard-main">
        <div className="dashboard-header">
          <h1>My Interested Lands</h1>
        </div>

        {loading ? (
          <div className="loading">Loading interests...</div>
        ) : lands.length === 0 ? (
          <div className="no-data">
            <p>You haven't expressed interest in any lands yet.</p>
            <button className="btn-primary" onClick={() => navigate('/dashboard')}>
              Browse Lands
            </button>
          </div>
        ) : (
          <div className="lands-grid">
            {lands.map((land) => (
              <div key={land._id} className="land-card">
                <div className="land-image-container">
                  {land.images && land.images.length > 0 ? (
                    <img
                      src={`http://localhost:5000${land.images[0]}`}
                      alt={land.title}
                      className="land-image"
                    />
                  ) : (
                    <div className="land-image-placeholder">No Image</div>
                  )}
                </div>
                <div className="land-info">
                  <h3 className="land-title">{land.title}</h3>
                  <p className="land-location">
                    {land.location?.city}, {land.location?.state}
                  </p>
                  <p className="land-area">
                    {land.area?.value} {land.area?.unit}
                  </p>
                  <p className="land-price">₹{land.price?.toLocaleString()}</p>
                  <p className="land-description">{land.description}</p>
                  <div className="land-actions">
                    <button
                      className="btn-view"
                      onClick={() => navigate(`/lands/${land._id}`)}
                    >
                      View Details
                    </button>
                  </div>
                  <div className="seller-contact">
                    <p><strong>Seller:</strong> {land.seller?.name}</p>
                    <p><strong>Email:</strong> {land.seller?.email}</p>
                    {land.seller?.phone && <p><strong>Phone:</strong> {land.seller?.phone}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyInterests;

