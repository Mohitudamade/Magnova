import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Filter, 
  ChevronDown, 
  Search, 
  ArrowRight, 
  Grid, 
  List,
  SlidersHorizontal,
  X,
  ChevronRight
} from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { Badge, Button, Input } from '../components/UI';

const CATEGORIES = [
  'All Products'
  
];

import { PRODUCTS } from '../constants';

export const Shop = () => {
  const [activeCategory, setActiveCategory] = useState('All Products');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCategory = activeCategory === 'All Products' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-brand-background pt-32 pb-24">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <Badge variant="primary" className="mb-4">Shop All</Badge>
            <h1 className="text-6xl md:text-7xl font-display font-bold text-brand-primary mb-6 leading-tight tracking-tight">Our Collection</h1>
            <p className="text-zinc-500 text-xl font-light leading-relaxed">Browse through our curated selection of premium keepsakes and find the perfect way to preserve your memories.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative group">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-brand-primary transition-colors" />
              <input 
                type="text" 
                placeholder="Search products..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-6 py-4 bg-white border border-zinc-100 rounded-2xl outline-none focus:border-brand-primary/20 focus:ring-4 focus:ring-brand-primary/10 transition-all w-72 font-medium text-sm shadow-soft"
              />
            </div>
            <button 
              onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden p-3 bg-brand-primary text-white rounded-xl shadow-premium flex items-center justify-center"
            >
              <SlidersHorizontal size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-4 gap-8 items-start">
        {/* Sidebar Filter (Desktop) */}
        <aside className="hidden lg:block space-y-10 sticky top-32">
          <div className="space-y-8">
            <div>
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-[0.2em] mb-6">Categories</h3>
              <div className="space-y-2">
                {CATEGORIES.map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 flex items-center justify-between group ${activeCategory === cat ? 'bg-brand-primary text-white shadow-xl shadow-zinc-900/20' : 'text-zinc-500 hover:bg-zinc-50 hover:text-brand-primary'}`}
                  >
                    <span className="font-medium tracking-wide">{cat}</span>
                    <ChevronRight size={14} className={`transition-transform duration-300 ${activeCategory === cat ? 'translate-x-0' : '-translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'}`} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-brand-secondary/30 p-8 rounded-[2.5rem] border border-brand-secondary/20 relative overflow-hidden group shadow-soft">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-secondary/50 rounded-full blur-3xl -mr-16 -mt-16"></div>
            <h4 className="font-display font-bold text-brand-primary text-xl mb-2 relative z-10">Need a Custom Size?</h4>
            <p className="text-zinc-500 text-sm font-light mb-6 relative z-10">We can create magnets in any size you want. Contact us for bulk orders.</p>
            <Link to="/contact-us" className="block w-full">
              <Button variant="outline" className="w-full bg-white border-brand-secondary/20 text-brand-primary hover:bg-brand-secondary/10">Contact Us</Button>
            </Link>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-10 text-zinc-400 text-xs font-bold uppercase tracking-widest">
            <span>Showing {filteredProducts.length} Products</span>
            <div className="flex items-center gap-4">
              <button className="p-2 text-brand-primary bg-brand-secondary/20 rounded-lg"><Grid size={16} /></button>
              <button className="p-2 hover:bg-zinc-50 rounded-lg transition-colors"><List size={16} /></button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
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
            </AnimatePresence>
          </div>

          {filteredProducts.length === 0 && (
            <div className="py-24 text-center">
              <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-soft">
                <Search size={32} className="text-zinc-300" />
              </div>
              <h3 className="text-2xl font-display font-bold text-brand-primary mb-2">No products found</h3>
              <p className="text-zinc-500 font-light">Try adjusting your filters or search query.</p>
              <Button 
                variant="outline" 
                className="mt-8"
                onClick={() => { setActiveCategory('All Products'); setSearchQuery(''); }}
              >
                Clear All Filters
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] lg:hidden"
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setIsSidebarOpen(false)} />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="absolute top-0 right-0 bottom-0 w-[90%] max-w-xs bg-brand-background shadow-2xl p-6 flex flex-col"
            >
              <div className="flex items-center justify-between mb-12">
                <h2 className="font-display font-bold text-2xl text-brand-primary">Filters</h2>
                <button onClick={() => setIsSidebarOpen(false)} className="p-3 hover:bg-white rounded-2xl transition-all shadow-soft">
                  <X size={24} />
                </button>
              </div>
              
              <div className="flex-1 space-y-10 overflow-y-auto custom-scrollbar pr-2">
                <div>
                  <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-[0.2em] mb-6">Categories</h3>
                  <div className="space-y-2">
                    {CATEGORIES.map(cat => (
                      <button 
                        key={cat}
                        onClick={() => { setActiveCategory(cat); setIsSidebarOpen(false); }}
                        className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 ${activeCategory === cat ? 'bg-brand-primary text-white shadow-lg' : 'text-zinc-500 hover:bg-zinc-50 hover:text-brand-primary'}`}
                      >
                        <span className="font-medium tracking-wide">{cat}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-10 border-t border-zinc-100">
                <Button className="w-full" onClick={() => setIsSidebarOpen(false)}>Apply Filters</Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
