import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Star, Clock, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';

const OTO1 = () => {
  const [timeLeft, setTimeLeft] = useState({
    minutes: 10,
    seconds: 0
  });
  const [isLoading, setIsLoading] = useState(false);

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // 10-minute timer for urgency
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.minutes === 0 && prev.seconds === 0) {
          return prev;
        }
        
        if (prev.seconds === 0) {
          return {
            minutes: prev.minutes - 1,
            seconds: 59
          };
        } else {
          return {
            ...prev,
            seconds: prev.seconds - 1
          };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleStripeCheckout = async () => {
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('dynamic_stripe_checkout_20241128_221000', {
        body: {
          orderType: 'oto1'
        }
      });

      if (error) {
        console.error('Error creating checkout session:', error);
        alert('Error creating checkout session. Please try again.');
        return;
      }

      if (data?.url) {
        window.location.href = data.url;
      } else {
        alert('Error: No checkout URL received');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white py-4 border-b">
        <div className="container mx-auto px-4 text-center">
          <div className="text-red-600 text-xl font-bold mb-2">
            ⚠️ WAIT! Your Order Is NOT Complete Yet!
          </div>
          <div className="text-gray-600">
            Please watch this short video to unlock a special one-time offer...
          </div>
        </div>
      </div>

      {/* Background */}
      <div className="bg-gradient-to-br from-white to-purple-50 relative overflow-hidden">
        <div className="container mx-auto px-4 py-8 relative z-10">
          {/* Video Section */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="aspect-video bg-black rounded-lg mb-4 flex items-center justify-center">
              <div className="text-white text-center">
                <div className="text-6xl mb-4">▶️</div>
                <div className="text-xl">Video Player</div>
                <div className="text-sm opacity-75 mt-2">
                  (Video will be embedded here - Creator's Supply Kit pitch)
                </div>
              </div>
            </div>
            <div className="text-center text-sm text-gray-600">
              Video Length: 2-3 minutes • Auto-play on page load
            </div>
          </div>

          {/* Offer Section */}
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold mb-4">
                YES! Add The Creator's Supply Kit To My Order
              </h1>
              <p className="text-xl text-gray-600">
                Get everything you need to create 10+ gifts & projects when your kit arrives
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {/* Product Image */}
              <div>
                <img 
                  src="/images/engraving_kit_1.jpeg" 
                  alt="Creator's Supply Kit"
                  className="w-full rounded-lg shadow-lg"
                />
                <div className="text-center mt-4 text-sm text-gray-600">
                  Clean flat-lay of all Creator's Supply Kit items
                </div>
              </div>

              {/* What's Included */}
              <div>
                <h3 className="text-2xl font-bold mb-6">What's Included:</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <div className="font-semibold">3 Blank Stainless Steel Water Bottles (Pastel Colors)</div>
                      <div className="text-sm text-gray-600">Value: $30</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <div className="font-semibold">2 Clear Phone Cases (Universal Fit)</div>
                      <div className="text-sm text-gray-600">Value: $20</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <div className="font-semibold">5 Blank Metal Keychains (Perfect for Gifts)</div>
                      <div className="text-sm text-gray-600">Value: $15</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <div className="font-semibold">2 Wooden Jewelry Boxes (4x6 Size)</div>
                      <div className="text-sm text-gray-600">Value: $16</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <div className="font-semibold">3 Glass Mason Jars (16oz, Room Decor)</div>
                      <div className="text-sm text-gray-600">Value: $12</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <div className="font-semibold">10 Blank Metal Bookmarks (Stainless Steel)</div>
                      <div className="text-sm text-gray-600">Value: $15</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <div className="font-semibold">5 Wooden Picture Frames (4x6)</div>
                      <div className="text-sm text-gray-600">Value: $20</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Value Stack */}
            <Card className="border-2 border-green-200 bg-green-50 mb-8">
              <CardContent className="p-6 text-center">
                <h3 className="text-2xl font-bold mb-4">VALUE STACK</h3>
                <div className="grid grid-cols-2 gap-4 text-lg mb-4">
                  <div className="text-right">
                    <div>Total Value:</div>
                    <div>Regular Price:</div>
                    <div className="font-bold text-green-600">Your Price Today:</div>
                    <div className="font-bold text-red-600">YOU SAVE:</div>
                  </div>
                  <div className="text-left">
                    <div className="line-through text-gray-500">$128</div>
                    <div className="line-through text-gray-500">$67</div>
                    <div className="text-3xl font-bold text-green-600">Just $37</div>
                    <div className="text-2xl font-bold text-red-600">$30 (45% OFF)</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Why This Offer Is Special */}
            <Card className="border-2 border-yellow-200 bg-yellow-50 mb-8">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4 text-center">
                  Why This Offer Is Special:
                </h3>
                <div className="text-center mb-4 font-semibold text-orange-600">
                  "This is a ONE-TIME offer only available right now while we're packing your order. You'll never see this price again."
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>No extra shipping—ships with your GirlEngrave kit</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Arrives at the same time—start creating immediately</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>45% OFF—only available during checkout</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Everything is engraving-ready (smooth surfaces, perfect materials)</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Timer Warning */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-full">
                <Clock className="w-4 h-4" />
                <span className="font-semibold">
                  ⏰ This offer expires in {timeLeft.minutes}:{timeLeft.seconds.toString().padStart(2, '0')}
                </span>
              </div>
            </div>

            {/* CTA Button */}
            <div className="text-center mb-8">
              <Button 
                onClick={handleStripeCheckout}
                disabled={isLoading}
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold text-2xl px-12 py-6 rounded-full transform hover:scale-105 transition-all duration-300 shadow-2xl disabled:opacity-50"
              >
                {isLoading ? 'Processing...' : 'YES! Add This To My Order For Just $37'}
              </Button>
              <div className="mt-4 text-sm text-gray-600">
                ⏰ This offer expires when you leave this page
              </div>
            </div>

            {/* No Thanks Link */}
            <div className="text-center">
              <Link 
                to="/downsell1" 
                className="text-sm text-gray-500 hover:text-gray-700 underline"
              >
                No thanks, I'll find my own materials (and pay more later)
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OTO1;