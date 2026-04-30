import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  title: string;
  subtitle?: string;
  image: string;
  ctaText?: string;
  overlayColor?: string;
  isLight?: boolean;
}

export default function Hero({ 
  title, 
  subtitle, 
  image, 
  ctaText = "Shop Now", 
  overlayColor = "rgba(0,0,0,0.3)",
}: HeroProps) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl flex flex-col justify-center p-10 text-white min-h-[280px]">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-10000 hover:scale-110"
        style={{ 
          backgroundImage: `linear-gradient(${overlayColor}, ${overlayColor}), url(${image})`,
        }}
      />
      
      {/* Content */}
      <div className="relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {subtitle && (
            <span className="inline-block bg-accent px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider mb-4">
              {subtitle}
            </span>
          )}
          <h2 className="text-3xl lg:text-4xl font-black leading-tight mb-6 uppercase">
            <span dangerouslySetInnerHTML={{ __html: title.replace('\n', '<br/>') }} />
          </h2>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-ink px-8 py-3 rounded-full font-bold text-xs uppercase transition-all hover:bg-accent hover:text-white"
          >
            {ctaText}
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
