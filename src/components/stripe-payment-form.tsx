import { useState } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { Button } from '@/components/ui/button';

interface StripePaymentFormProps {
  amount: number;
  onSuccess: (paymentId: string) => void;
  onCancel: () => void;
  carDetails: {
    name: string;
    price: number;
  };
  customerDetails: {
    name: string;
    email: string;
    phone?: string;
    pickupLocation?: string;
    dropoffLocation?: string;
  };
}

const StripePaymentForm = ({ 
  amount, 
  onSuccess, 
  onCancel,
  carDetails,
  customerDetails
}: StripePaymentFormProps) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) {
      return;
    }

    setIsProcessing(true);
    setPaymentError(null);

    try {
      // Create payment method without email validation
      const { error, paymentMethod } = await stripe.createPaymentMethod({
        type: 'card',
        card: cardElement,
      });

      if (error) {
        setPaymentError(error.message || 'Payment failed');
        setIsProcessing(false);
        return;
      }

      // In a real implementation, you would send this to your server
      // to create a payment intent and confirm the payment
      
      // For now, we'll simulate a successful payment
      setTimeout(() => {
        setIsProcessing(false);
        if (paymentMethod) {
          onSuccess(paymentMethod.id);
        }
      }, 1000);

      // Send email notification with booking details
      try {
        await fetch('/api/send-booking-notification', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            customerName: customerDetails.name,
            customerEmail: customerDetails.email,
            customerPhone: customerDetails.phone,
            pickupLocation: customerDetails.pickupLocation,
            dropoffLocation: customerDetails.dropoffLocation,
            carName: carDetails.name,
            carPrice: carDetails.price,
            paymentId: paymentMethod?.id,
          }),
        });
      } catch (emailError) {
        console.error('Failed to send email notification:', emailError);
      }
    } catch (err) {
      console.error(err);
      setPaymentError('An unexpected error occurred');
      setIsProcessing(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Complete Your Payment</h2>
      
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Booking Summary</h3>
        <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-md">
          <p className="mb-2"><span className="font-medium">Vehicle:</span> {carDetails.name}</p>
          <p className="mb-2"><span className="font-medium">Customer:</span> {customerDetails.name}</p>
          {customerDetails.pickupLocation && (
            <p className="mb-2"><span className="font-medium">Pickup:</span> {customerDetails.pickupLocation}</p>
          )}
          {customerDetails.dropoffLocation && (
            <p className="mb-2"><span className="font-medium">Dropoff:</span> {customerDetails.dropoffLocation}</p>
          )}
          <p className="text-xl font-bold mt-4">Total: ${amount.toFixed(2)}</p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <label className="block text-sm font-medium text-white mb-2">
            Card Details
          </label>
          <div className="p-3 border rounded-md bg-white">
            <CardElement 
              options={{
                style: {
                  base: {
                    fontSize: '16px',
                    color: '#d6d6d6ff',
                    '::placeholder': {
                      color: '#ffffffff',
                    },
                  },
                  invalid: {
                    color: '#9e2146',
                  },
                },
              }}
            />
          </div>
        </div>
        
        {paymentError && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
            {paymentError}
          </div>
        )}
        
        <div className="flex justify-between">
          <Button 
            type="button" 
            variant="outline"
            onClick={onCancel}
            disabled={isProcessing}
          >
            Cancel
          </Button>
          <Button 
            type="submit" 
            disabled={!stripe || isProcessing}
          >
            {isProcessing ? 'Processing...' : `Pay $${amount.toFixed(2)}`}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default StripePaymentForm;