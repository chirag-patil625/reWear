import React from 'react';
import { ProductCard } from './ProductCard';
import { Product } from '../../context/AppContext';

interface ProductGridProps {
  products: Product[];
  title?: string;
  showViewAll?: boolean;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ 
  products, 
  title = "Products",
  showViewAll = false
}) => {
  if (products.length === 0) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">{title}</h3>
            <p className="text-gray-600">No products found matching your criteria.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">{title}</h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Handpicked pieces that combine style, quality, and sustainability.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
        
        {showViewAll && (
          <div className="text-center mt-12">
            <button className="bg-white text-gray-900 border-2 border-gray-900 px-8 py-3 rounded-lg hover:bg-gray-900 hover:text-white transition-all duration-200">
              View All Items
            </button>
          </div>
        )}
      </div>
    </section>
  );
};