<<<<<<< HEAD
=======
import { useEffect } from "react";
import { trackInitiateCheckout } from "@/lib/fbq";
import { supabase } from '@/integrations/supabase/client';
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Shield, Truck, Clock, CheckCircle, CreditCard, Lock, Star, AlertTriangle, X } from 'lucide-react';
import { loadStripe } from '@stripe/stripe-js';
import { supabase } from '@/integrations/supabase/client';
<<<<<<< HEAD
import { trackInitiateCheckout, trackAddPaymentInfo } from '@/lib/fbq';
const Order = () => {
=======

const Order = () => {
  // fire initiate checkout event ONCE when user lands on page
  useEffect(() => {
    trackInitiateCheckout({
      value: calculateTotal(),
      currency: "USD",
      content_ids: ["ge-kit"],
      content_type: "product",
    });
  }, []);
  
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
  const [selectedQuantity, setSelectedQuantity] = useState(3);
  const [selectedColor, setSelectedColor] = useState('pink');
  const [premiumStencils, setPremiumStencils] = useState(false);
  const [expressShipping, setExpressShipping] = useState(false);
  const [shippingProtection, setShippingProtection] = useState(false);
<<<<<<< HEAD
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
=======
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [cartTimeLeft, setCartTimeLeft] = useState({
    minutes: 10,
    seconds: 0
  });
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

  // Initialize Stripe with fallback
  const stripePublicKey = import.meta.env.VITE_STRIPE_PUBLIC_KEY || 'pk_live_51SYZZl9o2qT14nScDd0Vu7zQcJG2SCeWYhOkOFfXGs8OxBioSP4v0QoBRDF4JzXprx1nZlyy7rDAOXnbLQiz9kNd00U5TRDGDc';
  const stripePromise = loadStripe(stripePublicKey);

<<<<<<< HEAD
  // Product images for gallery
  const productImages = [{
    src: "./images/Gemini_Generated_Image_xwyg5oxwyg5oxwyg.png",
    alt: "GirlEngrave Kit - Complete Set with All Accessories"
  }, {
    src: "./images/Gemini_Generated_Image_6w7d616w7d616w7d.png",
    alt: "GirlEngrave Pen - Close-up Detail View"
  }, {
    src: "./images/beginers guide.png",
    alt: "Step-by-Step Beginner's Guide Book"
  }, {
    src: "./images/jewlery.png",
    alt: "Beautiful Jewelry Engraving Results"
  }, {
    src: "./images/phone case.png",
    alt: "Personalized Phone Case Engraving"
  }, {
    src: "./images/waterbottels.png",
    alt: "Custom Water Bottle Engravings"
  }, {
    src: "./images/sunglasses.png",
    alt: "Stylish Sunglasses Personalization"
  }];

  // Track InitiateCheckout on page load
  useEffect(() => {
    trackInitiateCheckout({
      value: calculateTotal(),
      currency: "USD",
      content_ids: ["ge-kit"],
      content_type: "product",
    });
  }, []);

=======
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Christmas countdown timer
  useEffect(() => {
    const christmas = new Date('2025-12-25T23:59:59').getTime();
<<<<<<< HEAD
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = christmas - now;
      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor(distance % (1000 * 60 * 60 * 24) / (1000 * 60 * 60)),
          minutes: Math.floor(distance % (1000 * 60 * 60) / (1000 * 60)),
          seconds: Math.floor(distance % (1000 * 60) / 1000)
        });
      }
    }, 1000);
=======
    
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = christmas - now;
      
      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);
    
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
    return () => clearInterval(timer);
  }, []);

  // 10-minute cart timer
  useEffect(() => {
    const cartTimer = setInterval(() => {
      setCartTimeLeft(prev => {
        if (prev.minutes === 0 && prev.seconds === 0) {
          return prev;
        }
<<<<<<< HEAD
=======
        
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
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
<<<<<<< HEAD
    return () => clearInterval(cartTimer);
  }, []);
  const colorOptions = [{
    name: 'pink',
    color: 'bg-pink-400',
    label: 'Pink',
    available: true
  }, {
    name: 'red',
    color: 'bg-red-400',
    label: 'Red',
    available: false
  }, {
    name: 'silver',
    color: 'bg-gray-300',
    label: 'Silver',
    available: false
  }];
  const quantityOptions = [{
    qty: 1,
    price: 49,
    total: 49,
    savings: 0,
    label: "Perfect for trying it out"
  }, {
    qty: 2,
    price: 45,
    total: 90,
    savings: 8,
    label: "Great for you + a friend"
  }, {
    qty: 3,
    price: 42,
    total: 126,
    savings: 21,
    label: "MOST POPULAR",
    popular: true
  }, {
    qty: 4,
    price: 39,
    total: 156,
    savings: 40,
    label: "BEST VALUE",
    bestValue: true
  }];
  const calculateTotal = () => {
    const selectedOption = quantityOptions.find(opt => opt.qty === selectedQuantity);
    let total = selectedOption?.total || 0;
    if (premiumStencils) total += 12;
    if (expressShipping) total += 9.95;
    if (shippingProtection) total += 5;
    return total;
  };
=======
    
    return () => clearInterval(cartTimer);
  }, []);

  const colorOptions = [
    { name: 'pink', color: 'bg-pink-400', label: 'Pink', available: true },
    { name: 'red', color: 'bg-red-400', label: 'Red', available: false },
    { name: 'silver', color: 'bg-gray-300', label: 'Silver', available: false }
  ];

  const quantityOptions = [
    { qty: 1, price: 49, total: 49, savings: 0, label: "Perfect for trying it out" },
    { qty: 2, price: 45, total: 90, savings: 8, label: "Great for you + a friend" },
    { qty: 3, price: 42, total: 126, savings: 21, label: "MOST POPULAR", popular: true },
    { qty: 4, price: 39, total: 156, savings: 40, label: "BEST VALUE", bestValue: true }
  ];

  const calculateTotal = () => {
    const selectedOption = quantityOptions.find(opt => opt.qty === selectedQuantity);
    let total = selectedOption?.total || 0;
    
    if (premiumStencils) total += 12;
    if (expressShipping) total += 9.95;
    if (shippingProtection) total += 5;
    
    return total;
  };

>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
  const calculateSavings = () => {
    const selectedOption = quantityOptions.find(opt => opt.qty === selectedQuantity);
    return selectedOption?.savings || 0;
  };
<<<<<<< HEAD
  const handleFormChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };
=======

  const handleFormChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
  const handleStripeCheckout = async () => {
    // Validate required fields
    if (!formData.email || !formData.firstName || !formData.lastName || !formData.address || !formData.city || !formData.state || !formData.zip) {
      alert('Please fill in all required fields');
      return;
    }
<<<<<<< HEAD
    console.log('Starting checkout process...');
    console.log('Stripe public key:', stripePublicKey);
    setIsLoading(true);
=======

    console.log('Starting checkout process...');
    console.log('Stripe public key:', stripePublicKey);
    setIsLoading(true);

>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
    try {
      // Call Supabase Edge Function to create Stripe checkout session
      console.log('Calling edge function with data:', {
        quantity: selectedQuantity,
        selectedColor,
<<<<<<< HEAD
        addOns: {
          premiumStencils,
          expressShipping,
          shippingProtection
        },
        orderType: 'main'
      });
      const {
        data,
        error
      } = await supabase.functions.invoke('dynamic_stripe_checkout_20241128_221000', {
=======
        addOns: { premiumStencils, expressShipping, shippingProtection },
        orderType: 'main'
      });
      
      const { data, error } = await supabase.functions.invoke('dynamic_stripe_checkout_20241128_221000', {
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
        body: {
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
          },
          orderType: 'main'
        }
      });
<<<<<<< HEAD
      console.log('Edge function response:', {
        data,
        error
      });
=======

      console.log('Edge function response:', { data, error });

>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
      if (error) {
        console.error('Error creating checkout session:', error);
        alert(`Error creating checkout session: ${error.message || 'Please try again.'}`);
        return;
      }
<<<<<<< HEAD
      if (data?.url) {
        console.log('Redirecting to Stripe:', data.url);
        
        // Track AddPaymentInfo before redirecting to Stripe
        trackAddPaymentInfo({
          value: calculateTotal(),
          currency: "USD",
          content_ids: ["ge-kit"],
          content_type: "product",
        });
        
=======

      if (data?.url) {
        console.log('Redirecting to Stripe:', data.url);
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
        // Redirect to Stripe Checkout
        window.location.href = data.url;
      } else {
        console.error('No checkout URL in response:', data);
        alert('Error: No checkout URL received. Please try again.');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
<<<<<<< HEAD
  return <div className="min-h-screen bg-white">
=======

  return (
    <div className="min-h-screen bg-white">
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
      {/* Christmas Sale Timer */}
      <div className="bg-gradient-to-r from-red-600 to-pink-600 text-white py-2 px-4 text-center">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-sm">
          <span className="font-bold">🎄 CHRISTMAS SALE ENDS IN:</span>
          <div className="flex gap-2 font-mono">
            <span className="bg-white/20 px-2 py-1 rounded text-xs">
              {timeLeft.days}d
            </span>
            <span className="bg-white/20 px-2 py-1 rounded text-xs">
              {timeLeft.hours}h
            </span>
            <span className="bg-white/20 px-2 py-1 rounded text-xs">
              {timeLeft.minutes}m
            </span>
            <span className="bg-white/20 px-2 py-1 rounded text-xs">
              {timeLeft.seconds}s
            </span>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="border-b border-gray-200 py-4">
<<<<<<< HEAD
        <div className="container mx-auto px-2 sm:px-4 flex justify-between items-center max-w-7xl">
          <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
            GirlEngrave
          </h1>
          <div className="text-xs sm:text-sm text-gray-600">
=======
        <div className="container mx-auto px-4 flex justify-between items-center">
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
            GirlEngrave
          </h1>
          <div className="text-sm text-gray-600">
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
            Step 2 of 3: Complete Your Order
          </div>
        </div>
      </header>

      {/* Cart Timer & Urgency */}
      <div className="bg-yellow-50 border-b border-yellow-200 py-3">
<<<<<<< HEAD
        <div className="container mx-auto px-2 sm:px-4 max-w-7xl">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-xs sm:text-sm">
=======
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
            <div className="flex items-center gap-2 text-orange-600">
              <Clock className="w-4 h-4" />
              <span className="font-semibold">⚡ We're holding your cart for:</span>
              <span className="bg-orange-100 px-2 py-1 rounded font-mono font-bold">
                {cartTimeLeft.minutes}:{cartTimeLeft.seconds.toString().padStart(2, '0')}
              </span>
            </div>
            <div className="flex items-center gap-2 text-red-600">
              <AlertTriangle className="w-4 h-4" />
              <span className="font-semibold">⚠️ Risk of selling out - Order now!</span>
            </div>
          </div>
        </div>
      </div>

<<<<<<< HEAD
      <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8">
          {/* Main Order Section */}
          <div className="lg:col-span-2 space-y-4 lg:space-y-8">
            
            {/* Product Summary */}
            <Card className="border-2">
              <CardContent className="p-3 sm:p-6">
                <div className="flex flex-col md:flex-row gap-3 md:gap-6">
                  <div className="md:w-1/3">
                    {/* Main Product Image */}
                    <div className="mb-4 px-2 sm:px-0">
                      <img 
                        src={productImages[selectedImageIndex].src} 
                        alt={productImages[selectedImageIndex].alt} 
                        className="w-full rounded-lg product-image-mobile sm:aspect-[4/3] md:h-[200px] md:aspect-auto object-contain bg-gray-50 cursor-pointer transition-transform hover:scale-105" 
                      />
                    </div>
                    
                    {/* Image Thumbnails */}
                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                      {productImages.map((image, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedImageIndex(index)}
                          className={`flex-shrink-0 w-16 h-16 sm:w-18 sm:h-18 md:w-14 md:h-14 rounded border-2 overflow-hidden transition-all ${
                            selectedImageIndex === index 
                              ? 'border-purple-500 ring-2 ring-purple-200' 
                              : 'border-gray-200 hover:border-purple-300'
                          }`}
                        >
                          <img 
                            src={image.src} 
                            alt={image.alt}
                            className="w-full h-full object-contain bg-white"
                          />
                        </button>
                      ))}
                    </div>
=======
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Order Section */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Product Summary */}
            <Card className="border-2">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="md:w-1/3">
                    <img 
                      src="/images/engraving_kit_3.jpeg" 
                      alt="GirlEngrave Kit"
                      className="w-full rounded-lg"
                    />
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
                  </div>
                  <div className="md:w-2/3">
                    <h2 className="text-2xl font-bold mb-2">GirlEngrave Complete Kit</h2>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-2xl font-bold text-red-600">$49</span>
                      <span className="text-lg text-gray-500 line-through">$82</span>
                      <Badge className="bg-red-100 text-red-700">40% OFF</Badge>
                    </div>
                    
                    {/* Color Selection */}
                    <div className="mb-4">
                      <Label className="text-sm font-semibold mb-2 block">Choose Your Color:</Label>
                      <div className="flex gap-3">
<<<<<<< HEAD
                        {colorOptions.map(option => <button key={option.name} onClick={() => option.available && setSelectedColor(option.name)} disabled={!option.available} className={`relative flex flex-col items-center gap-1 p-2 rounded border-2 transition-all ${!option.available ? 'border-gray-300 bg-gray-100 cursor-not-allowed opacity-60' : selectedColor === option.name ? 'border-purple-400 bg-purple-50' : 'border-gray-200 hover:border-purple-200'}`}>
                            <div className={`w-8 h-8 rounded-full ${option.color} border border-white shadow`}></div>
                            <span className="text-xs">{option.label}</span>
                            {!option.available && <div className="absolute inset-0 flex items-center justify-center">
                                <X className="w-6 h-6 text-red-500" />
                              </div>}
                            {!option.available && <span className="text-xs text-red-600 font-semibold">SOLD OUT</span>}
                          </button>)}
=======
                        {colorOptions.map((option) => (
                          <button
                            key={option.name}
                            onClick={() => option.available && setSelectedColor(option.name)}
                            disabled={!option.available}
                            className={`relative flex flex-col items-center gap-1 p-2 rounded border-2 transition-all ${
                              !option.available 
                                ? 'border-gray-300 bg-gray-100 cursor-not-allowed opacity-60'
                                : selectedColor === option.name 
                                ? 'border-purple-400 bg-purple-50' 
                                : 'border-gray-200 hover:border-purple-200'
                            }`}
                          >
                            <div className={`w-8 h-8 rounded-full ${option.color} border border-white shadow`}></div>
                            <span className="text-xs">{option.label}</span>
                            {!option.available && (
                              <div className="absolute inset-0 flex items-center justify-center">
                                <X className="w-6 h-6 text-red-500" />
                              </div>
                            )}
                            {!option.available && (
                              <span className="text-xs text-red-600 font-semibold">SOLD OUT</span>
                            )}
                          </button>
                        ))}
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
                      </div>
                    </div>

                    {/* What's Included */}
                    <div>
                      <h3 className="font-semibold mb-3">What's Included:</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span>GirlEngrave Pen (your color)</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span>20+ Engraving Bits</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span>Girl-Themed Stencils</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span>Beginner's Guide</span>
                        </div>
                        <div className="flex items-center gap-2">
<<<<<<< HEAD
                          
                          
=======
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span>Community Access</span>
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

<<<<<<< HEAD

            {/* Quantity Breaks */}
            <Card className="border-2 bg-yellow-50">
              <CardContent className="p-3 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 text-center">Buy More, Save More 🎁</h3>
                <div className="space-y-3">
                  {quantityOptions.map(option => <div key={option.qty} className={`relative border-2 rounded-lg p-4 cursor-pointer transition-all ${selectedQuantity === option.qty ? 'border-purple-400 bg-purple-50' : 'border-gray-200 hover:border-purple-200 bg-white'}`} onClick={() => setSelectedQuantity(option.qty)}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <input type="radio" checked={selectedQuantity === option.qty} onChange={() => setSelectedQuantity(option.qty)} className="w-4 h-4" />
                          <div>
                            <div className="font-semibold">
                              {option.qty} Kit{option.qty > 1 ? 's' : ''} - ${option.price} each = ${option.total} total
                              {option.savings > 0 && <span className="text-green-600 ml-2">(SAVE ${option.savings}!)</span>}
=======
            {/* Quantity Breaks */}
            <Card className="border-2 bg-yellow-50">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4 text-center">Buy More, Save More 🎁</h3>
                <div className="space-y-3">
                  {quantityOptions.map((option) => (
                    <div
                      key={option.qty}
                      className={`relative border-2 rounded-lg p-4 cursor-pointer transition-all ${
                        selectedQuantity === option.qty
                          ? 'border-purple-400 bg-purple-50'
                          : 'border-gray-200 hover:border-purple-200 bg-white'
                      }`}
                      onClick={() => setSelectedQuantity(option.qty)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            checked={selectedQuantity === option.qty}
                            onChange={() => setSelectedQuantity(option.qty)}
                            className="w-4 h-4"
                          />
                          <div>
                            <div className="font-semibold">
                              {option.qty} Kit{option.qty > 1 ? 's' : ''} - ${option.price} each = ${option.total} total
                              {option.savings > 0 && (
                                <span className="text-green-600 ml-2">(SAVE ${option.savings}!)</span>
                              )}
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
                            </div>
                            <div className="text-sm text-gray-600">{option.label}</div>
                          </div>
                        </div>
<<<<<<< HEAD
                        {option.popular && <Badge className="bg-orange-100 text-orange-700">MOST POPULAR</Badge>}
                        {option.bestValue && <Badge className="bg-green-100 text-green-700">BEST VALUE</Badge>}
                      </div>
                    </div>)}
=======
                        {option.popular && (
                          <Badge className="bg-orange-100 text-orange-700">MOST POPULAR</Badge>
                        )}
                        {option.bestValue && (
                          <Badge className="bg-green-100 text-green-700">BEST VALUE</Badge>
                        )}
                      </div>
                    </div>
                  ))}
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
                </div>
                <p className="text-sm text-gray-600 mt-4 text-center">
                  💡 Smart move: Most customers buy 3 kits - one for themselves and two for gifts!
                </p>
              </CardContent>
            </Card>

            {/* Order Bumps */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold">Upgrade Your Order</h3>
              
              {/* Premium Stencils */}
              <Card className="border-2">
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
<<<<<<< HEAD
                    <Checkbox checked={premiumStencils} onCheckedChange={setPremiumStencils} className="mt-1" />
=======
                    <Checkbox
                      checked={premiumStencils}
                      onCheckedChange={setPremiumStencils}
                      className="mt-1"
                    />
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-semibold">YES! Add the Premium Stencil Collection (+$12)</h4>
                        <Badge className="bg-purple-100 text-purple-700">Popular</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        Get 50+ additional girl-themed stencils including quotes, zodiac signs, butterflies, and seasonal designs. Instant digital download + physical pack shipped with your order.
                      </p>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-gray-500 line-through">Value: $29</span>
                        <span className="font-semibold text-green-600">Just $12 today!</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Express Shipping */}
              <Card className="border-2">
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
<<<<<<< HEAD
                    <Checkbox checked={expressShipping} onCheckedChange={setExpressShipping} className="mt-1" />
=======
                    <Checkbox
                      checked={expressShipping}
                      onCheckedChange={setExpressShipping}
                      className="mt-1"
                    />
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Truck className="w-5 h-5 text-blue-500" />
                        <h4 className="font-semibold">YES! Add Express Shipping (+$9.95)</h4>
                      </div>
                      <p className="text-sm text-gray-600">
                        Get your GirlEngrave kit in 3-5 days instead of 7-10 days. Start creating sooner!
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Shipping Protection */}
              <Card className="border-2">
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
<<<<<<< HEAD
                    <Checkbox checked={shippingProtection} onCheckedChange={setShippingProtection} className="mt-1" />
=======
                    <Checkbox
                      checked={shippingProtection}
                      onCheckedChange={setShippingProtection}
                      className="mt-1"
                    />
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Shield className="w-5 h-5 text-green-500" />
                        <h4 className="font-semibold">YES! Add Shipping Protection (+$5)</h4>
                      </div>
                      <p className="text-sm text-gray-600">
                        Protect your order from loss, theft, or damage. We'll replace or refund immediately if anything happens.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Customer Information */}
            <Card className="border-2">
<<<<<<< HEAD
              <CardContent className="p-3 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Where Should We Ship Your Kit?</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email Address*</Label>
                    <Input id="email" type="email" placeholder="your@email.com" value={formData.email} onChange={e => handleFormChange('email', e.target.value)} required />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="(555) 123-4567" value={formData.phone} onChange={e => handleFormChange('phone', e.target.value)} />
                  </div>
                  <div>
                    <Label htmlFor="firstName">First Name*</Label>
                    <Input id="firstName" placeholder="First name" value={formData.firstName} onChange={e => handleFormChange('firstName', e.target.value)} required />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name*</Label>
                    <Input id="lastName" placeholder="Last name" value={formData.lastName} onChange={e => handleFormChange('lastName', e.target.value)} required />
=======
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-6">Where Should We Ship Your Kit?</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email Address*</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="your@email.com" 
                      value={formData.email}
                      onChange={(e) => handleFormChange('email', e.target.value)}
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
                      onChange={(e) => handleFormChange('phone', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="firstName">First Name*</Label>
                    <Input 
                      id="firstName" 
                      placeholder="First name" 
                      value={formData.firstName}
                      onChange={(e) => handleFormChange('firstName', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name*</Label>
                    <Input 
                      id="lastName" 
                      placeholder="Last name" 
                      value={formData.lastName}
                      onChange={(e) => handleFormChange('lastName', e.target.value)}
                      required
                    />
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
                  </div>
                </div>

                <h4 className="text-lg font-semibold mt-6 mb-4">Shipping Address</h4>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="address">Street Address*</Label>
<<<<<<< HEAD
                    <Input id="address" placeholder="123 Main Street" value={formData.address} onChange={e => handleFormChange('address', e.target.value)} required />
                  </div>
                  <div>
                    <Label htmlFor="apt">Apt/Suite</Label>
                    <Input id="apt" placeholder="Apt 4B (optional)" value={formData.apt} onChange={e => handleFormChange('apt', e.target.value)} />
=======
                    <Input 
                      id="address" 
                      placeholder="123 Main Street" 
                      value={formData.address}
                      onChange={(e) => handleFormChange('address', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="apt">Apt/Suite</Label>
                    <Input 
                      id="apt" 
                      placeholder="Apt 4B (optional)" 
                      value={formData.apt}
                      onChange={(e) => handleFormChange('apt', e.target.value)}
                    />
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="city">City*</Label>
<<<<<<< HEAD
                      <Input id="city" placeholder="City" value={formData.city} onChange={e => handleFormChange('city', e.target.value)} required />
                    </div>
                    <div>
                      <Label htmlFor="state">State*</Label>
                      <Select value={formData.state} onValueChange={value => handleFormChange('state', value)}>
=======
                      <Input 
                        id="city" 
                        placeholder="City" 
                        value={formData.city}
                        onChange={(e) => handleFormChange('city', e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="state">State*</Label>
                      <Select value={formData.state} onValueChange={(value) => handleFormChange('state', value)}>
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
                        <SelectTrigger>
                          <SelectValue placeholder="State" />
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
                      <Label htmlFor="zip">Zip Code*</Label>
<<<<<<< HEAD
                      <Input id="zip" placeholder="12345" value={formData.zip} onChange={e => handleFormChange('zip', e.target.value)} required />
=======
                      <Input 
                        id="zip" 
                        placeholder="12345" 
                        value={formData.zip}
                        onChange={(e) => handleFormChange('zip', e.target.value)}
                        required
                      />
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Section */}
            <Card className="border-2">
<<<<<<< HEAD
              <CardContent className="p-3 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Payment Information</h3>
=======
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Payment Information</h3>
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
                
                {/* Security Badges */}
                <div className="flex items-center gap-4 mb-6 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Lock className="w-4 h-4" />
                    <span>SSL Secure</span>
                  </div>
                  <div className="flex gap-2">
                    <CreditCard className="w-4 h-4" />
                    <span>Visa • MC • Amex</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="cardNumber">Card Number*</Label>
                    <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="expiry">Expiration Date*</Label>
                      <Input id="expiry" placeholder="MM/YY" />
                    </div>
                    <div>
                      <Label htmlFor="cvv">CVV*</Label>
                      <Input id="cvv" placeholder="123" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox id="sameAddress" />
                    <Label htmlFor="sameAddress" className="text-sm">Billing address same as shipping</Label>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary - Sticky */}
          <div className="lg:col-span-1">
<<<<<<< HEAD
            <Card className="border-2 lg:sticky lg:top-4">
              <CardContent className="p-3 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Your Order</h3>
=======
            <Card className="border-2 sticky top-4">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Your Order</h3>
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>GirlEngrave Kit (x{selectedQuantity})</span>
                    <span>${quantityOptions.find(opt => opt.qty === selectedQuantity)?.total}</span>
                  </div>
                  
<<<<<<< HEAD
                  {premiumStencils && <div className="flex justify-between">
                      <span>Premium Stencils</span>
                      <span>$12</span>
                    </div>}
                  
                  {expressShipping && <div className="flex justify-between">
                      <span>Express Shipping</span>
                      <span>$9.95</span>
                    </div>}
                  
                  {shippingProtection && <div className="flex justify-between">
                      <span>Shipping Protection</span>
                      <span>$5</span>
                    </div>}
=======
                  {premiumStencils && (
                    <div className="flex justify-between">
                      <span>Premium Stencils</span>
                      <span>$12</span>
                    </div>
                  )}
                  
                  {expressShipping && (
                    <div className="flex justify-between">
                      <span>Express Shipping</span>
                      <span>$9.95</span>
                    </div>
                  )}
                  
                  {shippingProtection && (
                    <div className="flex justify-between">
                      <span>Shipping Protection</span>
                      <span>$5</span>
                    </div>
                  )}
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
                  
                  <div className="border-t pt-3">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>${calculateTotal()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Shipping:</span>
                      <span className="text-green-600">FREE</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tax:</span>
                      <span>$0</span>
                    </div>
                  </div>
                  
                  <div className="border-t pt-3">
                    <div className="flex justify-between text-lg font-bold">
                      <span>TOTAL TODAY:</span>
                      <span className="text-red-600">${calculateTotal()}</span>
                    </div>
<<<<<<< HEAD
                    {calculateSavings() > 0 && <div className="text-center text-green-600 font-semibold">
                        You Save ${calculateSavings()}!
                      </div>}
=======
                    {calculateSavings() > 0 && (
                      <div className="text-center text-green-600 font-semibold">
                        You Save ${calculateSavings()}!
                      </div>
                    )}
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
                  </div>
                </div>

                <div className="mt-6">
<<<<<<< HEAD
                  <Button onClick={handleStripeCheckout} disabled={isLoading} className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-4 text-lg disabled:opacity-50">
=======
                  <Button 
                    onClick={handleStripeCheckout}
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-4 text-lg disabled:opacity-50"
                  >
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
                    {isLoading ? 'Processing...' : 'Complete My Order →'}
                  </Button>
                  
                  <div className="text-center mt-4 space-y-2 text-xs text-gray-600">
                    <div className="flex items-center justify-center gap-1">
                      <Lock className="w-3 h-3" />
                      <span>256-bit SSL Encrypted</span>
                    </div>
                    <div>Your information is safe and secure</div>
                  </div>
                </div>

                {/* Trust Elements */}
                <div className="mt-6 pt-6 border-t">
                  <div className="space-y-2 text-xs text-gray-600">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-green-500" />
                      <span>60-Day Money-Back Guarantee</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-green-500" />
                      <span>Safe & Secure Checkout</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-green-500" />
                      <span>10,000+ Happy Customers</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-green-500" />
                      <span>Ships within 1-2 business days</span>
                    </div>
                  </div>
                </div>

                {/* Guarantee Badge */}
                <div className="mt-4 text-center">
                  <Badge className="bg-green-100 text-green-700 px-3 py-1">
                    <Shield className="w-3 h-3 mr-1" />
                    60-Day Love-It Guarantee
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Mini-Section */}
        <div className="mt-12 max-w-2xl mx-auto">
          <h3 className="text-xl font-bold text-center mb-6">Quick Questions?</h3>
          <Accordion type="single" collapsible className="space-y-2">
            <AccordionItem value="shipping" className="border rounded-lg px-4">
              <AccordionTrigger className="text-left font-semibold">
                When will my order ship?
              </AccordionTrigger>
              <AccordionContent className="text-gray-700">
                Orders ship within 1-2 business days. Standard shipping is 7-10 days, Express is 3-5 days.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="safety" className="border rounded-lg px-4">
              <AccordionTrigger className="text-left font-semibold">
                Is this really safe for my daughter?
              </AccordionTrigger>
              <AccordionContent className="text-gray-700">
                Yes! Certified safe for ages 8+ with adult supervision. Features auto shut-off and safety-lock motor. If you're still worried, you can always use safety glasses for extra peace of mind.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="guarantee" className="border rounded-lg px-4">
              <AccordionTrigger className="text-left font-semibold">
                What if I'm not happy with it?
              </AccordionTrigger>
              <AccordionContent className="text-gray-700">
                60-day money-back guarantee. If you're not 100% satisfied, we'll refund you - no questions asked.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
<<<<<<< HEAD
    </div>;
};
=======
    </div>
  );
};

>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
export default Order;