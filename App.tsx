import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Hero from './Hero';
import CategoryNav from './CategoryNav';
import ProductGrid from './ProductGrid';
import CategoryShowcase from './CategoryShowcase';
import ProductDetail from './ProductDetail';
import Checkout from './Checkout';
import OrderSuccess from './OrderSuccess';
import { PRODUCTS } from './data';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { CartProvider } from './CartContext';

function Home() {
  const newArrivals = PRODUCTS.filter(p => p.isNew || p.category === 'New Arrivals');
  const bestSellers = PRODUCTS.filter(p => p.rating >= 4.7);

  return (
    <>
      <CategoryNav />
      <main className="flex-grow pt-[104px] lg:pt-[104px]">
        {/* Bento Hero Section */}
        <section className="max-container py-6 h-auto lg:h-[400px] grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2">
            <Hero 
              title="UP TO 60% OFF<br/>GADGETS"
              subtitle="SUMMER SALE"
              image="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=1000"
              ctaText="Shop Now"
            />
          </div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-neutral-100 rounded-xl p-8 flex flex-col justify-between border border-neutral-200"
          >
            <div className="text-[10px] font-bold text-accent tracking-widest uppercase mb-4">Season Favorite</div>
            <div>
              <h3 className="text-2xl font-bold leading-tight uppercase tracking-tight">Premium Leather Goods</h3>
              <p className="text-sm text-neutral-500 mt-2">Handcrafted for durability and style.</p>
            </div>
            <div className="mt-8 flex justify-end">
              <img 
                src="https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&q=80&w=200" 
                className="w-32 mix-blend-multiply transition-transform hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </section>

        {/* Featured Section 1: Product Grid */}
        <ProductGrid title="Trending Products" products={newArrivals} />

        {/* Categories Showcase */}
        <CategoryShowcase />

        {/* Featured Section 2: Best Sellers */}
        <ProductGrid title="Best Sellers" products={bestSellers} />
      </main>
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="flex flex-col min-h-screen bg-white">
          <Header />
          
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-success" element={<OrderSuccess />} />
          </Routes>

          <Footer />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}

