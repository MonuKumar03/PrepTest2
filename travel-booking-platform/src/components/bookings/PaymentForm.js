import React, { useState } from 'react';
import { CreditCard, Lock } from 'lucide-react';

const PaymentForm = ({ bookingData, onBack, onSuccess, isLoading }) => {
  const [paymentMethod, setPaymentMethod] = useState('creditCard');
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Simulate payment processing
    try {
      // In a real app, this would integrate with Stripe or other payment processor
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const paymentInfo = {
        method: paymentMethod,
        amount: bookingData.totalAmount,
        transactionId: 'txn_' + Math.random().toString(36).substr(2, 9),
        status: 'completed'
      };
      
      onSuccess(paymentInfo);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  return (
    <div className="payment-form">
      <h2>Payment Information</h2>
      
      <div className="payment-methods">
        <label className="payment-method">
          <input
            type="radio"
            name="paymentMethod"
            value="creditCard"
            checked={paymentMethod === 'creditCard'}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          <CreditCard />
          <span>Credit Card</span>
        </label>
        
        <label className="payment-method">
          <input
            type="radio"
            name="paymentMethod"
            value="paypal"
            checked={paymentMethod === 'paypal'}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          <span>PayPal</span>
        </label>
      </div>

      {paymentMethod === 'creditCard' && (
        <form onSubmit={handleSubmit} className="card-form">
          <div className="form-group">
            <label>Card Number</label>
            <input
              type="text"
              placeholder="1234 5678 9012 3456"
              value={cardDetails.number}
              onChange={(e) => setCardDetails({...cardDetails, number: e.target.value})}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Expiry Date</label>
              <input
                type="text"
                placeholder="MM/YY"
                value={cardDetails.expiry}
                onChange={(e) => setCardDetails({...cardDetails, expiry: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label>CVV</label>
              <input
                type="text"
                placeholder="123"
                value={cardDetails.cvv}
                onChange={(e) => setCardDetails({...cardDetails, cvv: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Cardholder Name</label>
            <input
              type="text"
              placeholder="John Doe"
              value={cardDetails.name}
              onChange={(e) => setCardDetails({...cardDetails, name: e.target.value})}
              required
            />
          </div>
        </form>
      )}

      {paymentMethod === 'paypal' && (
        <div className="paypal-info">
          <p>You will be redirected to PayPal to complete your payment.</p>
        </div>
      )}

      <div className="security-note">
        <Lock />
        <span>Your payment information is secure and encrypted</span>
      </div>

      <div className="payment-actions">
        <button type="button" className="btn btn-outline" onClick={onBack}>
          Back
        </button>
        <button 
          type="submit" 
          className="btn btn-primary"
          onClick={handleSubmit}
          disabled={isLoading}
        >
          {isLoading ? 'Processing...' : 'Complete Booking'}
        </button>
      </div>
    </div>
  );
};

export default PaymentForm;