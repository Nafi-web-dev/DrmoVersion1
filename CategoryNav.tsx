import { CATEGORIES } from './data';
import { motion } from 'motion/react';

export default function CategoryNav() {
  return (
    <div className="w-full bg-white border-b border-border sticky top-[72px] lg:top-[104px] z-40 overflow-hidden">
      <div className="max-container">
        <div className="flex items-center overflow-x-auto no-scrollbar py-4 space-x-4 whitespace-nowrap">
          <div className="category-pill bg-accent !text-white border-none">ALL CATEGORIES</div>
          {CATEGORIES.map((category) => (
            <motion.a
              key={category.id}
              href={`#${category.name}`}
              whileTap={{ scale: 0.95 }}
              className="category-pill"
            >
              {category.name.toUpperCase()}
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
}
