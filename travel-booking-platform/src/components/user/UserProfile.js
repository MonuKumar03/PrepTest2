import React from 'react';
import { useFormik } from 'formik';
import { useAuth } from '../../context/AuthContext';
import { User, Mail, Phone, MapPin } from 'lucide-react';

const UserProfile = () => {
  const { user } = useAuth();

  const formik = useFormik({
    initialValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      address: user?.address || '',
      preferences: user?.preferences || {
        newsletter: true,
        notifications: true
      }
    },
    onSubmit: (values) => {
      // Handle profile update
      console.log('Profile updated:', values);
    }
  });

  return (
    <div className="user-profile">
      <div className="profile-header">
        <div className="avatar">
          <User />
        </div>
        <div className="profile-info">
          <h2>{user?.name}</h2>
          <p>Member since {new Date(user?.createdAt).getFullYear()}</p>
        </div>
      </div>

      <form onSubmit={formik.handleSubmit} className="profile-form">
        <div className="form-section">
          <h3>Personal Information</h3>
          
          <div className="form-row">
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={formik.values.name}
                onChange={formik.handleChange}
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formik.values.email}
                onChange={formik.handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formik.values.phone}
                onChange={formik.handleChange}
              />
            </div>

            <div className="form-group">
              <label>Address</label>
              <input
                type="text"
                name="address"
                value={formik.values.address}
                onChange={formik.handleChange}
                placeholder="Enter your address"
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Preferences</h3>
          
          <div className="preference-options">
            <label className="preference-item">
              <input
                type="checkbox"
                name="preferences.newsletter"
                checked={formik.values.preferences.newsletter}
                onChange={formik.handleChange}
              />
              <span>Subscribe to newsletter</span>
            </label>

            <label className="preference-item">
              <input
                type="checkbox"
                name="preferences.notifications"
                checked={formik.values.preferences.notifications}
                onChange={formik.handleChange}
              />
              <span>Receive notifications</span>
            </label>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Update Profile
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserProfile;