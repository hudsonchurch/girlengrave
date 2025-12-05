import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';

const Downsell2 = () => {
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
          orderType: 'downsell2'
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
      <div className="bg-gray-100 py-6">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Wait—Let Me Make This Even Easier...
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          {/* Main Headline */}
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold mb-6">
              Just Want The Basics? Grab The Essentials Kit
            </h2>
          </div>

          {/* Body Copy */}
          <div className="prose prose-lg mx-auto mb-8 text-gray-700">
            <p className="text-lg">
              Okay, I hear you. You don't need 12 colors. But can I ask you one thing?
            </p>
            <p className="text-lg">
              Do you want your engravings to be <strong>VISIBLE</strong>? Or do you want them to be subtle etchings that only show up in certain light?
            </p>
            <p className="text-lg">
              Because ColorFilling is literally the difference. And you don't need 12 colors to do it.
            </p>
          </div>

          {/* Mini Offer */}
          <Card className="border-2 border-blue-200 bg-blue-50 mb-8">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-center mb-6">
                ColorFill Essentials
              </h3>
              <p className="text-center text-gray-700 mb-6">
                Includes just the 6 most popular metallic colors:
              </p>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="font-semibold">Gold (most popular)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="font-semibold">Silver</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="font-semibold">Rose Gold</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="font-semibold">Black</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="font-semibold">White</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="font-semibold">Pink</span>
                  </div>
                </div>
              </div>
              
              <div className="text-center">
                <p className="text-gray-700 mb-4">
                  Plus a precision brush and quick tutorial.
                </p>
                <p className="font-semibold text-gray-900">
                  That's it. Just the essentials.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Pricing */}
          <Card className="border-2 border-green-200 bg-green-50 mb-8">
            <CardContent className="p-6">
              <div className="grid grid-cols-2 gap-4 text-lg max-w-sm mx-auto">
                <div className="text-right space-y-2">
                  <div>Total Value:</div>
                  <div>Regular Price:</div>
                  <div className="text-2xl font-bold text-green-600">Your Price:</div>
                </div>
                <div className="text-left space-y-2">
                  <div className="line-through text-gray-500">$30</div>
                  <div className="line-through text-gray-500">$19</div>
                  <div className="text-3xl font-bold text-green-600">Just $12</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* The Pitch */}
          <div className="text-center mb-8">
            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">THE PITCH:</h3>
              <p className="text-lg text-gray-700">
                For <strong>$12</strong> (less than a movie ticket), you can make every single engraving look <strong>10x better</strong>.
              </p>
              <p className="text-lg text-gray-700 mt-4">
                That's it. That's the offer.
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center mb-8">
            <Button 
              onClick={handleStripeCheckout}
              disabled={isLoading}
              className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold text-lg px-8 py-4 rounded-full transform hover:scale-105 transition-all duration-300 shadow-lg disabled:opacity-50"
            >
              {isLoading ? 'Processing...' : 'Add Essentials Kit For $12'}
            </Button>
          </div>

          {/* No Thanks Link */}
          <div className="text-center">
            <Link 
              to="/confirmation" 
              className="text-sm text-gray-500 hover:text-gray-700 underline"
            >
              No thanks, take me to my order confirmation
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Downsell2;