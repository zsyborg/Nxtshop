import React from 'react';
import { TrendingDown, Clock } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { getBestPrice, getSavings } from '../lib/mock';
import { PiMagnifyingGlass } from 'react-icons/pi';
import { useDispatch } from 'react-redux';
import { addToCart } from "../redux/features/cartSlice";



const ComparisonCard = ({ product, onCompare }) => {
  const bestPrice = getBestPrice(product);
  const savings = getSavings(product);


  const dispatch = useDispatch()
  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
  };



  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 border-2 border-gray-100 hover:border-[#FBC02D]">
      <div className="relative h-40 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {/* {savings.saving > 0 && (
          <div className="absolute top-2 right-2 bg-[#FBC02D] text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
            <TrendingDown className="w-4 h-4" />
            Save ₹{savings.saving}
          </div>
        )} */}
      </div>
      <CardContent className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-lg text-gray-900">{product.name}</h3>
          <p className="text-sm text-gray-500">{product.category}</p>
        </div>

        <div className="space-y-2">
          {product.prices.map((price, index) => (
            // ${
            //     price.platform === bestPrice.platform
            //       ? 'bg-green-50 border border-green-200'
            //       : 'bg-gray-50'
            //   }
            <div
              key={index}
              className={`flex items-center bg-gray-100 justify-between p-2 rounded-lg `}
            >
              <div className="flex items-center gap-2">
                <span className="font-medium text-sm">{price.platform}</span>
                {price.platform === bestPrice.platform && (
                  <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full">Best</span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg">₹{price.price}</span>
                {price.originalPrice > price.price && (
                  <span className="text-xs text-gray-400 line-through">₹{price.originalPrice}</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* {savings.saving > 0 && (
          <div className="bg-[#FFF9C4] p-3 rounded-lg">
            <p className="text-sm font-medium text-gray-900">
              You Save ₹{savings.saving} ({savings.percentage}%) via {savings.platform}
            </p>
          </div>
        )} */}

        <Button
          variant="outline"
          className="w-full bg-amber-300 hover:bg-amber-600 hover:text-white text-gray-800 rounded-xl h-12 font-semibold cursor-pointer" onClick={() => handleAddToCart(product)}>
          <PiMagnifyingGlass className="h-5 w-5" />
          Add To Cart</Button>
        {/* <Button
          onClick={() => onCompare && onCompare(product)}
          className="w-full bg-[#212121] hover:bg-[#424242] text-white rounded-xl h-12 font-semibold"
        >
          Compare More
        </Button> */}
      </CardContent>
    </Card>
  );
};

export default ComparisonCard;
