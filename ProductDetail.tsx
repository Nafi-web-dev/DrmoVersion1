import { useParams, Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from './data';
import { Star, ChevronLeft, ShoppingCart, ShieldCheck, Truck, RefreshCcw, CheckCircle2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';
import { useCart } from './CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find(p => p.id === id);
  const { addToCart } = useCart();
  
  const [selectedSize, setSelectedSize] = useState('M');
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMsg, setNotificationMsg] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!product) {
    return (
      <div className="max-container py-20 text-center">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <Link to="/" className="text-accent hover:underline mt-4 inline-block">Return to Home</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    setNotificationMsg('Added to bag successfully!');
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const handleOrderNow = () => {
    navigate(`/checkout?productId=${product.id}`);
  };

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  return (
    <main className="pt-24 lg:pt-32 pb-20 overflow-x-hidden">
      {/* Toast Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-10 left-1/2 z-[100] bg-ink text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 min-w-[300px]"
          >
            <CheckCircle2 className="text-accent" size={24} />
            <span className="font-bold uppercase tracking-wider text-sm">{notificationMsg}</span>
            <button onClick={() => setShowNotification(false)} className="ml-auto text-gray-400 hover:text-white">
              <X size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-container">
        {/* Breadcrumbs */}
        <div className="mb-8">
          <Link to="/" className="flex items-center text-sm font-medium text-gray-500 hover:text-accent transition-colors">
            <ChevronLeft size={16} className="mr-1" /> Back to Shop
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image - Bento Style Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-neutral-50 rounded-2xl overflow-hidden border border-neutral-100 flex items-center justify-center p-8 aspect-square lg:aspect-auto lg:h-[600px]"
          >
            <img 
              src={product.imageUrl} 
              alt={product.name} 
              className="w-full h-full object-contain mix-blend-multiply"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-6">
              <span className="text-xs font-bold text-accent uppercase tracking-[2px]">{product.category}</span>
              <h1 className="text-4xl font-black text-ink uppercase tracking-tighter mt-2 leading-none">
                {product.name}
              </h1>
              
              <div className="flex items-center mt-4 space-x-4">
                <div className="flex text-orange-400">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={16} 
                      fill={i < Math.floor(product.rating) ? "currentColor" : "none"} 
                      className={i < Math.floor(product.rating) ? "" : "text-neutral-200"}
                    />
                  ))}
                  <span className="ml-2 text-sm text-gray-500 font-bold">({product.reviews} Reviews)</span>
                </div>
                {product.isNew && (
                  <span className="bg-ink text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wider">New Arrival</span>
                )}
              </div>
            </div>

            <div className="mb-8 p-6 bg-neutral-50 rounded-xl border border-neutral-100">
              <div className="flex items-baseline space-x-3 mb-2">
                <span className="text-4xl font-black text-accent tracking-tighter">৳{product.price.toLocaleString()}</span>
                {product.originalPrice && (
                  <span className="text-lg text-gray-400 line-through font-medium">৳{product.originalPrice.toLocaleString()}</span>
                )}
                {discount > 0 && (
                  <span className="bg-accent text-white text-xs font-black px-2 py-0.5 rounded-full uppercase ml-2">SAVE {discount}%</span>
                )}
              </div>
              <p className="text-xs text-green-600 font-bold flex items-center gap-1 uppercase">
                <ShieldCheck size={12} /> In Stock & Ready to Ship
              </p>
            </div>

            {/* Selection/Order Controls */}
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-bold text-ink uppercase tracking-widest mb-4">Select Size</h4>
                <div className="flex flex-wrap gap-3">
                  {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
                    <button 
                      key={size} 
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 border-2 rounded-lg flex items-center justify-center font-bold text-sm transition-all ${selectedSize === size ? 'border-accent text-accent bg-accent/5' : 'border-neutral-100 hover:border-accent hover:text-accent'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button 
                  onClick={handleOrderNow}
                  className="flex-grow bg-accent text-white py-5 rounded-full font-black uppercase text-sm tracking-widest hover:brightness-110 active:scale-[0.98] transition-all shadow-lg shadow-accent/20 flex items-center justify-center gap-2"
                >
                  <ShoppingCart size={18} />
                  Order Now
                </button>
                <button 
                  onClick={handleAddToCart}
                  className="sm:px-10 py-5 bg-ink text-white rounded-full font-black uppercase text-sm tracking-widest hover:bg-neutral-800 transition-all font-bold"
                >
                  Add to Cart
                </button>
              </div>
            </div>

            {/* Features/Trust Badges */}
            <div className="mt-12 grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center text-center p-4 bg-neutral-50 rounded-lg border border-neutral-100">
                <Truck size={24} className="text-accent mb-2" />
                <span className="text-[10px] font-bold uppercase leading-tight">Fast Delivery</span>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-neutral-50 rounded-lg border border-neutral-100">
                <RefreshCcw size={24} className="text-accent mb-2" />
                <span className="text-[10px] font-bold uppercase leading-tight">7 Days Return</span>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-neutral-50 rounded-lg border border-neutral-100">
                <ShieldCheck size={24} className="text-accent mb-2" />
                <span className="text-[10px] font-bold uppercase leading-tight">100% Original</span>
              </div>
            </div>
            
            <div className="mt-10 border-t border-neutral-100 pt-10">
              <h3 className="text-lg font-bold mb-4 uppercase tracking-tighter">Product Description</h3>
              <p className="text-neutral-500 text-sm leading-relaxed">
                Experience premium quality with our {product.name}. Carefully crafted from sustainably sourced materials, this piece offers unmatched comfort and durability. Perfect for any occasion, it features a modern silhouette that complements the contemporary lifestyle. 
              </p>
              <ul className="list-disc list-inside mt-4 text-sm text-neutral-500 space-y-2">
                <li>Premium breathable fabric</li>
                <li>Sustainable materials</li>
                <li>Reinforced stitching for durability</li>
                <li>Machine washable</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
