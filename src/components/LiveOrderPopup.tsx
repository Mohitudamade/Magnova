import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, X } from 'lucide-react';

const CITIES = ['Indore', 'Bhopal', 'Delhi', 'Mumbai', 'Pune', 'Jaipur', 'Ahmedabad', 'Bangalore', 'Chennai', 'Hyderabad'];
const PRODUCTS = ['3x3 Photo Magnet', 'Spotify Memory Magnet', '3-Photo Strip', 'Classic Square Magnet', 'Polaroid Style Magnet'];

export const LiveOrderPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentOrder, setCurrentOrder] = useState({ city: '', product: '' });

  useEffect(() => {
    const showPopup = () => {
      const city = CITIES[Math.floor(Math.random() * CITIES.length)];
      const product = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
      setCurrentOrder({ city, product });
      setIsVisible(true);

      setTimeout(() => {
        setIsVisible(false);
      }, 4000);
    };

    // Initial delay
    const initialTimeout = setTimeout(showPopup, 72000);

    const interval = setInterval(() => {
      showPopup();
    }, 72000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -100, opacity: 0 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 sm:left-6 sm:translate-x-0 z-[100] bg-white rounded-2xl shadow-premium border border-zinc-100 p-4 flex items-center gap-4 max-w-xs"
        >
          <div className="w-12 h-12 bg-brand-secondary/20 rounded-xl flex items-center justify-center text-brand-primary flex-shrink-0">
            <ShoppingBag size={24} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-zinc-500 font-medium leading-tight">
              Someone from <span className="font-bold text-brand-primary">{currentOrder.city}</span> just ordered a <span className="font-bold text-brand-primary">{currentOrder.product}</span>.
            </p>
            <p className="text-[10px] text-zinc-400 mt-1 font-bold uppercase tracking-widest">Just now</p>
          </div>
          <button 
            onClick={() => setIsVisible(false)}
            className="text-zinc-300 hover:text-zinc-500 transition-colors"
          >
            <X size={14} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
