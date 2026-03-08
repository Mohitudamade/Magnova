import { motion } from 'motion/react';
import { Star, Heart, ArrowRight, Truck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Badge } from './UI';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  tag?: string;
  description: string;
  onQuickAdd?: () => void;
  key?: string | number;
}

export const ProductCard = ({ id, name, price, image, tag, description }: ProductCardProps) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -12 }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      className="group bg-white rounded-[2.5rem] border border-zinc-100 shadow-soft hover:shadow-premium transition-all duration-500 overflow-hidden flex flex-col text-center"
    >
      {/* Image Container */}
      <div 
        onClick={() => navigate(`/product/${id}`)}
        className="relative aspect-square overflow-hidden bg-zinc-50 block cursor-pointer"
      >
        <motion.img 
          src={image} 
          alt={name} 
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
        
        {tag && (
          <div className="absolute top-4 left-4">
            <Badge variant="primary" className="shadow-sm text-[10px]">{tag}</Badge>
          </div>
        )}

        <button 
          onClick={(e) => {
            e.stopPropagation();
          }}
          className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-md rounded-xl flex items-center justify-center text-zinc-400 hover:text-red-500 hover:bg-white transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 shadow-sm"
        >
          <Heart size={18} />
        </button>
      </div>

      {/* Content */}
      <div className="p-8 flex-1 flex flex-col items-center">
        <h3 className="text-xl font-display font-bold text-brand-primary mb-1 group-hover:text-brand-primary/80 transition-colors">{name}</h3>
        <p className="text-[11px] text-zinc-400 font-semibold tracking-wide mb-2">
  {name === "Mini Square Magnet" && "3×3 inch"}
  {name === "Classic Square Magnet" && "4×4 inch"}
</p>
        <div className="flex items-center gap-3 mb-2">
          <span className="text-zinc-400 line-through text-sm">₹{Math.round(price * 1.5)}</span>
          <span className="text-2xl font-display font-bold text-brand-primary">₹{price}</span>
          <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-md uppercase tracking-wider">Special Price</span>
        </div>
        
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1 text-brand-primary">
            {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
            <span className="text-zinc-400 text-[10px] font-bold ml-1 uppercase tracking-widest">4.9</span>
          </div>
          <span className="w-1 h-1 bg-zinc-200 rounded-full" />
          <div className="flex items-center gap-1 text-emerald-500 text-[8px] font-bold uppercase tracking-widest">
            <Truck size={10} />
            Fast Delivery
          </div>
        </div>

        <p className="text-zinc-500 font-light text-sm mb-6 line-clamp-2 leading-relaxed">{description}</p>
        
        <button 
          onClick={() => navigate(`/product/${id}`)}
          className="w-full mt-auto py-4 bg-brand-primary text-white rounded-2xl font-bold uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 hover:bg-brand-button-hover transition-all"
        >
          Quick Customize <ArrowRight size={16} />
        </button>
      </div>
    </motion.div>
  );
};

export const FeaturedProducts = () => {
  const products = [
    {
      id: 'magnet-4x4',
      name: 'Classic Square Magnet',
      price: 149,
      image: 'https://lh3.googleusercontent.com/d/1mV1g9vdqJ8kE1Ywkw14YnuPGgWButT6c',
      tag: 'Best Seller',
      description: 'Our most popular choice. High-definition prints with premium matte lamination.'
    },
    {
      id: 'spotify-magnet',
      name: 'Spotify Memory Magnet',
      price: 169,
      image: 'https://lh3.googleusercontent.com/d/1v0p3dUS_5FDcLQgbLbeuNbH79DkoGIEi',
      tag: 'New Arrival',
      description: 'Combine your favorite song with your best memory. Perfect for gifting.'
    },
    {
      id: 'strip-3',
      name: '3-Photo Strip',
      price: 99,
      image: 'https://lh3.googleusercontent.com/d/1xTjDivfumxhVEqksQk5wIjwLnTfsIW0D',
      tag: 'Trending',
      description: 'Classic photo booth style strips. Three memories in one elegant layout.'
    }
  ];

  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <Badge variant="primary" className="mb-4">Curated Collection</Badge>
            <h2 className="text-5xl md:text-6xl font-display font-bold text-brand-primary mb-6 leading-tight">Featured Masterpieces</h2>
            <p className="text-zinc-500 text-xl font-light leading-relaxed">Discover our most loved products, crafted with precision and designed to preserve your most precious moments.</p>
          </div>
          <Link to="/shop" className="group flex items-center gap-3 text-brand-primary font-bold tracking-widest uppercase text-xs hover:text-brand-primary/80 transition-colors">
            View All Products <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product) => (
            <ProductCard 
              key={product.id} 
              id={product.id}
              name={product.name}
              price={product.price}
              image={product.image}
              tag={product.tag}
              description={product.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
