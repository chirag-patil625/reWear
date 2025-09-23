import React, { useState } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { Cart } from '../Cart/Cart';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header onCartClick={() => setIsCartOpen(true)} />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
    </div>
  );
};