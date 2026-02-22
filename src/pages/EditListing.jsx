import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import './AddListing.css';

const EditListing = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    latitude: '',
    longitude: '',
    price: '',
    areaValue: '',
    areaUnit: 'sqft',
    category: 'residential',
    features: '',
  });
  const [images, setImages] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchListing();
  }, [id]);

  const fetchListing = async () => {
    try {
      const response = await api.get(`/lands/${id}`);
      if (response.data.success) {
        const land = response.data.data;
        setFormData({
          title: land.title || '',
          description: land.description || '',
          address: land.location?.address || '',
          city: land.location?.city || '',
          state: land.location?.state || '',
          pincode: land.location?.pincode || '',
          latitude: land.location?.coordinates?.latitude || '',
          longitude: land.location?.coordinates?.longitude || '',
          price: land.price || '',
          areaValue: land.area?.value || '',
          areaUnit: land.area?.unit || 'sqft',
          category: land.category || 'residential',
          features: land.features?.join(', ') || '',
        });
        setExistingImages(land.images || []);
      }
    } catch (error) {
      setError('Failed to load listing');
    } finally {
      setFetching(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (images.length + files.length > 10) {
      setError('Maximum 10 images allowed');
      return;
    }
    setImages([...images, ...files]);
    setError('');
  };

  const removeExistingImage = (index) => {
    setExistingImages(existingImages.filter((_, i) => i !== index));
  };

  const removeNewImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (existingImages.length === 0 && images.length === 0) {
      setError('Please have at least one image');
      return;
    }

    setLoading(true);

    try {
      const formDataToSend = new FormData();
      
      // Add form fields
      Object.keys(formData).forEach((key) => {
        if (key !== 'features' || formData[key]) {
          formDataToSend.append(key, formData[key]);
        }
      });

      // Add new images
      images.forEach((image) => {
        formDataToSend.append('images', image);
      });

      const response = await api.put(`/lands/${id}`, formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success) {
        alert('Listing updated successfully!');
        navigate('/dashboard');
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to update listing');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return <div className="loading-center">Loading...</div>;
  }

  return (
    <div className="add-listing-container">
      <div className="add-listing-content">
        <h1>Edit Land Listing</h1>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="listing-form">
          <div className="form-section">
            <h2>Basic Information</h2>
            <div className="form-row">
              <div className="form-group">
                <label>Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Beautiful Land in Downtown"
                />
              </div>
              <div className="form-group">
                <label>Category *</label>
                <select name="category" value={formData.category} onChange={handleChange} required>
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                  <option value="agricultural">Agricultural</option>
                  <option value="industrial">Industrial</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows="4"
                placeholder="Describe the land, its features, and any important details..."
              />
            </div>
          </div>

          <div className="form-section">
            <h2>Location</h2>
            <div className="form-group">
              <label>Address *</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                placeholder="Street address"
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>City *</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>State *</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Pincode *</label>
                <input
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Latitude (Optional)</label>
                <input
                  type="number"
                  step="any"
                  name="latitude"
                  value={formData.latitude}
                  onChange={handleChange}
                  placeholder="e.g., 19.0760"
                />
              </div>
              <div className="form-group">
                <label>Longitude (Optional)</label>
                <input
                  type="number"
                  step="any"
                  name="longitude"
                  value={formData.longitude}
                  onChange={handleChange}
                  placeholder="e.g., 72.8777"
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2>Price & Area</h2>
            <div className="form-row">
              <div className="form-group">
                <label>Price (₹) *</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  min="0"
                  placeholder="e.g., 5000000"
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Area Value *</label>
                  <input
                    type="number"
                    name="areaValue"
                    value={formData.areaValue}
                    onChange={handleChange}
                    required
                    min="0"
                    placeholder="e.g., 1000"
                  />
                </div>
                <div className="form-group">
                  <label>Area Unit *</label>
                  <select name="areaUnit" value={formData.areaUnit} onChange={handleChange} required>
                    <option value="sqft">Square Feet</option>
                    <option value="sqm">Square Meters</option>
                    <option value="acre">Acres</option>
                    <option value="hectare">Hectares</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2>Images</h2>
            {existingImages.length > 0 && (
              <div className="form-group">
                <label>Current Images</label>
                <div className="image-preview-grid">
                  {existingImages.map((img, index) => (
                    <div key={index} className="image-wrapper">
                      <img
                        src={`http://localhost:5000${img}`}
                        alt={`Existing ${index + 1}`}
                        className="image-preview"
                      />
                      <button
                        type="button"
                        className="remove-image"
                        onClick={() => removeExistingImage(index)}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="form-group">
              <label>Add New Images (Max {10 - existingImages.length - images.length} more)</label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageChange}
                disabled={existingImages.length + images.length >= 10}
              />
              {images.length > 0 && (
                <div className="image-preview-grid">
                  {images.map((img, index) => (
                    <div key={index} className="image-wrapper">
                      <img
                        src={URL.createObjectURL(img)}
                        alt={`Preview ${index + 1}`}
                        className="image-preview"
                      />
                      <button
                        type="button"
                        className="remove-image"
                        onClick={() => removeNewImage(index)}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="form-section">
            <h2>Features (Optional)</h2>
            <div className="form-group">
              <label>Features (comma-separated)</label>
              <input
                type="text"
                name="features"
                value={formData.features}
                onChange={handleChange}
                placeholder="e.g., Near highway, Good connectivity, Water supply"
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" onClick={() => navigate('/dashboard')} className="btn-cancel">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-submit">
              {loading ? 'Updating...' : 'Update Listing'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditListing;

