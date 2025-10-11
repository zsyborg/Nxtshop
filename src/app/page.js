"use client"
import React, { useState, useEffect } from 'react';
import { Home, Search, Mic, Bell, User, TrendingUp, DollarSign, ShoppingBag, Wallet, Share2, Gift, Clock } from 'lucide-react';
import VoiceSearch from './components/VoiceSearch';
import ComparisonCard from './components/ComparisonCard';
import { Card, CardContent } from './components/ui/card';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { mockProducts, mockDeals, mockSuggestions } from './lib/mock';
import { toast } from './hooks/use-toast';
import { Toaster } from './components/ui/toaster';
import { PiShoppingCart } from 'react-icons/pi';
import StoreTimings from './components/StoreTimings';
import {useSelector} from "react-redux";
import LocationSelector from './components/LocationSelector';
import cities from './components/cities.json';


export default function Index() {


    const [activeNav, setActiveNav] = useState('home');
    const [displayProducts, setDisplayProducts] = useState(mockProducts.slice(0, 3));
    // const cart = JSON.parse(localStorage.getItem('cart'));
    // const totalQuantity = cart.reduce((acc, item) => acc + item.quantity, 0);
    const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  const handleSearch = (query) => {
    console.log('Searching for:', query);
    toast({
      title: "Search initiated",
      description: `Searching for "${query}" across all platforms...`
    });
    // In real app, filter products based on query
  };

  const handleCompare = (product) => {
    toast({
      title: "Full comparison",
      description: `Viewing detailed comparison for ${product.name}`
    });
  };

  const handleFeatureTile = (feature) => {
    toast({
      title: feature,
      description: "Feature coming soon!"
    });
  };

  const handleDealClick = (deal) => {
    toast({
      title: deal.title,
      description: `Valid on ${deal.platform} - ${deal.validUntil}`
    });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Price Comparison App',
        text: 'Save money on every purchase! Compare prices across all platforms.',
        url: window.location.href
      });
    } else {
      toast({
        title: "Share link copied!",
        description: ""
      });
    }
  };

  const featureTiles = [
    { icon: TrendingUp, label: "Today's Top Deals", color: "from-orange-400 to-orange-500" },
    { icon: Bell, label: "Price Drop Alerts", color: "from-blue-400 to-blue-500" },
    { icon: ShoppingBag, label: "My Basket", color: "from-purple-400 to-purple-500" },
    { icon: Wallet, label: "My Wallet", color: "from-green-400 to-green-500" }
  ];

  
  const [query, setQuery] = useState('');
	const [suggestions, setSuggestions] = useState([]);
	const [currentLoc, setCurrentLoc] = useState(null);
  
	 const handleLocationSearch = (query) => {
		if (query.length > 0) {
		const filteredSuggestions = cities.filter((item) => {
			return item.name.toLowerCase().includes(query.toLowerCase());
		});
		setSuggestions(filteredSuggestions);
		// const query = axios.get(`https://api.postalpincode.in/pincode/${query}`)


		} else {
		setSuggestions([]);
		}
	};

 const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion.name +', '+ suggestion.state);
    setSuggestions([]);
	localStorage.setItem('selectedCity', JSON.stringify(suggestion));
	setCurrentLoc(suggestion);
  };

  useEffect(() => {
	
	const storedCity = localStorage.getItem('selectedCity');
	console.log("Stored City:", storedCity);
	const inputElement = document.getElementById('locationInput') | null;
	if (storedCity) {
		setCurrentLoc(JSON.parse(storedCity));
		setQuery((JSON.parse(storedCity)).name +', '+ (JSON.parse(storedCity)).state);
		// inputElement?.value = (JSON.parse(storedCity)).name +', '+ (JSON.parse(storedCity)).state;
	}
  
	
  }, [])



  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <Toaster />
      
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#FBC02D] rounded-xl flex items-center justify-center">
              <Search className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">PriceSaver</h1>
              <p className="text-xs text-gray-500">Find. Compare. Save.</p>
            </div>
          </div>
          <LocationSelector/>
          
          <div className="flex items-center gap-3">
            <button className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Bell className="w-6 h-6 text-gray-700" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <User className="w-6 h-6 text-gray-700" />
            </button>
          <a href='/cart' className='cursor-pointer'>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <PiShoppingCart className="w-6 h-6 text-gray-700 z-10" />
               {totalQuantity > 0 && (
                 <Badge
                 variant="secondary"
                 className="absolute bottom-3 z-40"
                 >
                  {totalQuantity}
                </Badge>
              )}
            </button>
              </a>
            
          </div>
        </div>
      </header>


      {/* Hero Section */}
      <section className="bg-white px-4 py-8 border-b border-gray-200">
        <div className="max-w-full mx-auto flex flex-col items-center">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-blue-500 mb-2">
              Compare prices across <span className="text-[#FBC02D]">Blinkit, Zepto, Amazon</span> & more
            </h2>
            <p className="text-amber-600 text-2xl">Speak. Compare. Save.</p>
          </div>

          {/* Search Bar */}
          <div className="w-3/4 mx-auto">
            <VoiceSearch onSearch={handleSearch} suggestions={mockSuggestions} />
          </div>

          {/* Store Delivery Timings */}
          <StoreTimings />

        </div>
         
      </section>

      {/* Featured Boxes */}
      <section className="px-4 py-8 sowhite">
        <div className="max-w-7xl mx-auto">
          {/* <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h3> */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {featureTiles.map((tile, index) => (
              <Card
                key={index}
                onClick={() => handleFeatureTile(tile.label)}
                className="cursor-pointer shadow-2xl hover:shadow-lg transition-all duration-300 border-2 border-gray-100 hover:border-[#FBC02D] hover:-translate-y-1"
              >
                <CardContent className="p-6 text-center space-y-3">
                  <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${tile.color} flex items-center justify-center`}>
                    <tile.icon className="w-8 h-8 text-white" />
                  </div>
                  <p className="font-semibold text-gray-900">{tile.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Compare & Save Section */}
      <section className="px-4 py-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div className='text-center w-full'>
              <h3 className="text-2xl font-bold text-blue-500">See How Much 
                <span className='text-green-600 font-bold'> You Save</span></h3>
              <p className="text-gray-600">Live price comparisons updated in real-time</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayProducts.map((product) => (
              <ComparisonCard key={product.id} product={product} onCompare={handleCompare} />
            ))}
          </div>
        </div>
      </section>

      {/* Deals Strip */}
      <section className="px-4 py-8 sowhite">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-center text-blue-400">Today&apos;s Hot <span className='text-green-600 font-bold'> Deals</span></h3>
            <Button variant="default" size="lg" className="bg-amber-400 hover:bg-green-500 text-[#Ffff] cursor-pointer">
              View All
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {mockDeals.map((deal) => (
              <Card
                key={deal.id}
                onClick={() => handleDealClick(deal)}
                className="cursor-pointer hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-gray-100 hover:border-[#FBC02D]"
              >
                <div className="relative h-32">
                  {/* <Image src={deal.image} alt={deal.title} className="w-full h-full object-cover" /> */}
                  <img src={deal.image} alt={deal.title} className="w-full h-full object-cover" />
                  <Badge className="absolute top-2 right-2 bg-[#FBC02D] hover:bg-[#F9A825] text-white font-bold">
                    {deal.discount}
                  </Badge>
                </div>
                <CardContent className="p-4">
                  <h4 className="font-semibold text-sm mb-2">{deal.title}</h4>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span className="font-medium">{deal.platform}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {deal.validUntil}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Social & Referral */}
      <section className="px-4 py-8 sowhite">
        <div className="max-w-7xl mx-auto">
          <Card className="bg-gradient-to-r from-[#FBC02D] to-[#F9A825] border-0">
            <CardContent className="p-8 text-center justify-center content-center flex flex-col items-center">
              <Gift className="w-16 h-16 mx-auto mb-4 text-white" />
              <h3 className="text-2xl font-bold text-white mb-2">Share & Earn ₹10 Cashback</h3>
              <p className="text-white/90 mb-6">Invite friends and earn rewards on every referral</p>
              {/* <Button
                onClick={handleShare}
                className="bg-white text-[#a27b18] hover:bg-green-700 hover:text-slate-50 cursor-pointer font-semibold px-8 h-12 rounded-xl"
              >
                Share on WhatsApp
              </Button> */}
              <a className='bg-yellow-300 w-2xs text-[#a27b18] flex flex-row justify-center items-center content-center hover:bg-amber-500 hover:text-slate-50 cursor-pointer font-semibold px-8 h-12 rounded-xl' href="https://wa.me/?text=Check%20out%20this%20amazing%20website%3A%20https%3A%2F%2Fexample.com" target="_blank">
                <Share2 className="w-5 h-5 mr-2" />
                <p>
                  Share on WhatsApp
                </p>
              </a>

            </CardContent>
          </Card>
        </div>
      </section>

      {/* Sticky Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-around py-3">
            {[
              { icon: Home, label: 'Home', id: 'home' },
              { icon: Search, label: 'Compare', id: 'compare' },
              // { icon: Mic, label: 'Voice', id: 'voice' },
              { icon: Bell, label: 'Alerts', id: 'alerts' },
              { icon: User, label: 'Profile', id: 'profile' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveNav(item.id);
                  if (item.id === 'voice') {
                    toast({ title: "Voice search", description: "Use the search bar above to speak" });
                  } else if (item.id !== 'home') {
                    toast({ title: item.label, description: "Feature coming soon!" });
                  }
                }}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${
                  activeNav === item.id
                    ? 'text-[#FBC02D]'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <item.icon className={`w-6 h-6 ${
                  activeNav === item.id ? 'scale-110' : ''
                } transition-transform`} />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
}
