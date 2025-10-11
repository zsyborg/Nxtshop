// Mock data for price comparison app

export const mockProducts = [
  {
    id: 1,
    name: "Britannia Bread 400g",
    category: "Bakery",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop",
    prices: [
      { platform: "Zepto", price: 48, originalPrice: 52, delivery: "10 min" },
      { platform: "Blinkit", price: 45, originalPrice: 50, delivery: "8 min" },
      { platform: "BigBasket", price: 46, originalPrice: 50, delivery: "30 min" }
    ]
  },
  {
    id: 2,
    name: "Coca Cola 750ml",
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop",
    prices: [
      { platform: "Zepto", price: 42, originalPrice: 45, delivery: "10 min" },
      { platform: "Blinkit", price: 40, originalPrice: 45, delivery: "8 min" },
      { platform: "Amazon", price: 43, originalPrice: 45, delivery: "1 day" }
    ]
  },
  {
    id: 3,
    name: "Mother Dairy Milk 1L",
    category: "Dairy",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=300&fit=crop",
    prices: [
      { platform: "Zepto", price: 66, originalPrice: 70, delivery: "10 min" },
      { platform: "Blinkit", price: 63, originalPrice: 70, delivery: "8 min" },
      { platform: "BigBasket", price: 65, originalPrice: 70, delivery: "30 min" }
    ]
  },
  {
    id: 4,
    name: "Lays Classic 50g",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=300&fit=crop",
    prices: [
      { platform: "Zepto", price: 20, originalPrice: 25, delivery: "10 min" },
      { platform: "Blinkit", price: 18, originalPrice: 25, delivery: "8 min" },
      { platform: "Flipkart", price: 22, originalPrice: 25, delivery: "2 days" }
    ]
  },
  {
    id: 5,
    name: "Amul Butter 100g",
    category: "Dairy",
    image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&h=300&fit=crop",
    prices: [
      { platform: "Zepto", price: 56, originalPrice: 60, delivery: "10 min" },
      { platform: "Blinkit", price: 54, originalPrice: 60, delivery: "8 min" },
      { platform: "BigBasket", price: 55, originalPrice: 60, delivery: "30 min" }
    ]
  }
];

export const mockDeals = [
  {
    id: 1,
    title: "20% OFF on Dairy Products",
    platform: "Blinkit",
    discount: "20%",
    validUntil: "Today",
    image: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    title: "Buy 2 Get 1 Free on Snacks",
    platform: "Zepto",
    discount: "BOGO",
    validUntil: "2 days",
    image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&h=300&fit=crop"
  },
  {
    id: 3,
    title: "Flat ₹100 OFF on ₹500",
    platform: "Amazon",
    discount: "₹100",
    validUntil: "This Week",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&h=300&fit=crop"
  },
  {
    id: 4,
    title: "Free Delivery on Orders Above ₹199",
    platform: "BigBasket",
    discount: "Free Delivery",
    validUntil: "Today",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop"
  }
];

export const mockSuggestions = [
  "Milk & Bread",
  "Snacks under ₹100",
  "Dairy Products",
  "Cold Drinks",
  "Best offers today"
];

export const getBestPrice = (product) => {
  // const prices = product.prices.sort((a, b) => a.price - b.price);
  const prices = [...product.prices].sort((a, b) => a.price - b.price);
  return prices[0];
};

export const getSavings = (product) => {
  // const prices = product.prices.sort((a, b) => a.price - b.price);
  const prices = [...product.prices].sort((a, b) => a.price - b.price);
  const best = prices[0];
  const highest = prices[prices.length - 1];
  const saving = highest.price - best.price;
  const percentage = ((saving / highest.price) * 100).toFixed(0);
  return { saving, percentage, platform: best.platform };
};
