import { useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Heart, Star } from 'lucide-react';
<<<<<<< HEAD
import { trackPurchase } from '@/lib/fbq';

const Confirmation = () => {
  // Track Purchase event on page load
  useEffect(() => {
    trackPurchase({
      value: 49.0,
      currency: "USD",
      content_ids: ["ge-kit"],
      content_type: "product",
    });
  }, []);

=======

const Confirmation = () => {
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Icon */}
          <div className="mb-8">
            <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              🎉 Order Complete!
            </h1>
            <p className="text-xl text-gray-600">
              Thank you for your order! Your GirlEngrave kit is being prepared for shipment.
            </p>
          </div>

          {/* Order Details */}
          <Card className="border-2 border-green-200 bg-white mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">What Happens Next?</h2>
              <div className="space-y-4 text-left">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                  <div>
                    <div className="font-semibold">Order Confirmation Email</div>
                    <div className="text-sm text-gray-600">You'll receive a confirmation email within 5 minutes</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                  <div>
                    <div className="font-semibold">Processing & Packing</div>
                    <div className="text-sm text-gray-600">Your order will be packed within 1-2 business days</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                  <div>
                    <div className="font-semibold">Shipping Notification</div>
                    <div className="text-sm text-gray-600">You'll get tracking info once your order ships</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Heart className="w-5 h-5 text-pink-500 mt-1" />
                  <div>
                    <div className="font-semibold">Start Creating!</div>
                    <div className="text-sm text-gray-600">Your kit arrives in 7-10 days (3-5 with express shipping)</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Community Access */}
          <Card className="border-2 border-purple-200 bg-purple-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Star className="w-6 h-6 text-purple-500" />
                <h3 className="text-xl font-bold">Welcome to the GirlEngrave Community!</h3>
                <Star className="w-6 h-6 text-purple-500" />
              </div>
              <p className="text-gray-700 mb-4">
                While you wait for your kit to arrive, join thousands of other girl creators sharing designs, tips, and inspiration.
              </p>
              <div className="text-sm text-gray-600">
                Community access details will be included in your confirmation email.
              </div>
            </CardContent>
          </Card>

          {/* Footer Message */}
          <div className="mt-12 text-gray-600">
            <p className="text-lg font-semibold mb-2">
              Questions? We're here to help!
            </p>
            <p className="text-sm">
              Email us at support@girlengrave.com or check our FAQ section.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Confirmation;