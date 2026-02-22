import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import './LandDetail.css';

const LandDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isBuyer } = useAuth();
  const [land, setLand] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    fetchLand();
  }, [id]);

  const fetchLand = async () => {
    try {
      const response = await api.get(`/lands/${id}`);
      if (response.data.success) {
        setLand(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching land:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInterest = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      const response = await api.post(`/lands/${id}/interest`);
      if (response.data.success) {
        alert('Interest expressed successfully! The seller will be notified.');
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to express interest');
    }
  };

  if (loading) {
    return <div className="loading-center">Loading...</div>;
  }

  if (!land) {
    return <div className="loading-center">Land not found</div>;
  }

  return (
    <div className="land-detail-container">
      <button className="btn-back" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="land-detail-content">
        <div className="land-detail-images">
          {land.images && land.images.length > 0 ? (
            <>
              <div className="main-image-container">
                <img
                  src={`http://localhost:5000${land.images[imageIndex]}`}
                  alt={land.title}
                  className="main-image"
                />
              </div>
              {land.images.length > 1 && (
                <div className="thumbnail-container">
                  {land.images.map((img, index) => (
                    <img
                      key={index}
                      src={`http://localhost:5000${img}`}
                      alt={`${land.title} ${index + 1}`}
                      className={`thumbnail ${index === imageIndex ? 'active' : ''}`}
                      onClick={() => setImageIndex(index)}
                    />
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="no-image">No images available</div>
          )}
        </div>

        <div className="land-detail-info">
          <h1 className="land-detail-title">{land.title}</h1>
          <p className="land-detail-price">₹{land.price?.toLocaleString()}</p>

          <div className="land-detail-meta">
            <div className="meta-item">
              <strong>Location:</strong>
              <p>{land.location?.address}</p>
              <p>{land.location?.city}, {land.location?.state} - {land.location?.pincode}</p>
            </div>
            <div className="meta-item">
              <strong>Area:</strong>
              <p>{land.area?.value} {land.area?.unit}</p>
            </div>
            <div className="meta-item">
              <strong>Category:</strong>
              <p className="capitalize">{land.category}</p>
            </div>
            <div className="meta-item">
              <strong>Status:</strong>
              <p className={`status ${land.status}`}>{land.status}</p>
            </div>
          </div>

          <div className="land-detail-description">
            <h2>Description</h2>
            <p>{land.description}</p>
          </div>

          {land.features && land.features.length > 0 && (
            <div className="land-detail-features">
              <h2>Features</h2>
              <ul>
                {land.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="seller-info">
            <h2>Seller Information</h2>
            <p><strong>Name:</strong> {land.seller?.name}</p>
            <p><strong>Email:</strong> {land.seller?.email}</p>
            {land.seller?.phone && <p><strong>Phone:</strong> {land.seller?.phone}</p>}
          </div>

          <div className="land-detail-stats">
            <p><strong>Views:</strong> {land.views || 0}</p>
            {land.interestedBuyers && (
              <p><strong>Interested Buyers:</strong> {land.interestedBuyers.length}</p>
            )}
          </div>

          {isBuyer && land.status === 'approved' && (
            <button className="btn-interest-large" onClick={handleInterest}>
              Express Interest
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default LandDetail;

