import React from 'react';
import { LikedProducts } from '../components/Liked/LikedProducts';

export const LikedProductsPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <LikedProducts />
    </div>
  );
};
