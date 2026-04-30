import { Star, Heart, Eye } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import type { Product } from './data';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="product-box flex flex-col h-full"
    >
      <Link to={`/product/${product.id}`} className="block flex-grow">
        <div className="relative h-48 bg-neutral-50 rounded-bento-md mb-4 flex items-center justify-center overflow-hidden">
          {/* Badges */}
          <div className="absolute top-2 left-2 z-10">
            {(product.isNew || discount > 0) && !product.isSoldOut && (
              <span className="bg-accent text-white text-[9px] font-bold px-2 py-0.5 rounded-sm uppercase">
                {product.isNew ? 'NEW' : 'HOT'}
              </span>
            )}
            {product.isSoldOut && (
              <span className="bg-neutral-400 text-white text-[9px] font-bold px-2 py-0.5 rounded-sm uppercase">Sold Out</span>
            )}
          </div>

          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-full object-cover mix-blend-multiply transition-transform duration-500 hover:scale-110"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="space-y-1">
          <div className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">
            {product.category}
          </div>
          
          <h3 className="text-sm font-bold text-ink truncate hover:text-accent transition-colors">
            {product.name}
          </h3>
          
          <div className="flex text-orange-400 text-[10px] my-1">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={10} 
                fill={i < Math.floor(product.rating) ? "currentColor" : "none"} 
                className={i < Math.floor(product.rating) ? "" : "text-neutral-200"}
              />
            ))}
          </div>
          
          <div className="text-accent font-black text-lg">
            ৳{product.price.toLocaleString()}
          </div>
        </div>
      </Link>
      
      {/* Optional: Add a small quick action button that doesn't trigger the Link if we stopped propagation, 
          but for now let's keep it simple and make the whole card a link. 
      */}
    </motion.div>
  );
}
