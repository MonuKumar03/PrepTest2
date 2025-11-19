import React from 'react';
import { useFormik } from 'formik';
import { bookingValidation } from '../../utils/validation';

const BookingForm = ({ bookingData, onUpdate, onNext }) => {
  const formik = useFormik({
    initialValues: {
      fullName: bookingData.travelerInfo?.fullName || '',
      email: bookingData.travelerInfo?.email || '',
      phone: bookingData.travelerInfo?.phone || '',
      checkIn: bookingData.checkIn || '',
      checkOut: bookingData.checkOut || '',
      guests: bookingData.guests || 1,
      specialRequests: bookingData.specialRequests || ''
    },
    validationSchema: bookingValidation,
    onSubmit: (values) => {
      onUpdate({
        ...bookingData,
        travelerInfo: values,
        checkIn: values.checkIn,
        checkOut: values.checkOut,
        guests: values.guests,
        specialRequests: values.specialRequests
      });
      onNext();
    }
  });

  return (
    <div className="booking-form">
      <h2>Traveler Information</h2>
      <form onSubmit={formik.handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="fullName">Full Name *</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formik.values.fullName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={formik.touched.fullName && formik.errors.fullName ? 'error' : ''}
            />
            {formik.touched.fullName && formik.errors.fullName && (
              <div className="error-message">{formik.errors.fullName}</div>
            )}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={formik.touched.email && formik.errors.email ? 'error' : ''}
            />
            {formik.touched.email && formik.errors.email && (
              <div className="error-message">{formik.errors.email}</div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formik.values.phone}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={formik.touched.phone && formik.errors.phone ? 'error' : ''}
            />
            {formik.touched.phone && formik.errors.phone && (
              <div className="error-message">{formik.errors.phone}</div>
            )}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="checkIn">Check-in Date *</label>
            <input
              type="date"
              id="checkIn"
              name="checkIn"
              value={formik.values.checkIn}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={formik.touched.checkIn && formik.errors.checkIn ? 'error' : ''}
            />
            {formik.touched.checkIn && formik.errors.checkIn && (
              <div className="error-message">{formik.errors.checkIn}</div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="checkOut">Check-out Date *</label>
            <input
              type="date"
              id="checkOut"
              name="checkOut"
              value={formik.values.checkOut}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={formik.touched.checkOut && formik.errors.checkOut ? 'error' : ''}
            />
            {formik.touched.checkOut && formik.errors.checkOut && (
              <div className="error-message">{formik.errors.checkOut}</div>
            )}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="guests">Number of Guests *</label>
          <select
            id="guests"
            name="guests"
            value={formik.values.guests}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          >
            {[1,2,3,4,5,6].map(num => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'Guest' : 'Guests'}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="specialRequests">Special Requests</label>
          <textarea
            id="specialRequests"
            name="specialRequests"
            rows="4"
            value={formik.values.specialRequests}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder="Any special requirements or requests..."
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Continue to Payment
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;