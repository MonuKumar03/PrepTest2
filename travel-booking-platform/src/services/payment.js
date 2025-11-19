// Mock payment service - in a real app, this would integrate with Stripe, PayPal, etc.
export const paymentService = {
  processPayment: async (paymentData) => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Simulate payment processing
    const success = Math.random() > 0.1; // 90% success rate for demo
    
    if (success) {
      return {
        success: true,
        transactionId: 'txn_' + Math.random().toString(36).substr(2, 9),
        message: 'Payment processed successfully'
      };
    } else {
      throw new Error('Payment processing failed. Please try again.');
    }
  },

  // Mock function to create payment intent (for Stripe-like integration)
  createPaymentIntent: async (amount) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      clientSecret: 'pi_mock_' + Math.random().toString(36).substr(2, 16),
      amount: amount,
      currency: 'usd'
    };
  }
};

export default paymentService;