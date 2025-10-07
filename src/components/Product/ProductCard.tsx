import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../context/AppContext';
import { useAppContext } from '../../context/AppContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const { state, dispatch } = useAppContext();
  const isLiked = state.likedItems.some((item) => item.id === product.id); // Check if the product is liked

  const conditionColors = {
    'Excellent': 'bg-green-100/90 text-green-800',
    'Very Good': 'bg-blue-100/90 text-blue-800',
    'Good': 'bg-yellow-100/90 text-yellow-800',
    'Fair': 'bg-red-100/90 text-red-800'
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch({ 
      type: 'ADD_TO_CART', 
      payload: { product, size: selectedSize } 
    });
  };

  const handleSizeSelect = (e: React.MouseEvent, size: string) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedSize(size);
  };

  const handleLikeToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch({ type: 'TOGGLE_LIKE', payload: product }); // Dispatch the product to toggle like
  };

  // Add a utility function to convert prices to INR
  const convertToINR = (priceInUSD: number) => Math.round(priceInUSD * 83); // Example conversion rate

  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="bg-white rounded-lg sm:rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100 hover:border-gray-200">
        <div className="relative overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-32 sm:h-48 lg:h-56 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Heart/Wishlist Button */}
          <button
            onClick={handleLikeToggle}
            className="absolute top-2 right-2 p-1.5 sm:p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-all duration-200 shadow-sm"
            aria-label={isLiked ? 'Unlike product' : 'Like product'}
            title={isLiked ? 'Unlike product' : 'Like product'}
          >
            <svg 
              className={`w-3 h-3 sm:w-4 sm:h-4 transition-colors ${
                isLiked ? 'fill-red-500 text-red-500' : 'text-gray-600 hover:text-red-500'
              }`} 
              fill={isLiked ? 'currentColor' : 'none'} 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
          
          {/* Condition Badge */}
          <div className="absolute top-2 left-2">
            <span className={`px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${conditionColors[product.condition]}`}>
              {product.condition}
            </span>
          </div>

          {/* Discount Badge */}
          {product.originalPrice && (
            <div className="absolute top-8 sm:top-10 left-2">
              <span className="bg-red-500/90 text-white text-xs font-bold px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full">
                {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
              </span>
            </div>
          )}
        </div>
        
        <div className="p-2 sm:p-4">
          <div className="mb-2 sm:mb-3">
            {product.brand && (
              <p className="text-xs sm:text-sm text-gray-500 font-medium mb-1">{product.brand}</p>
            )}
            <h3 className="font-medium sm:font-semibold text-gray-900 line-clamp-2 text-sm sm:text-base group-hover:text-amber-700 transition-colors leading-tight">
              {product.name}
            </h3>
          </div>
          
          {/* Description - Hidden on mobile to save space */}
          <p className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3 line-clamp-2 hidden sm:block">{product.description}</p>
          
          <div className="flex items-center justify-between mb-2 sm:mb-3">
            <div className="flex items-center space-x-1 sm:space-x-2">
              <span className="text-base sm:text-lg font-bold text-gray-900">₹{convertToINR(product.price)}</span>
              {product.originalPrice && (
                <span className="text-xs sm:text-sm text-gray-500 line-through">
                  ₹{convertToINR(product.originalPrice)}
                </span>
              )}
            </div>
          </div>
          
          {/* Size Selector - Compact for mobile */}
          <div className="mb-3 hidden sm:block">
            <p className="text-xs text-gray-500 mb-2">Size:</p>
            <div className="flex flex-wrap gap-1">
              {product.sizes.slice(0, 4).map((size) => (
                <button
                  key={size}
                  onClick={(e) => handleSizeSelect(e, size)}
                  className={`px-2 py-1 text-xs font-medium rounded-md transition-colors duration-200 ${
                    selectedSize === size
                      ? 'bg-gray-900 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {size}
                </button>
              ))}
              {product.sizes.length > 4 && (
                <span className="px-2 py-1 text-xs text-gray-500">+{product.sizes.length - 4}</span>
              )}
            </div>
          </div>
          
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="w-full bg-white border border-gray-300 text-gray-900 py-2 sm:py-2.5 px-2 sm:px-4 rounded-lg hover:bg-gray-50 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed transition-all duration-200 font-medium sm:font-semibold text-xs sm:text-sm shadow-sm hover:shadow-md"
          >
            {product.inStock ? 'ADD TO CART' : 'OUT OF STOCK'}
          </button>
        </div>
      </div>
    </Link>
  );
};