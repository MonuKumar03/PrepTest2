import React, { useState } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { useQuery } from 'react-query';
import { apiService } from '../services/api';
import BookingForm from '../components/bookings/BookingForm';
import BookingSummary from '../components/bookings/BookingSummary';
import PaymentForm from '../components/bookings/PaymentForm';
import { useBookings } from '../hooks/useBookings';

const Booking = () => {
  const { packageId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    packageId,
    checkIn: searchParams.get('date') || '',
    guests: parseInt(searchParams.get('guests')) || 1,
    travelerInfo: {},
    paymentInfo: {}
  });

  const { data: packageData } = useQuery(
    ['package', packageId],
    () => apiService.getPackageById(packageId)
  );

  const { createBooking, isLoading } = useBookings();

  const handleBookingSubmit = async (paymentInfo) => {
    try {
      const finalBookingData = {
        ...bookingData,
        packageName: packageData.data.name,
        location: packageData.data.location,
        packageImage: packageData.data.images?.[0],
        paymentInfo,
        totalAmount: packageData.data.price + 2500, // Base price + service fee
        status: 'confirmed',
        createdAt: new Date().toISOString()
      };
      
      await createBooking(finalBookingData);
      navigate('/booking-success', { 
        state: { 
          bookingId: 'TRV' + Date.now(),
          packageName: packageData.data.name,
          totalAmount: finalBookingData.totalAmount
        }
      });
    } catch (error) {
      console.error('Booking failed:', error);
    }
  };

  const calculateTotal = () => {
    return packageData.data.price + 2500; // Base price + service fee
  };

  const steps = [
    { number: 1, title: 'Traveler Info' },
    { number: 2, title: 'Payment' },
    { number: 3, title: 'Confirmation' }
  ];

  return (
    <div className="booking-page">
      <div className="container">
        {/* Progress Steps */}
        <div className="booking-steps">
          {steps.map(step => (
            <div 
              key={step.number}
              className={`step ${currentStep >= step.number ? 'active' : ''} ${currentStep === step.number ? 'current' : ''}`}
            >
              <div className="step-number">{step.number}</div>
              <div className="step-title">{step.title}</div>
            </div>
          ))}
        </div>

        <div className="booking-content">
          <div className="booking-form-section">
            {currentStep === 1 && (
              <BookingForm
                bookingData={bookingData}
                onUpdate={setBookingData}
                onNext={() => setCurrentStep(2)}
              />
            )}

            {currentStep === 2 && (
              <PaymentForm
                bookingData={bookingData}
                onBack={() => setCurrentStep(1)}
                onSuccess={handleBookingSubmit}
                isLoading={isLoading}
              />
            )}
          </div>

          <div className="booking-summary-section">
            <BookingSummary
              packageData={packageData?.data}
              bookingData={bookingData}
              calculateTotal={calculateTotal}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;