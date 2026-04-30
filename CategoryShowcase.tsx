import { SHOWCASE_CATEGORIES } from './data';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function CategoryShowcase() {
  return (
    <section className="py-16 bg-muted">
      <div className="max-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-ink">Shop by Category</h2>
          <p className="text-gray-500 mt-2">Explore our wide range of premium collections</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SHOWCASE_CATEGORIES.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group overflow-hidden bg-white shadow-sm"
            >
              <div className="aspect-square relative overflow-hidden rounded-xl">
                <img 
                  src={category.imageUrl} 
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
              </div>

              <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                <span className="text-[10px] font-bold text-accent uppercase tracking-widest mb-1">{category.count}</span>
                <h3 className="text-2xl font-bold mb-4 uppercase tracking-tighter">{category.name}</h3>
                <motion.button 
                  whileHover={{ x: 5 }}
                  className="flex items-center text-[10px] font-black uppercase tracking-wider"
                >
                  Explore Now <ArrowRight size={14} className="ml-2" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
