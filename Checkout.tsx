import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { PRODUCTS, Product } from './data';
import { motion } from 'motion/react';
import { ShoppingBag, ChevronLeft, Truck, ShieldCheck, MapPin, Phone, User, CreditCard } from 'lucide-react';
import { useCart } from './CartContext';

export default function Checkout() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { cart, totalPrice, clearCart } = useCart();
  const productId = searchParams.get('productId');
  
  // If coming directly from "Order Now" on a product page, we might just be ordering that one item
  const [checkoutProduct, setCheckoutProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: 'Dhaka',
    paymentMethod: 'Cash on Delivery'
  });

  useEffect(() => {
    if (productId) {
      const p = PRODUCTS.find(item => item.id === productId);
      if (p) setCheckoutProduct(p);
    }
  }, [productId]);

  const finalTotal = checkoutProduct ? checkoutProduct.price : totalPrice;
  const deliveryCharge = formData.city === 'Dhaka' ? 60 : 120;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would send this to your backend/Firebase here
    console.log('Order Submitted:', { 
      customer: formData, 
      items: checkoutProduct ? [checkoutProduct] : cart,
      total: finalTotal + deliveryCharge 
    });
    
    // Clear cart if they were ordering from cart
    if (!checkoutProduct) clearCart();
    
    // Redirect to success page
    navigate('/order-success');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <main className="pt-24 lg:pt-32 pb-20 bg-neutral-50 min-h-screen">
      <div className="max-container">
        <div className="mb-8">
          <Link to="/" className="flex items-center text-sm font-bold text-gray-500 hover:text-accent transition-colors uppercase tracking-widest">
            <ChevronLeft size={16} className="mr-1" /> Back to Shopping
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-8 rounded-2xl border border-neutral-100 shadow-sm"
            >
              <h2 className="text-2xl font-black text-ink uppercase tracking-tighter mb-8 flex items-center gap-3">
                <Truck className="text-accent" />
                Delivery Information
              </h2>

              <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 flex items-center gap-2">
                      <User size={14} /> Full Name
                    </label>
                    <input 
                      required
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      className="w-full bg-neutral-50 border-none px-4 py-3 rounded-xl focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 flex items-center gap-2">
                      <Phone size={14} /> Phone Number
                    </label>
                    <input 
                      required
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. 017xxxxxxxx"
                      className="w-full bg-neutral-50 border-none px-4 py-3 rounded-xl focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400 flex items-center gap-2">
                    <MapPin size={14} /> Full Delivery Address
                  </label>
                  <textarea 
                    required
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="House no, Street, Area details..."
                    className="w-full bg-neutral-50 border-none px-4 py-3 rounded-xl focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                  ></textarea>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-400">City / District</label>
                    <select 
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full bg-neutral-50 border-none px-4 py-3 rounded-xl focus:ring-2 focus:ring-accent/20 outline-none transition-all appearance-none"
                    >
                      <option value="Dhaka">Dhaka</option>
                      <option value="Outside Dhaka">Outside Dhaka</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 flex items-center gap-2">
                      <CreditCard size={14} /> Payment Method
                    </label>
                    <div className="w-full bg-accent text-white px-4 py-3 rounded-xl font-bold text-sm text-center cursor-default flex items-center justify-center gap-2">
                      <ShieldCheck size={16} /> Cash on Delivery
                    </div>
                  </div>
                </div>
              </form>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-neutral-100 flex items-center gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent">
                  <Truck size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase">Fast Shipping</h4>
                  <p className="text-xs text-gray-500">2-3 Days in Dhaka, 3-5 Outside</p>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-neutral-100 flex items-center gap-4">
                <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase">SECURE ORDER</h4>
                  <p className="text-xs text-gray-500">100% Genuine Products</p>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-8 rounded-2xl border border-neutral-100 shadow-sm sticky top-32"
            >
              <h2 className="text-xl font-black text-ink uppercase tracking-tighter mb-6 flex items-center gap-3 border-b border-neutral-100 pb-4">
                <ShoppingBag className="text-accent" />
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                {checkoutProduct ? (
                  <div className="flex gap-4 items-center">
                    <div className="w-16 h-16 bg-neutral-50 rounded-lg overflow-hidden border border-neutral-100 shrink-0">
                      <img src={checkoutProduct.imageUrl} className="w-full h-full object-cover mix-blend-multiply" alt="" />
                    </div>
                    <div className="flex-grow min-w-0">
                      <h4 className="text-sm font-bold text-ink truncate uppercase tracking-tight">{checkoutProduct.name}</h4>
                      <p className="text-xs text-gray-400 font-bold">৳{checkoutProduct.price.toLocaleString()} x 1</p>
                    </div>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex gap-4 items-center">
                      <div className="w-16 h-16 bg-neutral-50 rounded-lg overflow-hidden border border-neutral-100 shrink-0">
                        <img src={item.imageUrl} className="w-full h-full object-cover mix-blend-multiply" alt="" />
                      </div>
                      <div className="flex-grow min-w-0">
                        <h4 className="text-sm font-bold text-ink truncate uppercase tracking-tight">{item.name}</h4>
                        <p className="text-xs text-gray-400 font-bold">৳{item.price.toLocaleString()} x {item.quantity}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="space-y-3 pt-6 border-t border-neutral-100 mb-8">
                <div className="flex justify-between text-sm font-bold">
                  <span className="text-gray-400">SUBTOTAL</span>
                  <span>৳{finalTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm font-bold">
                  <span className="text-gray-400">DELIVERY FEE</span>
                  <span>৳{deliveryCharge.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xl font-black pt-4 border-t border-neutral-100 text-accent">
                  <span>TOTAL</span>
                  <span>৳{(finalTotal + deliveryCharge).toLocaleString()}</span>
                </div>
              </div>

              <button 
                form="checkout-form"
                type="submit"
                className="w-full bg-accent text-white py-5 rounded-full font-black uppercase text-sm tracking-widest hover:brightness-110 active:scale-[0.98] transition-all shadow-xl shadow-accent/20"
              >
                Confirm Order
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}
