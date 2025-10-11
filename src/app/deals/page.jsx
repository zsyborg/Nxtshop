'use client';
import React from 'react';
import { ArrowLeft, Clock, TrendingDown, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { mockDeals } from '../lib/mock';
import { toast } from '../hooks/use-toast';
import { Toaster } from '../components/ui/toaster';
import { useRouter } from 'next/router';


const DealsPage = () => {
  // const navigate = useRouter();

  const handleDealClick = (deal) => {
    toast({
      title: "Opening deal",
      description: `Redirecting to ${deal.platform}...`
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      <Toaster />
      
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
            <a href='/' className="p-2 hover:bg-gray-100 rounded-full transition-colors">

            <ArrowLeft className="w-6 h-6 text-gray-700" />
            </a>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Today's Top Deals</h1>
            <p className="text-sm text-gray-500">Best offers from all platforms</p>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-[#FBC02D] to-[#F9A825] px-4 py-8">
        <div className="max-w-7xl mx-auto text-center text-white">
          <TrendingDown className="w-16 h-16 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-2">Save Big Today!</h2>
          <p className="text-lg">Up to 50% off on popular products</p>
        </div>
      </section>

      {/* Deals Grid */}
      <section className="px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900">All Deals ({mockDeals.length})</h3>
            <select className="px-4 py-2 border border-gray-300 rounded-xl text-sm">
              <option>All Platforms</option>
              <option>Blinkit</option>
              <option>Zepto</option>
              <option>Amazon</option>
              <option>BigBasket</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockDeals.map((deal) => (
              <Card
                key={deal.id}
                className="overflow-hidden hover:shadow-lg transition-all duration-300 border-2 border-gray-100 hover:border-[#FBC02D]"
              >
                <div className="relative h-48">
                  <img src={deal.image} alt={deal.title} className="w-full h-full object-cover" />
                  <Badge className="absolute top-3 right-3 bg-[#FBC02D] hover:bg-[#F9A825] text-white font-bold text-base px-4 py-2">
                    {deal.discount}
                  </Badge>
                </div>
                <CardContent className="p-5 space-y-4">
                  <div>
                    <h4 className="font-bold text-lg mb-2">{deal.title}</h4>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-[#FBC02D]">{deal.platform}</span>
                      <span className="flex items-center gap-1 text-gray-500">
                        <Clock className="w-4 h-4" />
                        Valid {deal.validUntil}
                      </span>
                    </div>
                  </div>
                  <Button
                    onClick={() => handleDealClick(deal)}
                    className="w-full bg-[#212121] hover:bg-[#424242] text-white rounded-xl h-12 font-semibold"
                  >
                    <ExternalLink className="w-5 h-5 mr-2" />
                    View Deal
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default DealsPage;