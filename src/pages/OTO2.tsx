import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';

const OTO2 = () => {
  const [isLoading, setIsLoading] = useState(false);

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleStripeCheckout = async () => {
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('dynamic_stripe_checkout_20241128_221000', {
        body: {
          orderType: 'oto2'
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
          <h1 className="text-2xl font-bold text-gray-900">
            One More Thing Before Your Order Ships...
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Video Section */}
          <div className="mb-12">
            <div className="aspect-video bg-black rounded-lg mb-4 flex items-center justify-center">
              <div className="text-white text-center">
                <div className="text-6xl mb-4">▶️</div>
                <div className="text-xl">ColorFill Kit Video</div>
                <div className="text-sm opacity-75 mt-2">
                  (90-second video showing before/after ColorFill results)
                </div>
              </div>
            </div>
            <div className="text-center text-sm text-gray-600">
              Video Length: 90 seconds • Shows transformation from plain to colorful
            </div>
          </div>

          {/* Offer Section */}
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold mb-4">
              Make Your Engravings POP With Color
            </h2>
            <p className="text-xl text-gray-600">
              Add the ColorFill Kit and turn every engraving into Instagram-worthy art
            </p>
          </div>

          {/* Side-by-Side Comparison */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="border-2">
              <CardContent className="p-6 text-center">
                <img 
                  src="/images/engraved_items_3.jpeg" 
                  alt="Plain engraving"
                  className="w-full rounded-lg mb-4 grayscale"
                />
                <h3 className="text-lg font-semibold mb-2">Without ColorFill</h3>
                <p className="text-gray-600">Good but subtle - only visible in certain light</p>
              </CardContent>
            </Card>
            
            <Card className="border-2 border-gold-200 bg-gradient-to-br from-yellow-50 to-pink-50">
              <CardContent className="p-6 text-center">
                <img 
                  src="/images/engraved_items_4.jpeg" 
                  alt="ColorFilled engraving"
                  className="w-full rounded-lg mb-4"
                />
                <h3 className="text-lg font-semibold mb-2 flex items-center justify-center gap-2">
                  With ColorFill ✨
                </h3>
                <p className="text-gray-600">Instagram-worthy - POPS with metallic colors!</p>
              </CardContent>
            </Card>
          </div>

          {/* What's Included */}
          <Card className="border-2 border-purple-200 bg-purple-50 mb-8">
            <CardContent className="p-6">
              <h3 className="text-2xl font-bold text-center mb-6">What's Included:</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <div className="font-semibold">12 Paint Pens (Gold, Silver, Rose Gold, Pastels + More)</div>
                      <div className="text-sm text-gray-600">Value: $24</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <div className="font-semibold">Precision Applicator Brush</div>
                      <div className="text-sm text-gray-600">Value: $5</div>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <div className="font-semibold">Sealing Spray (Makes Colors Permanent)</div>
                      <div className="text-sm text-gray-600">Value: $8</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <div className="font-semibold">"How to ColorFill" Tutorial Video</div>
                      <div className="text-sm text-gray-600">Value: $7</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Value Stack */}
          <Card className="border-2 border-green-200 bg-green-50 mb-8">
            <CardContent className="p-6 text-center">
              <div className="grid grid-cols-2 gap-4 text-lg max-w-md mx-auto">
                <div className="text-right space-y-2">
                  <div>Total Value:</div>
                  <div>Regular Price:</div>
                  <div className="text-2xl font-bold text-green-600">Your Price:</div>
                </div>
                <div className="text-left space-y-2">
                  <div className="line-through text-gray-500">$44</div>
                  <div className="line-through text-gray-500">$29</div>
                  <div className="text-3xl font-bold text-green-600">Just $19</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Why You Need This */}
          <Card className="border-2 border-yellow-200 bg-yellow-50 mb-8">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-center mb-4">
                Why You Need This:
              </h3>
              <div className="text-center mb-4 text-lg font-semibold text-orange-600">
                "ColorFilling is the difference between 'that's cool' and 'OMG WHERE DID YOU GET THAT?!'"
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Makes designs 10x more visible</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Instagram-worthy results every time</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Mix and match colors for custom looks</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Takes 30 seconds per project</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Colors are permanent (won't wash off)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span>Professional-level results</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CTA Button */}
          <div className="text-center mb-8">
            <Button 
              onClick={handleStripeCheckout}
              disabled={isLoading}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold text-xl px-10 py-5 rounded-full transform hover:scale-105 transition-all duration-300 shadow-xl disabled:opacity-50"
            >
              {isLoading ? 'Processing...' : 'YES! Add ColorFill Kit For Just $19'}
            </Button>
          </div>

          {/* No Thanks Link */}
          <div className="text-center">
            <Link 
              to="/downsell2" 
              className="text-sm text-gray-500 hover:text-gray-700 underline"
            >
              No thanks, I'll stick with plain engravings
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OTO2;