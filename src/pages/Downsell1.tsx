import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';

const Downsell1 = () => {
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
          orderType: 'downsell1'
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
      <div className="bg-yellow-100 py-6 border-b">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Wait! Before You Go...
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Main Headline */}
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold mb-4">
              Okay, I Get It—$37 Is Too Much Right Now
            </h2>
            <p className="text-xl text-gray-600 mb-6">
              But you're STILL going to need something to engrave on... so let me make this easier.
            </p>
          </div>

          {/* Body Copy */}
          <div className="prose prose-lg mx-auto mb-8 text-gray-700">
            <p>
              Look, I'm not going to push you. But here's the reality:
            </p>
            <p>
              When your GirlEngrave kit arrives, you'll have maybe 2-3 items in your room that are actually good for engraving. Your water bottle. Maybe your phone case. That's it.
            </p>
            <p>
              Then what? You're going to want to practice. Make gifts. Try new designs. But you'll have nothing to work with.
            </p>
            <p>
              So instead of the full Creator's Supply Kit, let me offer you the <strong>Mini Starter Pack</strong> with just the essentials:
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Product Image */}
            <div>
              <img 
                src="/images/engraved_items_2.jpeg" 
                alt="Mini Starter Pack"
                className="w-full rounded-lg shadow-lg"
              />
            </div>

            {/* What You Get */}
            <div>
              <h3 className="text-2xl font-bold mb-6">What You Get:</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                  <div>
                    <div className="font-semibold">1 Blank Stainless Steel Water Bottle</div>
                    <div className="text-sm text-gray-600">(Practice or gift - your choice)</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                  <div>
                    <div className="font-semibold">1 Clear Phone Case</div>
                    <div className="text-sm text-gray-600">(Fits most models)</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                  <div>
                    <div className="font-semibold">3 Blank Metal Keychains</div>
                    <div className="text-sm text-gray-600">(Perfect for trying different designs)</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                  <div>
                    <div className="font-semibold">2 Wooden Picture Frames (4x6)</div>
                    <div className="text-sm text-gray-600">(Turn photos into personalized gifts)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Value Breakdown */}
          <Card className="border-2 border-blue-200 bg-blue-50 mb-8">
            <CardContent className="p-6">
              <h3 className="text-2xl font-bold text-center mb-6">VALUE BREAKDOWN</h3>
              <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                <div className="text-right space-y-2">
                  <div>1 Water Bottle:</div>
                  <div>1 Phone Case:</div>
                  <div>3 Keychains:</div>
                  <div>2 Frames:</div>
                  <div className="border-t pt-2 font-bold">Total Value:</div>
                  <div className="text-gray-500">Regular Price:</div>
                  <div className="text-2xl font-bold text-green-600">Your Price:</div>
                </div>
                <div className="text-left space-y-2">
                  <div>$10</div>
                  <div>$10</div>
                  <div>$9</div>
                  <div>$12</div>
                  <div className="border-t pt-2 font-bold">$41</div>
                  <div className="text-gray-500 line-through">$27</div>
                  <div className="text-2xl font-bold text-green-600">Just $17</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* The Deal */}
          <div className="text-center mb-8">
            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">THE DEAL:</h3>
              <p className="text-gray-700 mb-4">
                This is enough to create <strong>6 different projects or gifts</strong> without having to leave your house or hunt around stores.
              </p>
              <p className="text-gray-700 mb-4">
                It ships in the <strong>SAME box</strong> as your GirlEngrave kit. No extra shipping. No waiting.
              </p>
              <p className="text-gray-700">
                And you save <strong>$10 off the regular price</strong>—but ONLY if you add it right now.
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center mb-8">
            <Button 
              onClick={handleStripeCheckout}
              disabled={isLoading}
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold text-xl px-10 py-5 rounded-full transform hover:scale-105 transition-all duration-300 shadow-xl disabled:opacity-50"
            >
              {isLoading ? 'Processing...' : 'YES! Add The Mini Pack For Just $17'}
            </Button>
          </div>

          {/* Guarantee Note */}
          <Card className="border-2 border-green-200 bg-green-50 mb-8">
            <CardContent className="p-4">
              <div className="flex items-center justify-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Ships with your order—no extra cost</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Arrives at the same time</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Start creating the day your kit arrives</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* No Thanks Link */}
          <div className="text-center">
            <Link 
              to="/oto2" 
              className="text-sm text-gray-500 hover:text-gray-700 underline"
            >
              No thanks, I'll just engrave what I already have
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Downsell1;