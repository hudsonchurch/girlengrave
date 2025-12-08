import { useState, useEffect } from 'react';
import {
  PaymentElement,
  ExpressCheckoutElement,
  useStripe,
  useElements
} from '@stripe/react-stripe-js';
import { Button } from '@/components/ui/button';
import { Shield, CreditCard, Lock } from 'lucide-react';

interface CheckoutFormProps {
  amount: number;
  onSuccess?: () => void;
  customerInfo?: any;
}

export default function CheckoutForm({ amount = 4900, onSuccess, customerInfo }: CheckoutFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [showExpress, setShowExpress] = useState(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);
    setError(null);

    // Track AddPaymentInfo
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'AddPaymentInfo', {
        value: amount / 100,
        currency: 'USD'
      });
    }

    const { error: submitError } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/#/confirmation`,
      },
    });

    if (submitError) {
      setError(submitError.message || 'Payment failed. Please try again.');
      setProcessing(false);
    }
  };

  const expressCheckoutOptions = {
    buttonType: {
      paypal: 'paypal' as const,
      applePay: 'buy' as const,
      googlePay: 'buy' as const,
      link: 'buy' as const,
    },
    buttonHeight: 48,
    buttonTheme: {
      paypal: 'gold' as const,
      applePay: 'black' as const,
      googlePay: 'black' as const,
      link: 'dark' as const,
    },
    layout: {
      maxColumns: typeof window !== 'undefined' && window.innerWidth < 768 ? 1 : 3,
      maxRows: 4
    }
  };

  return (
    <div className="space-y-6">
      {/* Payment Section */}
      <div className="space-y-4">
        <h3 className="text-lg sm:text-xl font-bold">Payment Information</h3>
        
        {/* Express Checkout Buttons */}
        {showExpress && (
          <>
            <div className="bg-gray-50 p-4 sm:p-5 rounded-lg border">
              <div className="text-center mb-4">
                <span className="text-sm font-medium text-gray-700">
                  Express Checkout (no typing required):
                </span>
              </div>
              <ExpressCheckoutElement
                options={expressCheckoutOptions}
                onConfirm={(event) => {
                  // Track express checkout usage
                  if (typeof window !== 'undefined' && (window as any).fbq) {
                    (window as any).fbq('track', 'AddPaymentInfo', {
                      value: amount / 100,
                      currency: 'USD',
                      payment_method: 'express'
                    });
                  }
                }}
                onCancel={() => {
                  console.log('Express checkout cancelled');
                }}
                onError={(error) => {
                  console.log('Express checkout error:', error);
                  setShowExpress(false);
                }}
                onReady={(event) => {
                  // Hide if no express methods available
                  if (!event.availablePaymentMethods || event.availablePaymentMethods.length === 0) {
                    setShowExpress(false);
                  }
                }}
              />
            </div>
            
            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">or pay with card</span>
              </div>
            </div>
          </>
        )}
        
        {/* Card Payment Form (Default) */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="border rounded-lg p-4">
            <PaymentElement
              options={{
                layout: {
                  type: 'accordion',
                  defaultCollapsed: false
                },
                wallets: {
                  applePay: 'never',
                  googlePay: 'never'
                },
                defaultValues: {
                  billingDetails: {
                    name: customerInfo?.firstName && customerInfo?.lastName 
                      ? `${customerInfo.firstName} ${customerInfo.lastName}` 
                      : '',
                    email: customerInfo?.email || '',
                    address: {
                      line1: customerInfo?.shippingAddress?.address || '',
                      city: customerInfo?.shippingAddress?.city || '',
                      state: customerInfo?.shippingAddress?.state || '',
                      postal_code: customerInfo?.shippingAddress?.zip || '',
                      country: customerInfo?.shippingAddress?.country || 'US',
                    }
                  }
                }
              }}
            />
          </div>
          
          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-red-700 text-sm font-medium">Payment failed: {error}</p>
              <p className="text-red-600 text-xs mt-1">
                Try using PayPal above or a different card.
              </p>
            </div>
          )}
          
          {/* Trust Badges */}
          <div className="flex items-center justify-center gap-4 text-xs text-gray-600 py-2">
            <div className="flex items-center gap-1">
              <Shield className="w-3 h-3" />
              <span>256-bit SSL encryption</span>
            </div>
            <span>•</span>
            <span>Safe & secure checkout</span>
          </div>
          
          {/* Submit Button */}
          <Button
            type="submit"
            disabled={!stripe || processing}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-4 text-lg disabled:opacity-50 rounded-lg shadow-lg hover:shadow-xl transition-all"
            onMouseOver={(e) => !processing && (e.currentTarget.style.transform = 'scale(1.02)')}
            onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            {processing ? 'Processing...' : `Complete My Order - $${(amount / 100).toFixed(2)} →`}
          </Button>
          
          {/* Accepted Payment Methods */}
          <div className="text-center text-xs text-gray-500 pt-2">
            Accepted: Visa • Mastercard • Amex • Discover • PayPal • Apple Pay • Google Pay
          </div>
        </form>
      </div>
    </div>
  );
}