import React from 'react';
import { useBookings } from '../../hooks/useBookings';
import { useAuth } from '../../context/AuthContext';
import { Calendar, MapPin, Users, DollarSign } from 'lucide-react';
import { formatDate } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner';

const BookingHistory = () => {
  const { user } = useAuth();
  const { getUserBookings } = useBookings();
  const { data: bookings, isLoading } = getUserBookings(user?.id);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!bookings?.data || bookings.data.length === 0) {
    return (
      <div className="booking-history-empty">
        <h3>No bookings yet</h3>
        <p>Start planning your next adventure!</p>
      </div>
    );
  }

  return (
    <div className="booking-history">
      <h2>Booking History</h2>
      
      <div className="bookings-list">
        {bookings.data.map((booking) => (
          <div key={booking.id} className="booking-card">
            <div className="booking-header">
              <h3>{booking.packageName}</h3>
              <span className={`status-badge ${booking.status}`}>
                {booking.status}
              </span>
            </div>
            
            <div className="booking-details">
              <div className="detail">
                <Calendar />
                <span>
                  {formatDate(booking.checkIn)} - {formatDate(booking.checkOut)}
                </span>
              </div>
              
              <div className="detail">
                <MapPin />
                <span>{booking.location}</span>
              </div>
              
              <div className="detail">
                <Users />
                <span>{booking.guests} {booking.guests === 1 ? 'Guest' : 'Guests'}</span>
              </div>
              
              <div className="detail">
                <DollarSign />
                <span>${booking.totalAmount}</span>
              </div>
            </div>
            
            <div className="booking-actions">
              <button className="btn btn-outline">
                View Details
              </button>
              {booking.status === 'confirmed' && (
                <button className="btn btn-outline">
                  Cancel Booking
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookingHistory;