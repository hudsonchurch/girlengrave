import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Shield, Truck, Clock, AlertTriangle, Sparkles, Star } from 'lucide-react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { supabase } from '@/integrations/supabase/client';
import CheckoutForm from '@/components/CheckoutForm';

const Checkout = () => {
  const [selectedQuantity, setSelectedQuantity] = useState(2);
  const [selectedColor, setSelectedColor] = useState('pink');
  const [premiumStencils, setPremiumStencils] = useState(false);
  const [expressShipping, setExpressShipping] = useState(true); // Default checked
  const [shippingProtection, setShippingProtection] = useState(false);
  const [cartTimeLeft, setCartTimeLeft] = useState({
    minutes: 10,
    seconds: 0
  });
  const [clientSecret, setClientSecret] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    apt: '',
    city: '',
    state: '',
    zip: '',
    country: 'US'
  });

  // Initialize Stripe
  const stripePublicKey = import.meta.env.VITE_STRIPE_PUBLIC_KEY || 'pk_live_51SYZZl9o2qT14nScDd0Vu7zQcJG2SCeWYhOkOFfXGs8OxBioSP4v0QoBRDF4JzXprx1nZlyy7rDAOXnbLQiz9kNd00U5TRDGDc';
  const stripePromise = loadStripe(stripePublicKey);

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Cart countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCartTimeLeft(prev => {
        if (prev.minutes === 0 && prev.seconds === 0) {
          return prev;
        }
        if (prev.seconds === 0) {
          return { minutes: prev.minutes - 1, seconds: 59 };
        }
        return { ...prev, seconds: prev.seconds - 1 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Create payment intent when form is complete
  useEffect(() => {
    if (formData.email && formData.firstName && formData.lastName && formData.address && formData.city && formData.state && formData.zip) {
      createPaymentIntent();
    }
  }, [formData, selectedQuantity, premiumStencils, expressShipping, shippingProtection]);

  const quantityOptions = [
    { qty: 1, price: 49, total: 49, savings: 0 },
    { qty: 2, price: 44, total: 88, savings: 10 },
    { qty: 3, price: 39, total: 117, savings: 30 }
  ];

  const calculateSubtotal = () => {
    const option = quantityOptions.find(opt => opt.qty === selectedQuantity);
    return option ? option.total : 0;
  };

  const calculateDiscount = () => {
    const option = quantityOptions.find(opt => opt.qty === selectedQuantity);
    return option ? option.savings : 0;
  };

  const calculateAddOns = () => {
    let addOnTotal = 0;
    if (premiumStencils) addOnTotal += 15;
    if (expressShipping) addOnTotal += 9.95;
    if (shippingProtection) addOnTotal += 5;
    return addOnTotal;
  };

  const calculateTotal = () => {
    return calculateSubtotal() - calculateDiscount() + calculateAddOns();
  };

  const handleFormChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const createPaymentIntent = async () => {
    if (isLoading || clientSecret) return;
    
    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('create_payment_intent_20241207_190000', {
        body: {
          amount: Math.round(calculateTotal() * 100), // Convert to cents
          quantity: selectedQuantity,
          selectedColor,
          addOns: {
            premiumStencils,
            expressShipping,
            shippingProtection
          },
          customerInfo: {
            email: formData.email,
            firstName: formData.firstName,
            lastName: formData.lastName,
            phone: formData.phone,
            shippingAddress: {
              address: formData.address,
              apt: formData.apt,
              city: formData.city,
              state: formData.state,
              zip: formData.zip,
              country: formData.country
            }
          }
        }
      });

      if (error) {
        console.error('Error creating payment intent:', error);
        return;
      }

      if (data?.client_secret) {
        setClientSecret(data.client_secret);
      }
    } catch (error) {
      console.error('Payment intent error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const stripeElementsOptions = {
    clientSecret,
    appearance: {
      theme: 'stripe' as const,
      variables: {
        colorPrimary: '#9333ea',
        colorBackground: '#ffffff',
        colorText: '#1f2937',
        colorDanger: '#ef4444',
        fontFamily: 'Poppins, system-ui, sans-serif',
        spacingUnit: '4px',
        borderRadius: '8px',
      },
    },
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 py-4 bg-white">
        <div className="container mx-auto px-2 sm:px-4 flex justify-between items-center max-w-7xl">
          <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
            GirlEngrave
          </h1>
          <div className="text-xs sm:text-sm text-gray-600">
            Step 2 of 3: Checkout
          </div>
        </div>
      </header>

      {/* Cart Timer */}
      <div className="bg-yellow-50 border-b border-yellow-200 py-3">
        <div className="container mx-auto px-2 sm:px-4 max-w-7xl">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-xs sm:text-sm">
            <div className="flex items-center gap-2 text-orange-600">
              <Clock className="w-4 h-4" />
              <span className="font-semibold">⚡ We're holding your cart for:</span>
              <span className="bg-orange-100 px-2 py-1 rounded font-mono font-bold">
                {cartTimeLeft.minutes}:{cartTimeLeft.seconds.toString().padStart(2, '0')}
              </span>
            </div>
            <div className="flex items-center gap-2 text-red-600">
              <AlertTriangle className="w-4 h-4" />
              <span className="font-semibold">⚠️ Risk of selling out - Complete order now!</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8">
          
          {/* Main Checkout Section */}
          <div className="lg:col-span-2 space-y-4 lg:space-y-6">
            
            {/* Shipping Information */}
            <Card className="border-2">
              <CardContent className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Where Should We Ship Your Kit?</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email Address*</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="your@email.com" 
                      value={formData.email} 
                      onChange={e => handleFormChange('email', e.target.value)} 
                      required 
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input 
                      id="phone" 
                      type="tel" 
                      placeholder="(555) 123-4567" 
                      value={formData.phone} 
                      onChange={e => handleFormChange('phone', e.target.value)} 
                    />
                  </div>
                  <div>
                    <Label htmlFor="firstName">First Name*</Label>
                    <Input 
                      id="firstName" 
                      type="text" 
                      placeholder="First name" 
                      value={formData.firstName} 
                      onChange={e => handleFormChange('firstName', e.target.value)} 
                      required 
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name*</Label>
                    <Input 
                      id="lastName" 
                      type="text" 
                      placeholder="Last name" 
                      value={formData.lastName} 
                      onChange={e => handleFormChange('lastName', e.target.value)} 
                      required 
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="address">Address*</Label>
                    <Input 
                      id="address" 
                      type="text" 
                      placeholder="123 Main Street" 
                      value={formData.address} 
                      onChange={e => handleFormChange('address', e.target.value)} 
                      required 
                    />
                  </div>
                  <div>
                    <Label htmlFor="apt">Apt/Suite (Optional)</Label>
                    <Input 
                      id="apt" 
                      type="text" 
                      placeholder="Apt 4B" 
                      value={formData.apt} 
                      onChange={e => handleFormChange('apt', e.target.value)} 
                    />
                  </div>
                  <div>
                    <Label htmlFor="city">City*</Label>
                    <Input 
                      id="city" 
                      type="text" 
                      placeholder="Your city" 
                      value={formData.city} 
                      onChange={e => handleFormChange('city', e.target.value)} 
                      required 
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">State*</Label>
                    <Select value={formData.state} onValueChange={(value) => handleFormChange('state', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select state" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="AL">Alabama</SelectItem>
                        <SelectItem value="AK">Alaska</SelectItem>
                        <SelectItem value="AZ">Arizona</SelectItem>
                        <SelectItem value="AR">Arkansas</SelectItem>
                        <SelectItem value="CA">California</SelectItem>
                        <SelectItem value="CO">Colorado</SelectItem>
                        <SelectItem value="CT">Connecticut</SelectItem>
                        <SelectItem value="DE">Delaware</SelectItem>
                        <SelectItem value="FL">Florida</SelectItem>
                        <SelectItem value="GA">Georgia</SelectItem>
                        <SelectItem value="HI">Hawaii</SelectItem>
                        <SelectItem value="ID">Idaho</SelectItem>
                        <SelectItem value="IL">Illinois</SelectItem>
                        <SelectItem value="IN">Indiana</SelectItem>
                        <SelectItem value="IA">Iowa</SelectItem>
                        <SelectItem value="KS">Kansas</SelectItem>
                        <SelectItem value="KY">Kentucky</SelectItem>
                        <SelectItem value="LA">Louisiana</SelectItem>
                        <SelectItem value="ME">Maine</SelectItem>
                        <SelectItem value="MD">Maryland</SelectItem>
                        <SelectItem value="MA">Massachusetts</SelectItem>
                        <SelectItem value="MI">Michigan</SelectItem>
                        <SelectItem value="MN">Minnesota</SelectItem>
                        <SelectItem value="MS">Mississippi</SelectItem>
                        <SelectItem value="MO">Missouri</SelectItem>
                        <SelectItem value="MT">Montana</SelectItem>
                        <SelectItem value="NE">Nebraska</SelectItem>
                        <SelectItem value="NV">Nevada</SelectItem>
                        <SelectItem value="NH">New Hampshire</SelectItem>
                        <SelectItem value="NJ">New Jersey</SelectItem>
                        <SelectItem value="NM">New Mexico</SelectItem>
                        <SelectItem value="NY">New York</SelectItem>
                        <SelectItem value="NC">North Carolina</SelectItem>
                        <SelectItem value="ND">North Dakota</SelectItem>
                        <SelectItem value="OH">Ohio</SelectItem>
                        <SelectItem value="OK">Oklahoma</SelectItem>
                        <SelectItem value="OR">Oregon</SelectItem>
                        <SelectItem value="PA">Pennsylvania</SelectItem>
                        <SelectItem value="RI">Rhode Island</SelectItem>
                        <SelectItem value="SC">South Carolina</SelectItem>
                        <SelectItem value="SD">South Dakota</SelectItem>
                        <SelectItem value="TN">Tennessee</SelectItem>
                        <SelectItem value="TX">Texas</SelectItem>
                        <SelectItem value="UT">Utah</SelectItem>
                        <SelectItem value="VT">Vermont</SelectItem>
                        <SelectItem value="VA">Virginia</SelectItem>
                        <SelectItem value="WA">Washington</SelectItem>
                        <SelectItem value="WV">West Virginia</SelectItem>
                        <SelectItem value="WI">Wisconsin</SelectItem>
                        <SelectItem value="WY">Wyoming</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="zip">ZIP Code*</Label>
                    <Input 
                      id="zip" 
                      type="text" 
                      placeholder="12345" 
                      value={formData.zip} 
                      onChange={e => handleFormChange('zip', e.target.value)} 
                      required 
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Order Bumps */}
            <Card className="border-2">
              <CardContent className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold mb-4">Upgrade Your Order</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 border-2 rounded-lg hover:bg-purple-50 transition-colors">
                    <Checkbox 
                      id="premium-stencils"
                      checked={premiumStencils}
                      onCheckedChange={setPremiumStencils}
                      className="w-5 h-5 mt-1"
                    />
                    <div className="flex-1">
                      <Label htmlFor="premium-stencils" className="text-base font-bold cursor-pointer text-purple-700">
                        Premium Stencil Collection (+$15)
                      </Label>
                      <p className="text-sm text-gray-600 mt-1">50+ exclusive designs: zodiac signs, trendy quotes, seasonal themes</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 border-2 rounded-lg bg-green-50 border-green-200 hover:bg-green-100 transition-colors">
                    <Checkbox 
                      id="express-shipping"
                      checked={expressShipping}
                      onCheckedChange={setExpressShipping}
                      className="w-5 h-5 mt-1"
                    />
                    <div className="flex-1">
                      <Label htmlFor="express-shipping" className="text-base font-bold cursor-pointer text-green-700">
                        Express Shipping (+$9.95) 🚀 RECOMMENDED
                      </Label>
                      <p className="text-sm text-gray-600 mt-1">Get it in 3-5 days instead of 7-10 days</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 border-2 rounded-lg hover:bg-blue-50 transition-colors">
                    <Checkbox 
                      id="shipping-protection"
                      checked={shippingProtection}
                      onCheckedChange={setShippingProtection}
                      className="w-5 h-5 mt-1"
                    />
                    <div className="flex-1">
                      <Label htmlFor="shipping-protection" className="text-base font-bold cursor-pointer text-blue-700">
                        Shipping Protection (+$5)
                      </Label>
                      <p className="text-sm text-gray-600 mt-1">Full coverage against loss, theft, or damage during shipping</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Section with Stripe Elements */}
            <Card className="border-2">
              <CardContent className="p-4 sm:p-6">
                {clientSecret ? (
                  <Elements stripe={stripePromise} options={stripeElementsOptions}>
                    <CheckoutForm 
                      amount={Math.round(calculateTotal() * 100)}
                      customerInfo={{
                        email: formData.email,
                        firstName: formData.firstName,
                        lastName: formData.lastName,
                        shippingAddress: {
                          address: formData.address,
                          city: formData.city,
                          state: formData.state,
                          zip: formData.zip,
                          country: formData.country
                        }
                      }}
                    />
                  </Elements>
                ) : (
                  <div className="space-y-4">
                    <h3 className="text-lg sm:text-xl font-bold">Payment Information</h3>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-blue-700 text-sm">
                        {isLoading ? 'Preparing secure payment...' : 'Please complete your shipping information above to continue.'}
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="border-2 lg:sticky lg:top-4">
              <CardContent className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold mb-4">Order Summary</h3>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3 mb-4">
                    <img 
                      src="./images/Gemini_Generated_Image_xwyg5oxwyg5oxwyg.png"
                      alt="GirlEngrave Kit"
                      className="w-16 h-16 object-contain bg-gray-50 rounded"
                    />
                    <div>
                      <div className="font-semibold">GirlEngrave Creative Kit</div>
                      <div className="text-sm text-gray-600">Color: Pink Paradise</div>
                      <div className="text-sm text-gray-600">Quantity: {selectedQuantity} kit{selectedQuantity > 1 ? 's' : ''}</div>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm border-t pt-3">
                    <div className="flex justify-between">
                      <span>Subtotal ({selectedQuantity} kit{selectedQuantity > 1 ? 's' : ''}):</span>
                      <span>${calculateSubtotal()}.00</span>
                    </div>
                    {calculateDiscount() > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Holiday Discount:</span>
                        <span>-${calculateDiscount()}.00</span>
                      </div>
                    )}
                    {premiumStencils && (
                      <div className="flex justify-between">
                        <span>Premium Stencils:</span>
                        <span>+$15.00</span>
                      </div>
                    )}
                    {expressShipping && (
                      <div className="flex justify-between">
                        <span>Express Shipping:</span>
                        <span>+$9.95</span>
                      </div>
                    )}
                    {shippingProtection && (
                      <div className="flex justify-between">
                        <span>Shipping Protection:</span>
                        <span>+$5.00</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Standard Shipping:</span>
                      <span className="text-green-600">FREE</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg border-t pt-2">
                      <span>TOTAL:</span>
                      <span>${calculateTotal().toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs text-center text-gray-600 border-t pt-3">
                    <div className="flex items-center justify-center gap-1 text-red-600">
                      <Sparkles className="w-4 h-4" />
                      <span>Holiday Sale Active - You Save ${calculateDiscount() || 33}</span>
                    </div>
                    <div className="flex items-center justify-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>Ships by Christmas if ordered today</span>
                    </div>
                    <div className="flex items-center justify-center gap-1">
                      <Star className="w-4 h-4" />
                      <span>Join 10,000+ girl creators</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;