import { motion } from 'motion/react';
import { CheckCircle2, ShoppingBag, ArrowRight, Package, Calendar, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function OrderSuccess() {
  const orderId = 'ARJO-' + Math.random().toString(36).substr(2, 9).toUpperCase();
  const date = new Date().toLocaleDateString('en-GB', { 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric' 
  });

  return (
    <main className="pt-32 pb-20 bg-neutral-50 min-h-screen flex items-center">
      <div className="max-container max-w-2xl w-full">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-3xl border border-neutral-100 shadow-2xl text-center space-y-8"
        >
          <div className="flex justify-center">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 10, stiffness: 100, delay: 0.2 }}
              className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center text-green-500"
            >
              <CheckCircle2 size={48} />
            </motion.div>
          </div>

          <div>
            <h1 className="text-4xl font-black text-ink uppercase tracking-tighter mb-4">
              Order Confirmed!
            </h1>
            <p className="text-neutral-500 font-medium">
              Thank you for your order. We've received your request and our team will contact you soon for confirmation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-neutral-50 p-6 rounded-2xl border border-neutral-100 text-left">
              <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest block mb-2">Order ID</span>
              <span className="text-lg font-black text-ink">{orderId}</span>
            </div>
            <div className="bg-neutral-50 p-6 rounded-2xl border border-neutral-100 text-left">
              <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest block mb-2">Date</span>
              <span className="text-lg font-black text-ink">{date}</span>
            </div>
          </div>

          <div className="space-y-4 pt-6">
            <div className="flex items-center gap-4 text-left p-4 bg-accent/5 rounded-2xl border border-accent/10">
              <Package size={24} className="text-accent shrink-0" />
              <p className="text-sm font-bold text-ink">Your order will be delivered within 2-5 working days.</p>
            </div>
            <div className="flex items-center gap-4 text-left p-4 bg-accent/5 rounded-2xl border border-accent/10">
              <Phone size={24} className="text-accent shrink-0" />
              <p className="text-sm font-bold text-ink">We will call you at your provided number to verify the order.</p>
            </div>
          </div>

          <div className="pt-10 flex flex-col sm:flex-row gap-4">
            <Link 
              to="/" 
              className="flex-grow bg-accent text-white py-5 rounded-full font-black uppercase text-sm tracking-widest hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <ShoppingBag size={18} />
              Continue Shopping
            </Link>
            <button className="sm:px-10 py-5 bg-ink text-white rounded-full font-black uppercase text-sm tracking-widest hover:bg-neutral-800 transition-all">
              Track Order
            </button>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
