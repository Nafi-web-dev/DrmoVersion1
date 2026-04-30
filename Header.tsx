import { Search, ShoppingBag, User, Menu, X, Phone, Mail } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { useCart } from './CartContext';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { cartCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="w-full fixed top-0 z-50 transition-all duration-300">
      {/* Top bar - Row 1 */}
      <div className={`bg-ink text-white py-2 text-[11px] font-medium tracking-wider transition-all ${isScrolled ? 'h-0 py-0 overflow-hidden opacity-0' : 'h-[32px] opacity-100'}`}>
        <div className="max-container h-full flex justify-between items-center px-10">
          <span>FREE SHIPPING ON ALL ORDERS OVER $100</span>
          <div className="flex items-center space-x-4">
            <span className="cursor-pointer hover:text-accent">TRACK ORDER</span>
            <span className="cursor-pointer hover:text-accent">SUPPORT</span>
          </div>
        </div>
      </div>

      {/* Main navigation - Row 2 */}
      <div className={`bg-white border-b border-[#EEE] transition-all duration-300 ${isScrolled ? 'h-[64px] shadow-sm' : 'h-[72px]'}`}>
        <div className="max-container h-full flex items-center px-10">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 cursor-pointer pr-10">
            <h1 className="text-2xl font-black tracking-tighter text-accent">
              ARJOBD.
            </h1>
          </Link>

          {/* Search Bar - Bento style */}
          <div className="flex-grow max-w-[500px] relative hidden md:block">
            <input 
              type="text" 
              placeholder="Search products..." 
              className="w-full bg-[#F3F4F6] border-none py-2.5 px-4 rounded-[6px] text-[13px] outline-none focus:ring-1 focus:ring-accent/20 transition-all"
            />
            <Search size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>

          {/* Right Icons/Links */}
          <div className="ml-auto flex items-center space-x-6 font-bold text-sm">
            <button className="text-ink hover:text-accent transition-colors hidden lg:block">LOGIN</button>
            <button className="text-ink hover:text-accent transition-colors relative flex items-center">
              <span>CART</span>
              <span className="ml-1.5 bg-accent text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">{cartCount}</span>
            </button>
            <button 
              className="lg:hidden text-ink hover:text-accent transition-colors"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-white z-[60] lg:hidden"
          >
            <div className="p-6">
              <div className="flex justify-between items-center mb-10">
                <h1 className="text-2xl font-bold tracking-tighter">ARJO<span className="text-accent">BD</span></h1>
                <button onClick={() => setIsMobileMenuOpen(false)}>
                  <X size={28} />
                </button>
              </div>
              <nav className="flex flex-col space-y-6">
                <a href="#" className="text-xl font-medium hover:text-accent">Home</a>
                <a href="#" className="text-xl font-medium hover:text-accent">Shop</a>
                <a href="#" className="text-xl font-medium hover:text-accent">New Arrivals</a>
                <a href="#" className="text-xl font-medium hover:text-accent">Categories</a>
                <a href="#" className="text-xl font-medium hover:text-accent">About Us</a>
                <a href="#" className="text-xl font-medium hover:text-accent">Contact</a>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
