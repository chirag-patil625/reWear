import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Header } from './components/Layout/Header'; // Use the existing Header component
import { Home } from './pages/Home';
import { CategoryPage } from './pages/CategoryPage';
import { ProductDetail } from './pages/ProductDetail';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Cart } from './pages/Cart';
import { LikedProductsPage } from './pages/LikedProductsPage'; // Import the LikedProductsPage
import { Checkout } from './pages/Checkout'; // Import the Checkout page
import { OrderSuccess } from './pages/OrderSuccess'; // Import the OrderSuccess page
import { AddProduct } from './pages/AddProduct'; // Import the AddProduct page
import AddProducts from './pages/AddProducts';

function App() {
  return (
    <AppProvider>
      <Router>
        <Header onCartClick={() => {}} /> {/* Use the existing Header */}
        <main className="py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/women" element={<CategoryPage category="women" />} />
            <Route path="/men" element={<CategoryPage category="men" />} />
            <Route path="/accessories" element={<CategoryPage category="accessories" />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/liked" element={<LikedProductsPage />} /> {/* Add route for Liked Products Page */}
            <Route path="/checkout" element={<Checkout />} /> {/* Add route for Checkout */}
            <Route path="/order-success" element={<OrderSuccess />} /> {/* Add route for Order Success */}
            <Route path="/add-product" element={<AddProduct />} /> {/* Add route for Add Product page */}
            <Route path="/add-products" element={<AddProducts />} /> {/* Add route for Add Products page */}
          </Routes>
        </main>
      </Router>
    </AppProvider>
  );
}

export default App;