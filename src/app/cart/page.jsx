"use client";
import React, { useState } from 'react';
import { ArrowLeft, ShoppingBag, Trash2, Plus, Minus, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { toast } from '../hooks/use-toast';
import { Toaster } from '../components/ui/toaster';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, decrease_quantity, remove_cart_product } from '../redux/features/cartSlice';


const BasketPage = () => {
  // const navigate = useNavigate();
  // const [basketItems, setBasketItems] = useState([
  //   {
  //     id: 1,
  //     name: "Britannia Bread 400g",
  //     quantity: 2,
  //     price: 45,
  //     platform: "Blinkit",
  //     image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop"
  //   },
  //   {
  //     id: 2,
  //     name: "Mother Dairy Milk 1L",
  //     quantity: 1,
  //     price: 63,
  //     platform: "Blinkit",
  //     image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=300&fit=crop"
  //   }
  // ]);

  const dispatch = useDispatch();
  // const { total } = UseCartInfo();
  const basketItems = localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')) : [];
  console.log("cart items", basketItems);


  const updateQuantity = (id, delta) => {
    setBasketItems(basketItems.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeItem = (id) => {
    setBasketItems(basketItems.filter(item => item.id !== id));
    toast({
      title: "Item removed",
      description: "Product removed from basket"
    });
  };

  const total = basketItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const savings = 28; // Mock savings

  const handleCheckout = () => {
    toast({
      title: "Checkout",
      description: "Redirecting to checkout..."
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      <Toaster />
      
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <button
            // onClick={() => navigate('/')}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-gray-700" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">My Basket</h1>
            <p className="text-sm text-gray-500">{basketItems.length} items</p>
          </div>
        </div>
      </header>

      {basketItems.length === 0 ? (
        <section className="px-4 py-16">
          <div className="max-w-md mx-auto text-center">
            <ShoppingBag className="w-24 h-24 mx-auto text-gray-300 mb-6" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your basket is empty</h2>
            <p className="text-gray-600 mb-8">Start comparing prices and add products to your basket</p>
            <Button
              // onClick={() => navigate('/')}
              className="bg-[#FBC02D] hover:bg-[#F9A825] text-white rounded-xl h-12 px-8"
            >
              Start Shopping
            </Button>
          </div>
        </section>
      ) : (
        <div className="max-w-full mx-auto px-4 py-8">
          <div className="grid grid-cols-1 gap-8">
            {/* Items List */}
            <div className="lg:col-span-2 space-y-4">
              {basketItems.map((item) => (
                <Card key={item.id} className="border-2 border-gray-100">
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-24 h-24 object-cover rounded-lg"
                      />
                      <div className="flex flex-1 items-center w-full">
                        {/* Name & Counter */}
                        <div className="flex flex-col flex-[1.2] min-w-0">
                          <h3 className="font-semibold text-gray-900 truncate">{item.name}</h3>
                          <div className="flex items-center gap-3 bg-gray-100 rounded-lg p-1 mt-4 w-fit">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-lg transition-colors"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="font-semibold w-8 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-lg transition-colors"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* Platform Images */}
                        <div className="flex flex-2 justify-between items-center gap-4">
                          <div className="flex flex-col justify-center items-center">
                            <img src="/zepto.png" alt="Zepto" style={{ height: "36px" }} />
                            <span className="text-center">₹42</span>
                          </div>
                          <div className="flex flex-col justify-center items-center">
                            <img src="/blinkit.png" alt="Blinkit" style={{ height: "36px" }} />
                            <span className="text-center">₹40</span>
                          </div>
                          <div className="flex flex-col justify-center items-center">
                            <img src="/bigbasket.png" alt="BigBasket" style={{ height: "36px" }} />
                            <span className="text-center">₹46</span>
                          </div>
                          
                        </div>

                        {/* Price & Delete */}
                        <div className="flex-col hidden items-end flex-[0.8] min-w-[90px]">
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-2 hover:bg-red-50 text-right rounded-lg text-red-500 transition-colors"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                          <div className="text-right">
                            <p className="font-bold text-lg">₹{item.price * item.quantity}</p>
                            <p className="text-xs text-gray-500">₹{item.price} each</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Summary Card */}
            <div className="lg:col-span-1 hidden">
              <Card className="border-2 border-gray-100 sticky top-24">
                <CardContent className="p-6 space-y-6">
                  <h3 className="text-xl font-bold text-gray-900">Order Summary</h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-semibold">₹{total}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Delivery</span>
                      <span className="font-semibold text-green-600">FREE</span>
                    </div>
                    <div className="flex items-center justify-between text-green-600">
                      <span>You Save</span>
                      <span className="font-semibold">-₹{savings}</span>
                    </div>
                    <div className="border-t border-gray-200 pt-3">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-gray-900">Total</span>
                        <span className="text-2xl font-bold text-gray-900">₹{total}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#FFF9C4] p-4 rounded-lg">
                    <p className="text-sm font-medium text-gray-900">
                      🎉 You're saving ₹{savings} by shopping smart!
                    </p>
                  </div>

                  <Button
                    onClick={handleCheckout}
                    className="w-full h-14 bg-[#FBC02D] hover:bg-[#F9A825] text-white font-bold text-lg rounded-xl"
                  >
                    <ExternalLink className="w-5 h-5 mr-2" />
                    Proceed to Checkout
                  </Button>

                  <p className="text-xs text-center text-gray-500">
                    You'll be redirected to {basketItems[0]?.platform} to complete your order
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BasketPage;