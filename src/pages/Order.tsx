import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Star, Shield, Truck, Clock, ArrowRight, Heart, Sparkles, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { trackInitiateCheckout } from '@/lib/fbq';
const Order = () => {
  const [selectedColor, setSelectedColor] = useState('pink');
  const [selectedQuantity, setSelectedQuantity] = useState(2);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const productImages = [{
    src: "./images/Gemini_Generated_Image_xwyg5oxwyg5oxwyg.png",
    alt: "GirlEngrave pen in pink - hero product shot"
  }, {
    src: "./images/Gemini_Generated_Image_6w7d616w7d616w7d.png",
    alt: "Girl actively engraving water bottle - focused expression"
  }, {
    src: "./images/Untitled design (4).png",
    alt: "GirlEngrave kit contents and accessories"
  }, {
    src: "./images/waterbottle before and after.png",
    alt: "Water bottle before and after engraving transformation"
  }, {
    src: "./images/phonecase before and after.png",
    alt: "Phone case before and after engraving transformation"
  }];
  const customerReviews = [{
    name: "Emma, 13",
    text: "I've engraved everything in my room!",
    profile: "E",
    rating: 5
  }, {
    name: "Sarah M.",
    text: "My daughter loves it - safe and fun!",
    profile: "S",
    rating: 5
  }, {
    name: "Zoe, 11",
    text: "My friends think I'm so cool now!",
    profile: "Z",
    rating: 5
  }, {
    name: "Lisa R.",
    text: "Best investment for creative kids!",
    profile: "L",
    rating: 5
  }];
  const quantityOptions = [{
    qty: 1,
    price: 49,
    total: 49,
    savings: 0,
    label: "Perfect to try",
    tag: null
  }, {
    qty: 2,
    price: 44,
    total: 88,
    savings: 10,
    label: "Great for sisters or friends",
    tag: "MOST POPULAR",
    tagColor: "bg-purple-500"
  }, {
    qty: 3,
    price: 39,
    total: 117,
    savings: 30,
    label: "Stock up or give as gifts",
    tag: "BEST VALUE",
    tagColor: "bg-green-500"
  }];
  const calculateSubtotal = () => {
    const option = quantityOptions.find(opt => opt.qty === selectedQuantity);
    return option ? option.total : 0;
  };
  const calculateDiscount = () => {
    const option = quantityOptions.find(opt => opt.qty === selectedQuantity);
    return option ? option.savings : 0;
  };
  const calculateTotal = () => {
    return calculateSubtotal() - calculateDiscount();
  };
  const handleContinueToCheckout = () => {
    trackInitiateCheckout({
      value: calculateTotal(),
      currency: "USD",
      content_ids: ["ge-kit"],
      content_type: "product"
    });
  };
  return <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 py-4">
        <div className="container mx-auto px-2 sm:px-4 flex justify-between items-center max-w-7xl">
          <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
            GirlEngrave
          </h1>
          <div className="text-xs sm:text-sm text-gray-600">
            Step 1 of 3: Choose Your Kit
          </div>
        </div>
      </header>

      <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8">
          
          {/* Main Product Section */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* SECTION 1: HERO */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* LEFT SIDE - Visual Gallery */}
              <div>
                <div className="mb-4">
                  <img src={productImages[selectedImageIndex].src} alt={productImages[selectedImageIndex].alt} className="w-full rounded-lg h-[300px] sm:h-[400px] object-contain bg-gray-50 cursor-pointer transition-transform hover:scale-105" />
                </div>
                
                {/* Thumbnail Gallery */}
                <div className="flex gap-2 justify-center overflow-x-auto pb-2">
                  {productImages.map((image, index) => <button key={index} onClick={() => setSelectedImageIndex(index)} className={`flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded border-2 overflow-hidden transition-all ${selectedImageIndex === index ? 'border-purple-500 ring-2 ring-purple-200' : 'border-gray-200 hover:border-purple-300'}`}>
                      <img src={image.src} alt={image.alt} className="w-full h-full object-contain bg-white" />
                    </button>)}
                </div>

                {/* Demo Video */}
                <div className="mt-6">
                  <div className="aspect-square rounded-lg overflow-hidden border-2 border-white shadow-lg">
                    <video className="w-full h-full object-cover" autoPlay loop muted playsInline poster="./images/waterbottle before and after.png">
                      <source src="./videos/video 1.mp4" type="video/mp4" />

                      {/* Fallback for browsers that don't support video */}
                      <div className="aspect-square bg-gradient-to-br from-purple-200 to-pink-200 rounded-lg flex items-center justify-center">
                        <div className="text-center text-purple-700">
                          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2 shadow-lg">
                            <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                            </svg>
                          </div>
                          <p className="text-sm font-semibold">How to Use GirlEngrave</p>
                          <p className="text-xs opacity-75">Video not supported in this browser</p>
                        </div>
                      </div>
                    </video>
                  </div>
                </div>
              </div>

              {/* RIGHT SIDE - Offer Stack */}
              <div className="space-y-4">
                {/* Emotional Hook */}
                <div className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  Tired of stickers that peel off in 2 days? Your creativity deserves to be <strong>PERMANENT</strong>. Make everything you own uniquely <strong>YOURS</strong>.
                </div>

                {/* Headlines */}
                <div>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2" style={{
                  fontFamily: 'Quicksand, sans-serif'
                }}>
                    GirlEngrave Creative Kit
                  </h1>
                  <p className="text-lg text-gray-600" style={{
                  fontFamily: 'Poppins, sans-serif'
                }}>
                    The First Engraving Pen Designed for Girls 8-16
                  </p>
                </div>

                {/* Price Display */}
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-gray-500 line-through text-lg">$82</span>
                    <span className="text-3xl sm:text-4xl font-bold text-red-600">$49</span>
                  </div>
                  <p className="text-sm text-green-600 font-semibold">You Save $33 (40% OFF)</p>
                </div>

                {/* Value Bullets */}
                <div className="space-y-2">
                  {["Personalize everything you own in seconds", "Create designs that NEVER peel or fade", "Safe, low-heat engraving made for kids", "20+ engraving tips for unlimited creativity", "Girl-themed stencils (hearts, butterflies, initials)", "Loved by 10,000+ girl creators"].map((benefit, index) => <div key={index} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm sm:text-base text-gray-700">{benefit}</span>
                    </div>)}
                </div>

                {/* Trust Badges */}
                <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
                  <div className="flex items-center gap-1 text-gray-600">
                    <Shield className="w-4 h-4" />
                    <span>Secure Checkout</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <Truck className="w-4 h-4" />
                    <span>Ships in 1-2 Days</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <Heart className="w-4 h-4" />
                    <span>60-Day Guarantee</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <Star className="w-4 h-4" />
                    <span>4.9/5 Stars (2,847 reviews)</span>
                  </div>
                </div>

                {/* Social Proof with Profile */}
                <div className="bg-purple-50 p-3 rounded-lg">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                    <span className="text-sm font-semibold ml-1">Rated 4.9/5 by 10,000+ girl creators</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-200 to-pink-300 flex items-center justify-center border-2 border-pink-400">
                      <span className="text-pink-700 font-bold text-xs">S</span>
                    </div>
                    <p className="text-sm text-gray-700 italic flex-1">
                      "Finally a creative tool my daughter LOVES—she engraves everything!" – Sarah M.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 3: BUY MORE, SAVE MORE */}
            <Card className="border-2 border-purple-200 bg-purple-50">
              <CardContent className="p-4 sm:p-6">
                <h2 className="text-xl sm:text-2xl font-bold text-center mb-6" style={{
                fontFamily: 'Quicksand, sans-serif'
              }}>
                  Most Popular: Buy More, Save More
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {quantityOptions.map(option => <div key={option.qty} onClick={() => setSelectedQuantity(option.qty)} className={`relative border-2 rounded-lg p-4 cursor-pointer transition-all ${selectedQuantity === option.qty ? 'border-purple-500 bg-white shadow-lg' : 'border-gray-200 bg-white hover:border-purple-300'}`}>
                      {option.tag && <Badge className={`absolute -top-2 left-1/2 transform -translate-x-1/2 ${option.tagColor} text-white text-xs px-2 py-1`}>
                          {option.tag}
                        </Badge>}
                      
                      <div className="text-center space-y-2 mt-2">
                        <div className="text-lg font-bold">{option.qty} Kit{option.qty > 1 ? 's' : ''}</div>
                        <div className="text-2xl font-bold text-purple-600">${option.price} each</div>
                        {option.savings > 0 && <div className="text-green-600 font-semibold">Save ${option.savings}!</div>}
                        <div className="text-sm text-gray-600">{option.label}</div>
                        <div className="flex items-center justify-center">
                          <input type="radio" checked={selectedQuantity === option.qty} onChange={() => setSelectedQuantity(option.qty)} className="w-4 h-4 text-purple-600" />
                        </div>
                      </div>
                    </div>)}
                </div>
              </CardContent>
            </Card>

            {/* SECTION 4: WHAT'S INCLUDED */}
            <Card className="border-2">
              <CardContent className="p-4 sm:p-6">
                <h2 className="text-xl sm:text-2xl font-bold mb-6" style={{
                fontFamily: 'Quicksand, sans-serif'
              }}>
                  Everything You Need to Start Creating
                </h2>
                
                {/* Kit Contents Visual */}
                <div className="mb-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    
                    
                    
                    
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <div className="flex gap-4 items-start mb-3">
                        
                        <div className="flex-1">
                          <h3 className="font-bold text-purple-600 mb-2">✔ GirlEngrave Pen</h3>
                          <ul className="text-sm text-gray-700 space-y-1">
                            <li>• Lightweight design (fits perfectly in your hands)</li>
                            <li>• 3 quiet speed settings</li>
                            <li>• Safety-lock feature parents trust</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex gap-4 items-start mb-3">
                        
                        <div className="flex-1">
                          <h3 className="font-bold text-purple-600 mb-2">✔ 20+ Diamond Engraving Bits</h3>
                          <ul className="text-sm text-gray-700 space-y-1">
                            <li>• Different patterns & effects</li>
                            <li>• Works on metal, glass, wood, plastic</li>
                            <li>• Organized storage case included</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-bold text-purple-600 mb-2">✔ Girl-Themed Stencil Pack</h3>
                      <ul className="text-sm text-gray-700 space-y-1 ml-4">
                        <li>• Hearts, butterflies, stars, flowers, initials</li>
                        <li>• Perfect for beginners</li>
                        <li>• Spark your creativity instantly</li>
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="flex gap-4 items-start mb-3">
                        
                        <div className="flex-1">
                          
                          <ul className="text-sm text-gray-700 space-y-1">
                            
                            
                            
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-bold text-purple-600 mb-2">✔ Lifetime Community Access</h3>
                      <ul className="text-sm text-gray-700 space-y-1 ml-4">
                        <li>• Monthly challenges & inspiration</li>
                        <li>• Share your creations</li>
                        <li>• Get featured on @GirlEngrave</li>
                      </ul>
                    </div>

                    <div className="bg-pink-50 p-3 rounded-lg">
                      <h4 className="font-bold text-pink-600 mb-2">Everything You Can Engrave:</h4>
                      <div className="grid grid-cols-3 md:grid-cols-6 gap-2 mt-3">
                        <div className="aspect-square bg-gradient-to-br from-blue-200 to-blue-300 rounded-lg flex items-center justify-center border border-blue-400">
                          <div className="text-center text-blue-700">
                            <span className="text-lg">💧</span>
                            <p className="text-xs font-semibold mt-1">Bottles</p>
                          </div>
                        </div>
                        <div className="aspect-square bg-gradient-to-br from-purple-200 to-purple-300 rounded-lg flex items-center justify-center border border-purple-400">
                          <div className="text-center text-purple-700">
                            <span className="text-lg">📱</span>
                            <p className="text-xs font-semibold mt-1">Phones</p>
                          </div>
                        </div>
                        <div className="aspect-square bg-gradient-to-br from-green-200 to-green-300 rounded-lg flex items-center justify-center border border-green-400">
                          <div className="text-center text-green-700">
                            <span className="text-lg">📝</span>
                            <p className="text-xs font-semibold mt-1">Books</p>
                          </div>
                        </div>
                        <div className="aspect-square bg-gradient-to-br from-yellow-200 to-yellow-300 rounded-lg flex items-center justify-center border border-yellow-400">
                          <div className="text-center text-yellow-700">
                            <span className="text-lg">💍</span>
                            <p className="text-xs font-semibold mt-1">Jewelry</p>
                          </div>
                        </div>
                        <div className="aspect-square bg-gradient-to-br from-pink-200 to-pink-300 rounded-lg flex items-center justify-center border border-pink-400">
                          <div className="text-center text-pink-700">
                            <span className="text-lg">😎</span>
                            <p className="text-xs font-semibold mt-1">Glasses</p>
                          </div>
                        </div>
                        <div className="aspect-square bg-gradient-to-br from-indigo-200 to-indigo-300 rounded-lg flex items-center justify-center border border-indigo-400">
                          <div className="text-center text-indigo-700">
                            <span className="text-lg">🎁</span>
                            <p className="text-xs font-semibold mt-1">Gifts</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* SECTION 5: CUSTOMER REVIEWS */}
            <Card className="border-2">
              <CardContent className="p-4 sm:p-6">
                <h2 className="text-xl sm:text-2xl font-bold text-center mb-6" style={{
                fontFamily: 'Quicksand, sans-serif'
              }}>
                  What Our Creators Are Saying
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {customerReviews.map((review, index) => <div key={index} className="bg-gray-50 p-4 rounded-lg border">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-200 to-pink-200 flex items-center justify-center border-2 border-purple-400">
                          <span className="text-purple-700 font-bold">{review.profile}</span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-1 mb-1">
                            {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />)}
                          </div>
                          <p className="font-semibold text-sm">{review.name}</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 italic">"{review.text}"</p>
                    </div>)}
                </div>
                
                {/* Video Testimonials */}
                <div className="mt-8">
                  <h3 className="text-lg font-bold text-center mb-4">See It In Action</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="aspect-video bg-gradient-to-br from-purple-200 to-pink-200 rounded-lg flex items-center justify-center border-2 border-white shadow-lg">
                      <div className="text-center text-purple-700">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2 shadow-lg">
                          <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                          </svg>
                        </div>
                        <p className="text-xs font-semibold">Emma's First Project</p>
                        <p className="text-xs opacity-75">1:45 min</p>
                      </div>
                    </div>
                    <div className="aspect-video bg-gradient-to-br from-green-200 to-blue-200 rounded-lg flex items-center justify-center border-2 border-white shadow-lg">
                      <div className="text-center text-green-700">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2 shadow-lg">
                          <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                          </svg>
                        </div>
                        <p className="text-xs font-semibold">Zoe's Tutorial</p>
                        <p className="text-xs opacity-75">2:20 min</p>
                      </div>
                    </div>
                    <div className="aspect-video bg-gradient-to-br from-yellow-200 to-orange-200 rounded-lg flex items-center justify-center border-2 border-white shadow-lg">
                      <div className="text-center text-yellow-700">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2 shadow-lg">
                          <svg className="w-6 h-6 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                          </svg>
                        </div>
                        <p className="text-xs font-semibold">Mom's Review</p>
                        <p className="text-xs opacity-75">1:30 min</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* SECTION 6: WHY GIRLENGRAVE IS DIFFERENT */}
            <Card className="border-2">
              <CardContent className="p-4 sm:p-6">
                <h2 className="text-xl sm:text-2xl font-bold text-center mb-6" style={{
                fontFamily: 'Quicksand, sans-serif'
              }}>
                  Why GirlEngrave Is Different
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-red-50 rounded-lg">
                    <h3 className="font-bold text-red-600 mb-3">Stickers</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-red-600">
                        <X className="w-4 h-4" />
                        <span>Peel off in days</span>
                      </div>
                      <div className="flex items-center gap-2 text-red-600">
                        <X className="w-4 h-4" />
                        <span>Look cheap</span>
                      </div>
                      <div className="flex items-center gap-2 text-red-600">
                        <X className="w-4 h-4" />
                        <span>Temporary disappointment</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-bold text-gray-600 mb-3">Dad's Tools</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <X className="w-4 h-4" />
                        <span>Too heavy & loud</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <X className="w-4 h-4" />
                        <span>Scary & dangerous</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <X className="w-4 h-4" />
                        <span>Not made for you</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <h3 className="font-bold text-green-600 mb-3">GirlEngrave</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-green-600">
                        <CheckCircle className="w-4 h-4" />
                        <span>Lasts forever</span>
                      </div>
                      <div className="flex items-center gap-2 text-green-600">
                        <CheckCircle className="w-4 h-4" />
                        <span>Professional results</span>
                      </div>
                      <div className="flex items-center gap-2 text-green-600">
                        <CheckCircle className="w-4 h-4" />
                        <span>Made FOR girls</span>
                      </div>
                      <div className="flex items-center gap-2 text-green-600">
                        <CheckCircle className="w-4 h-4" />
                        <span>Safe & empowering</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* SECTION 7: GUARANTEE & TRUST */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="border-2 border-purple-200">
                <CardContent className="p-4 text-center">
                  <Heart className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                  <h3 className="font-bold text-purple-600 mb-2">60-Day Love-It Guarantee</h3>
                  <p className="text-sm text-gray-700">
                    If she doesn't absolutely love it, return for full refund—keep the stencils as our gift
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-green-200">
                <CardContent className="p-4 text-center">
                  <Shield className="w-8 h-8 text-green-500 mx-auto mb-2" />
                  <h3 className="font-bold text-green-600 mb-2">Safe & Certified</h3>
                  <p className="text-sm text-gray-700">
                    Kid-safe design, CE certified, includes safety gear, auto shut-off feature
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-blue-200">
                <CardContent className="p-4 text-center">
                  <Truck className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                  <h3 className="font-bold text-blue-600 mb-2">Fast & Protected Shipping</h3>
                  <p className="text-sm text-gray-700">
                    Ships in 1-2 days, fully insured, trackable
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* SECTION 8: FAQ */}
            <Card className="border-2">
              <CardContent className="p-4 sm:p-6">
                <h2 className="text-xl sm:text-2xl font-bold mb-6" style={{
                fontFamily: 'Quicksand, sans-serif'
              }}>
                  Frequently Asked Questions
                </h2>
                
                <div className="space-y-4">
                  {[{
                  q: "Is it safe for my daughter?",
                  a: "Absolutely! GirlEngrave features safety-lock, auto shut-off, low-heat operation, and includes protective goggles. Certified safe for ages 8+ with supervision."
                }, {
                  q: "What can she engrave?",
                  a: "Metal, glass, plastic, wood, ceramic—water bottles, phone cases, jewelry, notebooks, mirrors, gifts, and more!"
                }, {
                  q: "Is it too loud?",
                  a: "No! Unlike dad's garage tools, GirlEngrave operates at whisper-quiet levels (under 60dB)."
                }, {
                  q: "What if she's never engraved before?",
                  a: "Perfect! Includes beginner's guide, video tutorials, girl-themed stencils, and access to supportive community."
                }, {
                  q: "What's your return policy?",
                  a: "60-day money-back guarantee. If she doesn't love it, return for full refund—keep the stencils as our gift."
                }, {
                  q: "How quickly will it ship?",
                  a: "Orders ship within 1-2 business days. US delivery in 5-7 days."
                }].map((faq, index) => <div key={index} className="border-b border-gray-200 pb-4">
                      <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                      <p className="text-sm text-gray-700">{faq.a}</p>
                    </div>)}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* ORDER SUMMARY SIDEBAR */}
          <div className="lg:col-span-1">
            <Card className="border-2 lg:sticky lg:top-4">
              <CardContent className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold mb-4">Your Order</h3>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3 mb-4">
                    <img src="./images/Untitled design (4).png" alt="GirlEngrave Kit" className="w-16 h-16 object-contain bg-gray-50 rounded" />
                    <div>
                      <div className="font-semibold">GirlEngrave Creative Kit</div>
                      <div className="text-sm text-gray-600">Color: Pink Paradise</div>
                      <div className="text-sm text-gray-600">Quantity: {selectedQuantity} kit{selectedQuantity > 1 ? 's' : ''}</div>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm border-t pt-3">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>${calculateSubtotal()}.00</span>
                    </div>
                    {calculateDiscount() > 0 && <div className="flex justify-between text-green-600">
                        <span>Discount (40% off):</span>
                        <span>-${calculateDiscount()}.00</span>
                      </div>}
                    <div className="flex justify-between">
                      <span>Shipping:</span>
                      <span className="text-green-600">FREE</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg border-t pt-2">
                      <span>TOTAL TODAY:</span>
                      <span>${calculateTotal()}.00</span>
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
                  </div>

                  <Link to="/checkout" onClick={handleContinueToCheckout}>
                    <Button className="w-full bg-gradient-to-r from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600 text-white font-bold py-4 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all">
                      Continue to Checkout →
                    </Button>
                  </Link>

                  <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 mt-3">
                    <div className="flex items-center gap-1">
                      <Shield className="w-3 h-3" />
                      <span>256-bit SSL</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart className="w-3 h-3" />
                      <span>Money-Back Guarantee</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      <span>4.9★ Rating</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Truck className="w-3 h-3" />
                      <span>Fast Shipping</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Mobile Sticky CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-50">
        <div className="flex items-center justify-between mb-2">
          <div>
            <div className="font-bold text-lg">${calculateTotal()}.00</div>
            <div className="text-xs text-gray-600">{selectedQuantity} kit{selectedQuantity > 1 ? 's' : ''} • FREE shipping</div>
          </div>
          <div className="text-xs text-red-600 font-semibold">
            🔥 Save ${calculateDiscount() || 33}
          </div>
        </div>
        <Link to="/checkout" onClick={handleContinueToCheckout}>
          <Button className="w-full bg-gradient-to-r from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600 text-white font-bold py-3 text-base rounded-lg">
            Continue to Checkout →
          </Button>
        </Link>
      </div>

      {/* Add bottom padding for mobile sticky CTA */}
      <div className="lg:hidden h-24"></div>
    </div>;
};
export default Order;