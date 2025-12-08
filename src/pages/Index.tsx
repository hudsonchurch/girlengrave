import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Star, Heart, Shield, Users, Sparkles, CheckCircle, ArrowRight, Quote, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { trackLead } from '@/lib/fbq';
const Index = () => {
  const [selectedColor, setSelectedColor] = useState('pink');
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Christmas countdown timer
  useEffect(() => {
    const christmas = new Date('2025-12-25T23:59:59').getTime();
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
    return () => clearInterval(timer);
  }, []);
  const colorOptions = [{
    name: 'pink',
    color: 'bg-pink-400',
    label: 'Pink'
  }, {
    name: 'red',
    color: 'bg-red-400',
    label: 'Red'
  }, {
    name: 'silver',
    color: 'bg-gray-300',
    label: 'Silver'
  }];
  const versatilityItems = [{
    title: "Water Bottles",
    description: "Your name + fav emoji = hydration goals",
    image: "./images/waterbottels.png"
  }, {
    title: "Phone Cases",
    description: "Match your aesthetic perfectly",
    image: "./images/phone case.png"
  }, {
    title: "Jewelry",
    description: "Bracelets with your initials or BFF names",
    image: "./images/jewlery.png"
  }, {
    title: "Skateboards",
    description: "Make your board 100% YOU",
    image: "./images/skateboard.png"
  }, {
    title: "School Supplies",
    description: "Pencil cases, rulers, scissors—nobody steals them now",
    image: "./images/school supplies.png"
  }, {
    title: "Name Tags",
    description: "Custom gifts that actually mean something",
    image: "./images/nametags.png"
  }, {
    title: "Picture Frames",
    description: "Turn photos into keepsakes",
    image: "./images/picture frames.png"
  }, {
    title: "Mirrors",
    description: "Quote inspo right where you need it",
    image: "./images/mirror.png"
  }, {
    title: "Sunglasses",
    description: "Personalize everything you wear",
    image: "./images/sunglasses.png"
  }, {
    title: "Notebooks",
    description: "Journal covers that tell your story",
    image: "./images/notebook.png"
  }, {
    title: "Pet Names",
    description: "Animal names and pet accessories",
    image: "./images/animal names.png"
  }, {
    title: "Pet Collars",
    description: "Even Fluffy gets the custom treatment",
    image: "./images/pet collers.png"
  }, {
    title: "Flower Vases",
    description: "Personalized home decor with names",
    image: "./images/flower vase with names.png"
  }, {
    title: "Cutting Boards",
    description: "Special gifts like Grandma's cutting board",
    image: "./images/grandmas cutting board.png"
  }];
  const testimonials = [{
    name: "Mia, 13",
    text: "So aesthetic!",
    image: "/images/girl_engraving_1.jpeg",
    profile: "./images/profile_mia.png"
  }, {
    name: "Zara, 10",
    text: "Finally, a tool made for ME",
    image: "/images/engraved_items_1.jpeg",
    profile: "./images/profile_zara.png"
  }, {
    name: "Lily, 14",
    text: "My friends are so jealous lol",
    image: "/images/engraved_items_2.jpeg",
    profile: "./images/profile_lily.png"
  }, {
    name: "Ava, 12",
    text: "Best birthday gift ever!",
    image: "/images/engraved_items_3.jpeg",
    profile: "./images/profile_ava.png"
  }];
  const parentTestimonials = [{
    name: "Sarah M.",
    text: "Finally a creative tool my daughter LOVES—she engraves everything!",
    profile: "./images/profile_sarah.png"
  }, {
    name: "Jennifer K.",
    text: "My daughter went from screens all day to creating actual art. She started a small business!",
    profile: "./images/profile_jennifer.png"
  }, {
    name: "Lisa R.",
    text: "Safe, educational, and she's so proud of her creations. Best purchase ever!",
    profile: "./images/profile_lisa.png"
  }];
  const faqItems = [{
    question: "Is it really safe for me to use?",
    answer: "Yes! GirlEngrave has a safety-lock motor that cuts power if you press too hard. It's certified safe for ages 8+ with adult supervision. If you're still worried, you can always use safety glasses for extra peace of mind."
  }, {
    question: "What if I mess up?",
    answer: "That's what the stencils are for! Plus, our beginner's guide walks you through every step. And the best part? You can always practice on old jars or scrap materials first."
  }, {
    question: "Can't I just use stickers or markers?",
    answer: "You could—but they fade and peel. Engraving is PERMANENT. It won't wash off, peel away, or disappoint you. It's the real deal."
  }, {
    question: "What if I get bored?",
    answer: "That's what the community is for! Every month, we drop new design challenges, stencil packs, and project ideas. Plus, you'll connect with other creators for endless inspo."
  }, {
    question: "Is this just for jewelry and water bottles?",
    answer: "Nope! You can engrave on metal, wood, glass, plastic, leather—pretty much anything. Phone cases, skateboards, sunglasses, room decor... if you own it, you can engrave it."
  }, {
    question: "Do I need to buy anything else?",
    answer: "Nope! Everything you need is in the kit. The pen is rechargeable (USB-C cable included), and you get 20+ bits, stencils, and a guide."
  }];
  return <div className="min-h-screen bg-white">
      {/* Christmas Sale Timer */}
      <div className="bg-gradient-to-r from-red-600 to-pink-600 text-white py-3 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 animate-pulse" />
            <span className="font-bold text-lg">🎄 CHRISTMAS SALE - 40% OFF!</span>
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div className="flex items-center gap-4 text-sm font-mono">
            <Clock className="w-4 h-4" />
            <div className="flex gap-2">
              <div className="bg-white/20 px-2 py-1 rounded">
                <span className="font-bold">{timeLeft.days}</span>
                <div className="text-xs">DAYS</div>
              </div>
              <div className="bg-white/20 px-2 py-1 rounded">
                <span className="font-bold">{timeLeft.hours}</span>
                <div className="text-xs">HRS</div>
              </div>
              <div className="bg-white/20 px-2 py-1 rounded">
                <span className="font-bold">{timeLeft.minutes}</span>
                <div className="text-xs">MIN</div>
              </div>
              <div className="bg-white/20 px-2 py-1 rounded">
                <span className="font-bold">{timeLeft.seconds}</span>
                <div className="text-xs">SEC</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-100 via-pink-50 to-green-50 py-20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23e879f9%22%20fill-opacity%3D%220.1%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%224%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Content */}
            <div className="text-center lg:text-left">
            <Badge className="mb-6 bg-purple-100 text-purple-700 border-purple-200">✨ The First Engraving Pen Made for Girls</Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-500 to-green-500 bg-clip-text text-transparent">
              Stop Settling for Stickers That Peel
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
              Finally, a way to make everything you own uniquely, permanently, beautifully <span className="font-semibold text-purple-600">YOURS</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link to="/order" onClick={() => trackLead({
                content_name: "Hero CTA",
                content_category: "homepage"
              })}>
                <Button className="btn-primary text-lg px-8 py-4">
                  Get Your GirlEngrave Kit Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <div className="text-center">
                <p className="text-sm text-red-600 font-semibold">🎄 Christmas Sale - $49 (Normally $82)</p>
                <p className="text-xs text-orange-600 font-semibold mt-1">⚠️ Risk of selling out - Limited stock remaining!</p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">10,000+</div>
                <div className="text-sm text-gray-600">Girl Creators</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-pink-600">Ages 8-16</div>
                <div className="text-sm text-gray-600">Safe & Fun</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">60 Days</div>
                <div className="text-sm text-gray-600">Guarantee</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">∞</div>
                <div className="text-sm text-gray-600">Possibilities</div>
              </div>
            </div>
            </div>
            
            {/* Right Side - Hero Visuals */}
            <div className="lg:order-first">
              {/* Main Hero Video */}
              <div className="relative mb-6">
                <div className="aspect-square rounded-2xl overflow-hidden border-4 border-white shadow-2xl">
                  <video className="w-full h-full object-cover" autoPlay loop muted playsInline poster="./images/phonecase before and after.png">
                    <source src="./videos/video 2.mp4" type="video/mp4" />
                    {/* Fallback for browsers that don't support video */}
                    <div className="aspect-square bg-gradient-to-br from-purple-200 to-pink-200 rounded-2xl flex items-center justify-center">
                      <div className="text-center text-purple-700">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
                          <svg className="w-8 h-8 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                          </svg>
                        </div>
                        <p className="text-sm font-semibold">Watch: Girl Creates Her First Masterpiece</p>
                        <p className="text-xs opacity-75">Video not supported in this browser</p>
                      </div>
                    </div>
                  </video>
                </div>
              </div>
              
              {/* Hero Image Gallery - Before/After Results */}
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square rounded-xl overflow-hidden border-2 border-white shadow-lg">
                  <img src="./images/phonecase before and after.png" alt="Phone case before and after engraving transformation" className="w-full h-full object-cover" />
                </div>
                <div className="aspect-square rounded-xl overflow-hidden border-2 border-white shadow-lg">
                  <img src="./images/waterbottle before and after.png" alt="Water bottle before and after engraving transformation" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Problem/Solution Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
                  Tired of This? 👇
                </h2>
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 text-gray-700">
                    <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                    <span>Stickers that peel off in days</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                    <span>Markers that fade and wash away</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                    <span>"Personalized" items that look like everyone else's</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                    <span>Craft tools that are too heavy, loud, or scary</span>
                  </div>
                </div>
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
                  Meet Your Solution ✨
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span>Permanent engraving that never fades</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span>Lightweight & designed for your hands</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span>Quiet operation (no scary noise)</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span>Safety-first design you can trust</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13 Ways Section */}
      <section className="py-20 bg-gradient-to-br from-white to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              13 Ways to Make Your Mark
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From your water bottle to your bestie's birthday gift—here's what you can create:
            </p>
          </div>
          <div className="masonry-grid max-w-6xl mx-auto">
            {versatilityItems.map((item, index) => <Card key={index} className="masonry-item overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                <div className="aspect-square overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </CardContent>
              </Card>)}
          </div>
          <div className="text-center mt-12">
            <Link to="/order" onClick={() => trackLead({
            content_name: "Versatility CTA",
            content_category: "homepage"
          })}>
              <Button className="btn-primary">
                Get Your GirlEngrave Kit & Start Creating
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Safety Section */}
      <section className="py-20 section-gradient-blush">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
              Safety First, Creativity Always
            </h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-semibold mb-8 text-gray-900">Safety Features</h3>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <Shield className="w-6 h-6 text-green-500" />
                    <span className="text-gray-700">Auto shut-off with excessive pressure</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Shield className="w-6 h-6 text-green-500" />
                    <span className="text-gray-700">Safety-lock motor</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Shield className="w-6 h-6 text-green-500" />
                    <span className="text-gray-700">Certified safe for ages 8+ (with supervision)</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Shield className="w-6 h-6 text-green-500" />
                    <span className="text-gray-700">Quiet operation (no scary noise)</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Shield className="w-6 h-6 text-green-500" />
                    <span className="text-gray-700">Ergonomic grip (won't slip)</span>
                  </div>
                </div>
              </div>
              <Card className="p-8 bg-white/80 backdrop-blur-sm">
                <div className="flex items-start gap-4 mb-4">
                  <img src="/images/parent_child_2.jpeg" alt="Mom and daughter crafting" className="w-16 h-16 rounded-full object-cover" />
                  <div>
                    <Quote className="w-6 h-6 text-purple-400 mb-2" />
                    <p className="text-gray-700 italic mb-4">
                      "I was nervous about getting an engraving tool, but GirlEngrave changed everything. My daughter is so proud of what she creates, and I never worry about safety. It's the perfect balance of empowerment and peace of mind."
                    </p>
                    <p className="font-semibold text-gray-900">— Jennifer M., mom of 11-year-old Emma</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Wall */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">
              Join 10,000+ Girl Creators
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {testimonials.map((testimonial, index) => <Card key={index} className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
                <img src={testimonial.image} alt={testimonial.name} className="w-full aspect-square object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-white bg-gradient-to-br from-purple-200 to-pink-200 flex items-center justify-center">
                        <span className="text-xs text-purple-700 font-bold">{testimonial.name.charAt(0)}</span>
                      </div>
                      <p className="text-sm font-semibold">{testimonial.name}</p>
                    </div>
                    <p className="font-semibold mb-1">"{testimonial.text}"</p>
                  </div>
                </div>
              </Card>)}
          </div>
          
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-8 text-gray-900">
              This Isn't Just About Engraving...
            </h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="p-6 text-center">
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-200 to-purple-300 flex items-center justify-center border-2 border-purple-400 mr-3">
                  <span className="text-purple-700 font-bold">S</span>
                </div>
                <Quote className="w-8 h-8 text-purple-400" />
              </div>
              <p className="text-gray-700 mb-4">
                "I used to think crafts were boring, but engraving my skateboard made me feel like an actual artist. Now I'm engraving gifts for everyone!"
              </p>
              <p className="font-semibold text-gray-900">— Sophie, 14</p>
            </Card>
            <Card className="p-6 text-center">
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-200 to-pink-300 flex items-center justify-center border-2 border-pink-400 mr-3">
                  <span className="text-pink-700 font-bold">J</span>
                </div>
                <Quote className="w-8 h-8 text-pink-400" />
              </div>
              <p className="text-gray-700 mb-4">
                "My daughter went from watching screens all day to creating actual art. She even started a small business making custom keychains for her classmates!"
              </p>
              <p className="font-semibold text-gray-900">— Jennifer K., Mom</p>
            </Card>
            <Card className="p-6 text-center">
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-200 to-green-300 flex items-center justify-center border-2 border-green-400 mr-3">
                  <span className="text-green-700 font-bold">M</span>
                </div>
                <Quote className="w-8 h-8 text-green-400" />
              </div>
              <p className="text-gray-700 mb-4">
                "The online community is amazing. I get so many ideas and everyone is so supportive. I've made friends who love crafting as much as I do!"
              </p>
              <p className="font-semibold text-gray-900">— Maya, 12</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-20 section-gradient-lavender">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8 text-gray-900">
              You're Not Just Getting a Pen—You're Joining a Movement
            </h2>
            <p className="text-xl text-gray-700 mb-12 max-w-3xl mx-auto">
              When you get GirlEngrave, you become part of an exclusive community of creators just like you. Share designs, enter monthly challenges, download new stencils, and connect with girls who get it.
            </p>
            
            {/* Community Showcase Gallery */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              
              
              
              
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="space-y-6">
                <div className="flex items-center gap-4 text-left">
                  <Sparkles className="w-6 h-6 text-purple-500" />
                  <span className="text-gray-700">Monthly Design Challenges</span>
                </div>
                <div className="flex items-center gap-4 text-left">
                  <Heart className="w-6 h-6 text-pink-500" />
                  <span className="text-gray-700">Downloadable Stencil Packs</span>
                </div>
                <div className="flex items-center gap-4 text-left">
                  <Star className="w-6 h-6 text-yellow-500" />
                  <span className="text-gray-700">Featured Creator Spotlights</span>
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex items-center gap-4 text-left">
                  <Users className="w-6 h-6 text-green-500" />
                  <span className="text-gray-700">Safe, Moderated Community Space</span>
                </div>
                <div className="flex items-center gap-4 text-left">
                  <Sparkles className="w-6 h-6 text-blue-500" />
                  <span className="text-gray-700">Exclusive Tutorial Videos</span>
                </div>
                <div className="flex items-center gap-4 text-left">
                  <Star className="w-6 h-6 text-purple-500" />
                  <span className="text-gray-700">Prizes & Recognition</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Founder Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
              Created by a Girl, for Girls
            </h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <img src="./images/ava image.png" alt="Ava, founder of GirlEngrave" className="w-full rounded-2xl shadow-lg" />
              </div>
              <div className="order-1 md:order-2">
                <h3 className="text-2xl font-semibold mb-6 text-purple-600">Ava's Story</h3>
                <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
                  <p>
                    Hey! I'm Ava. When I was 11, I tried to personalize my water bottle with stickers—they peeled off in days. I borrowed my dad's engraver, but it was SO heavy and loud. I was frustrated.
                  </p>
                  <p>
                    So I sketched my dream pen: lightweight, pastel, and safe. My dad (he's a mechanical engineer) realized no tool like this existed. We created prototypes, tested them at craft parties with my friends, and refined the design.
                  </p>
                  <p>
                    The result? GirlEngrave—the first engraving pen built for girls, BY a girl.
                  </p>
                  <p className="font-semibold text-purple-600">
                    Now I get to help girls like you turn everything into art. Let's create something amazing together.
                  </p>
                </div>
                <Link to="/order">
                  <Button className="btn-primary mt-8">
                    Start Your Story Today
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Offer */}
      <section className="py-20 section-gradient-mint">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-8 text-gray-900">
              Everything You Need to Start Creating Today
            </h2>
            
            <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
              <div>
                <img src="https://static-us-img.skywork.ai/prod/user/head_picture/1997845749193560064_pen charging.png?image_process=quality,q_90/resize,w_1280/format,webp" alt="GirlEngrave Kit" className="w-full rounded-2xl shadow-lg sk-edit-loading h-[488.25px] object-cover" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-8 text-gray-900">The Kit Breakdown</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-purple-500 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-900">The GirlEngrave Pen</p>
                      <p className="text-sm text-gray-600">Choose your color: Pink, Red, or Silver • Lightweight (40g) • 3 speed settings • Safety-lock motor • USB-C rechargeable (3 hours of crafting time)</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-pink-500 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-900">20+ Engraving Bits</p>
                      <p className="text-sm text-gray-600">For engraving on any surface • Organized in carrying case</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Heart className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-900">Girl-Themed Stencils</p>
                      <p className="text-sm text-gray-600">Hearts, stars, unicorns, flowers, quotes • Easy-trace designs</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-yellow-500 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-900">Illustrated Beginner's Guide</p>
                      <p className="text-sm text-gray-600">Step-by-step tutorials • Project ideas • Surface guide</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-purple-500 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-900">Community Membership</p>
                      <p className="text-sm text-gray-600">Instant access to online community • Monthly challenges • Downloadable stencils • Tutorial videos</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Color Selection */}
            <div className="text-center mb-12">
              <h3 className="text-xl font-semibold mb-6 text-gray-900">Choose Your Color:</h3>
              <div className="flex justify-center gap-4 mb-8">
                {colorOptions.map(option => <button key={option.name} onClick={() => setSelectedColor(option.name)} className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all duration-300 ${selectedColor === option.name ? 'border-purple-400 bg-purple-50' : 'border-gray-200 hover:border-purple-200'}`}>
                    <div className={`w-12 h-12 rounded-full ${option.color} border-2 border-white shadow-md`}></div>
                    <span className="text-sm font-medium text-gray-700">{option.label}</span>
                  </button>)}
              </div>
            </div>
            
            {/* Pricing */}
            <Card className="p-8 text-center bg-white/90 backdrop-blur-sm max-w-md mx-auto">
              <div className="mb-6">
                <div className="text-sm text-gray-600 mb-2">VALUE STACK:</div>
                <div className="space-y-1 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>GirlEngrave Pen:</span>
                    <span className="line-through">$69</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Bits & Stencils:</span>
                    <span className="line-through">$25</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Guide & Community:</span>
                    <span className="line-through">$15</span>
                  </div>
                </div>
                <div className="border-t pt-2 mt-2">
                  <div className="text-center mb-2">
                    <Badge className="bg-red-100 text-red-700 border-red-200 animate-pulse">
                      🎄 CHRISTMAS SALE - 40% OFF!
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">YOUR PRICE TODAY:</span>
                    <div>
                      <span className="text-3xl font-bold text-red-600">$49</span>
                      <span className="text-sm text-gray-500 ml-2 line-through">(Normally $82)</span>
                    </div>
                  </div>
                </div>
              </div>
              <Link to="/order" className="block">
                <Button className="btn-primary w-full text-lg py-4">
                  Claim Your GirlEngrave Kit Now
                </Button>
              </Link>
              <div className="flex justify-center gap-4 mt-4 text-xs text-gray-500">
                <span>🔒 Secure Checkout</span>
                <span>💳 All Cards Accepted</span>
                <span>🚚 Free Shipping</span>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
              Questions? We've Got Answers
            </h2>
            <Accordion type="single" collapsible className="space-y-4">
              {faqItems.map((item, index) => <AccordionItem key={index} value={`item-${index}`} className="border border-gray-200 rounded-lg px-6">
                  <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-purple-600">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-700 pb-4">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>)}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-20 section-gradient-blush">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-12 shadow-lg">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-6 text-gray-900">
                Try It Risk-Free for 60 Days
              </h2>
              <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
                We're so confident you'll love GirlEngrave that if you're not 100% happy within 60 days, we'll give you a full refund—no questions asked. You literally have nothing to lose and a world of creativity to gain.
              </p>
              <Link to="/order">
                <Button className="btn-primary">
                  Get Started Risk-Free
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 via-pink-500 to-green-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              Your Story Starts Here
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join 10,000+ girls who are engraving their world and making their mark.
            </p>
            <div className="mb-12">
              <img src="/images/girl_engraving_1.jpeg" alt="Girl proudly showing her engraved creation" className="w-64 h-64 rounded-full object-cover mx-auto shadow-2xl border-4 border-white/20" />
            </div>
            <div className="max-w-3xl mx-auto mb-12">
              <p className="text-lg leading-relaxed opacity-90">
                You've spent long enough making do with stickers that peel and markers that fade. It's time to create something that lasts. Something that's uniquely, permanently, beautifully <span className="font-bold">YOURS</span>.
              </p>
              <p className="text-lg leading-relaxed mt-4 opacity-90">
                GirlEngrave isn't just a tool—it's your creative superpower. It's confidence in a pen. It's your story, engraved on the world.
              </p>
              <p className="text-2xl font-bold mt-6">
                Are you ready?
              </p>
            </div>
            <div className="space-y-4">
              <Link to="/order">
                <Button className="bg-white text-purple-600 hover:bg-gray-100 font-bold text-xl px-12 py-6 rounded-full transform hover:scale-105 transition-all duration-300 shadow-2xl">
                  Claim Your Kit & Start Creating
                  <Sparkles className="ml-3 h-6 w-6" />
                </Button>
              </Link>
              <div className="text-lg">
                <span className="bg-red-500/90 backdrop-blur-sm px-4 py-2 rounded-full animate-pulse">
                  🎄 Christmas Sale - Only $49 (Save $33!)
                </span>
              </div>
              <div className="text-sm opacity-75">
                🚚 Free shipping • 60-day guarantee • Join 10,000+ creators
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-12 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="md:col-span-2">
                <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent mb-4">
                  GirlEngrave
                </h3>
                <p className="text-gray-600 mb-4">
                  The first engraving pen made by girls, for girls. Empowering creativity, one engraving at a time.
                </p>
                <p className="text-sm text-gray-500">
                  Made with 💜 by girls, for girls
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Quick Links</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <div><a href="#faq" className="hover:text-purple-600">FAQs</a></div>
                  <div><a href="#shipping" className="hover:text-purple-600">Shipping</a></div>
                  <div><a href="#contact" className="hover:text-purple-600">Contact</a></div>
                  <div><a href="#community" className="hover:text-purple-600">Community</a></div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Follow Us</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <div><a href="#" className="hover:text-purple-600">#GirlEngrave</a></div>
                  <div><a href="#" className="hover:text-purple-600">Instagram</a></div>
                  <div><a href="#" className="hover:text-purple-600">TikTok</a></div>
                  <div><a href="#" className="hover:text-purple-600">YouTube</a></div>
                </div>
              </div>
            </div>
            <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-500">
              <p>&copy; 2024 GirlEngrave. All rights reserved. Empowering young creators worldwide.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>;
};
export default Index;