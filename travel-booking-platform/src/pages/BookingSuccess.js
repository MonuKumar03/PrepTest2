import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle, Download } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const BookingSuccess = () => {
  const location = useLocation();
  const { user } = useAuth();
  const bookingId = location.state?.bookingId || 'TRV' + Date.now();

  return (
    <div className="booking-success">
      <div className="container">
        <div className="success-content">
          <div className="success-icon">
            <CheckCircle />
          </div>
          
          <h1>Booking Confirmed!</h1>
          <p className="success-message">
            Thank you for your booking! Your adventure is now confirmed.
          </p>

          <div className="booking-details-card">
            <h2>Booking Details</h2>
            <div className="booking-info">
              <div className="info-item">
                <strong>Booking Reference:</strong>
                <p>{bookingId}</p>
              </div>
            </div>
          </div>

          <div className="action-buttons">
            <button className="btn btn-outline">
              <Download />
              Download Itinerary
            </button>
            <Link to="/dashboard" className="btn btn-primary">
              View My Bookings
            </Link>
            <Link to="/packages" className="btn btn-outline">
              Browse More Packages
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccess;