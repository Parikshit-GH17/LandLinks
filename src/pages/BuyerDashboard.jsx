import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import './Dashboard.css';

const BuyerDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [lands, setLands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLands();
  }, []);

  const fetchLands = async () => {
    try {
      setLoading(true);
      const response = await api.get('/lands');
      if (response.data.success) {
        setLands(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching lands:', error);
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
          <button className="nav-button" onClick={handleLogout}>
            Logout
          </button>
        </nav>
      </div>

      <div className="dashboard-main">
        <div className="dashboard-header">
          <h1>Available Lands</h1>
        </div>

        {loading ? (
          <div className="loading">Loading lands...</div>
        ) : lands.length === 0 ? (
          <div className="no-data">No lands available</div>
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
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BuyerDashboard;