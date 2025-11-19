import React from 'react';
import { Calendar, Users, MapPin } from 'lucide-react';
import { formatDate } from '../../utils/helpers';

const BookingSummary = ({ packageData, bookingData, calculateTotal }) => {
  if (!packageData) return null;

  const nights = bookingData.checkIn && bookingData.checkOut 
    ? Math.ceil((new Date(bookingData.checkOut) - new Date(bookingData.checkIn)) / (1000 * 60 * 60 * 24))
    : 1;

  const total = calculateTotal ? calculateTotal() : packageData.price + 2500;

  return (
    <div className="booking-summary">
      <h3>Booking Summary</h3>
      
      <div className="summary-content">
        <div className="package-info">
          <img src={packageData.images?.[0] || '/default-package.jpg'} alt={packageData.name} />
          <div className="package-details">
            <h4>{packageData.name}</h4>
            <p className="location">
              <MapPin />
              {packageData.location || 'Various Locations'}
            </p>
          </div>
        </div>

        <div className="booking-details">
          <div className="detail-item">
            <Calendar />
            <div>
              <strong>Dates</strong>
              <p>
                {bookingData.checkIn ? formatDate(bookingData.checkIn) : 'Select dates'} - 
                {bookingData.checkOut ? formatDate(bookingData.checkOut) : 'Select dates'}
              </p>
              <span>{nights} nights</span>
            </div>
          </div>

          <div className="detail-item">
            <Users />
            <div>
              <strong>Guests</strong>
              <p>{bookingData.guests} {bookingData.guests === 1 ? 'Guest' : 'Guests'}</p>
            </div>
          </div>
        </div>

        <div className="price-breakdown">
          <h4>Price Breakdown</h4>
          <div className="price-item">
            <span>Package price</span>
            <span>${packageData.price.toLocaleString()}</span>
          </div>
          <div className="price-item">
            <span>Service fee</span>
            <span>$2,500</span>
          </div>
          <div className="price-total">
            <span>Total</span>
            <span>${total.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingSummary;