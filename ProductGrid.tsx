import ProductCard from './ProductCard';
import type { Product } from './data';
import { ArrowRight } from 'lucide-react';

interface ProductGridProps {
  title: string;
  products: Product[];
  limit?: number;
}

export default function ProductGrid({ title, products, limit = 8 }: ProductGridProps) {
  const displayedProducts = products.slice(0, limit);

  return (
    <section className="py-16 bg-white">
      <div className="max-container">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-ink">{title}</h2>
            <div className="h-1 w-12 bg-accent mt-2"></div>
          </div>
          <a href="#" className="flex items-center text-sm font-bold text-ink hover:text-accent transition-colors uppercase group">
            View All <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
