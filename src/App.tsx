import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
Package,
ArrowRight,
Star,
Shield,
Truck,
Heart,
Check,
Instagram,
Twitter,
Facebook,
ChevronRight,
Play,
Maximize,
Clock,
ShoppingBag,
MapPin,
Settings,
LogOut,
ChevronDown,
Search,
Menu,
X
} from "lucide-react";

// Components
import { Navbar, Footer } from './components/Layout/Layout';
import { CartDrawer } from './components/CartDrawer';
import { LiveOrderPopup } from './components/LiveOrderPopup';
import { Customizer } from './components/Customizer';
import { ProductCard } from './components/ProductCard';
import { AdminLayout, AdminDashboard } from './components/Admin/AdminLayout';
import { DashboardLayout, UserProfile } from './components/Dashboard/DashboardLayout';
import { Badge, Button, Input } from './components/UI';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute, AdminRoute } from './components/AuthRoutes';

// Pages
import { Shop } from './pages/Shop';
import { Gallery } from './pages/Gallery';
import { ProductDetail } from './pages/ProductDetail';
import { Register } from './pages/Register';
import { Login } from "./pages/Login";
import Occasions from './pages/Occasions';
import {
ReturnPolicy,
RefundPolicy,
PrivacyPolicy,
Disclaimer,
AboutUs,
ContactUs,
TermsOfService
} from './pages/Legal';

// Types
interface CartItem {
cartId: string;
id: string;
name: string;
type: 'standard' | 'spotify';
variant: string;
price: number;
image: string;
quantity: number;
customText?: string;
fontStyle?: string;
spotifyDesign?: 'classic' | 'minimal';
songName?: string;
artistName?: string;
giftDetails?: {
isGift: boolean;
message: string;
sender: string;
wrap: boolean;
};
}

const ScrollToTop = () => {
const { pathname } = useLocation();
useEffect(() => {
window.scrollTo(0, 0);
}, [pathname]);
return null;
};

const Hero = () => {

const images = [
"https://drive.google.com/thumbnail?id=1lOBHL9D6oOAzMp91W8qDHVfvVBYYHwe_&sz=w1000",
"https://drive.google.com/thumbnail?id=1jrSBXnPPIAGUgKK_iH9ZD94SiAuuOwD1&sz=w1000",
"https://drive.google.com/thumbnail?id=1d_9e9z0I4DQh3RlXLTW_CXS9yv_nSrga&sz=w1000",
"https://drive.google.com/thumbnail?id=1_Zqv8v2Ls3uspZ8g6WO6kTgu3YuTario&sz=w1000",
"https://drive.google.com/thumbnail?id=1xTjDivfumxhVEqksQk5wIjwLnTfsIW0D&sz=w1000",
"https://drive.google.com/thumbnail?id=15k-bx56LhSH91hVuBTjUU7kGK36JOQdp&sz=w1000",
"https://drive.google.com/thumbnail?id=1v0p3dUS_5FDcLQgbLbeuNbH79DkoGIEi&sz=w1000",
"https://drive.google.com/thumbnail?id=1G5nVIcNWqBXUuSdmjyigNRTu0EBU6GuB&sz=w1000",
"https://drive.google.com/thumbnail?id=1PibRdSWT8ET0kseMLs_VH645So2F60Q2&sz=w1000",
"https://drive.google.com/thumbnail?id=1RVozan7dgIxSn7B47WKOMjnma7XjbGDr&sz=w1000"
];

const [currentImage, setCurrentImage] = useState(0);

useEffect(() => {
const interval = setInterval(() => {
setCurrentImage((prev) => (prev + 1) % images.length);
}, 4000);

return () => clearInterval(interval);
}, []);

return (

<section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-brand-bg">
<div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">

<motion.div
initial={{ opacity: 0, y: 30 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 1 }}
className="space-y-10 text-center lg:text-left"
>

<div className="space-y-6">
<h1 className="text-6xl sm:text-7xl md:text-8xl font-display font-bold text-brand-primary leading-[0.9] tracking-tight">
Magnetic <br />
<span className="text-brand-secondary italic">Memories</span> <br />
Redefined
</h1>

<p className="text-zinc-500 text-lg md:text-xl font-light leading-relaxed max-w-xl mx-auto lg:mx-0">
Turn your favorite photos into premium handcrafted magnets that keep your memories alive every day.
</p>
</div>

<div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
  <motion.button
    whileHover={{ scale: 1.05, y: -4 }}
    whileTap={{ scale: 0.95 }}
    onClick={() => window.location.href = "/shop"}
    className="relative group px-14 py-6 bg-brand-primary text-white rounded-full font-bold uppercase tracking-[0.3em] text-[11px] shadow-2xl hover:shadow-brand-secondary/20 transition-all duration-500 overflow-hidden cursor-pointer border border-white/10"
  >
    <span className="relative z-10 flex items-center gap-3">
      Shop Now
      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
    </span>
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
  </motion.button>

  <motion.button
    whileHover={{ scale: 1.03, y: -2 }}
    whileTap={{ scale: 0.98 }}
    onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
    className="px-10 py-5 border border-zinc-200 text-zinc-900 rounded-full font-bold uppercase tracking-[0.2em] text-[11px] hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all duration-400 shadow-sm hover:shadow-md cursor-pointer"
  >
    How It Works
  </motion.button>
</div>

</motion.div>

<motion.div
initial={{ opacity: 0, scale: 0.9 }}
animate={{ opacity: 1, scale: 1 }}
transition={{ duration: 1 }}
className="relative"
>

<div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-premium border-[12px] border-white">

<img
src={images[currentImage]}
alt="Premium Magnet"
className="w-full h-full object-cover transition-opacity duration-700"
/>

</div>

</motion.div>

</div>
</section>

);
};

/* Product section intentionally removed */
const ProductShowcase = () => {
  const products = [
{
id: "3x3",
name: "3x3 Photo Magnet",
price: 99,
image: "https://lh3.googleusercontent.com/d/1v0p3dUS_5FDcLQgbLbeuNbH79DkoGIEi",
description: "Compact photo magnet perfect for memories."
},
{
id: "4x4",
name: "4x4 Photo Magnet",
price: 149,
image: "https://lh3.googleusercontent.com/d/1G5nVIcNWqBXUuSdmjyigNRTu0EBU6GuB",
description: "Premium square magnet with clear printing."
},
{
id: "heart",
name: "Heart Shape Magnet",
price: 179,
image: "https://lh3.googleusercontent.com/d/1Jtt7HAmurXHyk5peFqSA-GzhsDAagej7",
description: "Beautiful heart-shaped magnet for special memories."
}
];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-primary">
              The <span className="text-brand-secondary italic">Signature</span> Collection
            </h2>
            <p className="text-zinc-500 max-w-lg">
              Explore our most loved handcrafted magnets, designed to preserve your most precious moments in style.
            </p>
          </div>
          <Link 
            to="/shop" 
            className="group flex items-center gap-3 font-bold uppercase tracking-[0.2em] text-[11px] text-brand-primary hover:text-brand-secondary transition-colors"
          >
            View All Products
            <div className="w-10 h-10 rounded-full border border-zinc-200 flex items-center justify-center group-hover:border-brand-secondary group-hover:bg-brand-secondary/10 transition-all">
              <ArrowRight size={16} />
            </div>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {products.map((product) => (
            <ProductCard 
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              image={product.image}
              description={product.description}
            />
          ))}
        </div>

        <div className="mt-24 text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = "/shop"}
            className="px-16 py-6 bg-brand-primary text-white rounded-full font-bold uppercase tracking-[0.3em] text-[12px] shadow-premium hover:shadow-2xl transition-all cursor-pointer"
          >
            Shop the Collection
          </motion.button>
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {

const steps = [
{ title: 'Upload Your Photo', desc: 'Pick your favorite memories.', icon: Instagram },
{ title: 'Choose Magnet Size', desc: 'Select your magnet.', icon: Maximize },
{ title: 'We Print & Deliver', desc: 'Delivered to your home.', icon: Truck }
];

return (

<section id="how-it-works" className="py-32 bg-brand-bg">
<div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-16">
<div className="text-center mb-20">
<h2 className="text-4xl font-display font-bold text-brand-primary">
How It Works
</h2>
<p className="text-zinc-500 mt-4">
Create your custom magnet in 3 simple steps
</p>
</div>
{steps.map((step, i) => (

<div key={i} className="text-center space-y-6">

<div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto shadow-soft">
<step.icon size={32} />
</div>

<h3 className="font-display font-bold text-2xl">{step.title}</h3>

<p className="text-zinc-500">{step.desc}</p>

</div>

))}

</div>

<div className="mt-24 text-center">
  <motion.button
    whileHover={{ scale: 1.05, y: -4 }}
    whileTap={{ scale: 0.95 }}
    onClick={() => window.location.href = "/shop"}
    className="px-16 py-6 bg-brand-primary text-white rounded-full font-bold uppercase tracking-[0.3em] text-[12px] shadow-premium hover:shadow-2xl transition-all cursor-pointer"
  >
    Start Creating Now
  </motion.button>
</div>
</section>

);
};

function App() {
  const location = useLocation();
  const [cart, setCart] = useState<CartItem[]>([]);
const [isCartOpen, setIsCartOpen] = useState(false);

const addToCart = (item: CartItem) => {
  setCart([...cart, item]);
  setIsCartOpen(true);
  // Trigger a small scale animation on the cart icon or similar could be done here if we had a ref
};

const removeFromCart = (id: string) => {
setCart(cart.filter(i => i.cartId !== id));
};

const clearCart = () => {
setCart([]);
};

return (

<AuthProvider>

<ScrollToTop />

<div className="flex flex-col min-h-screen">

<Navbar
cartCount={cart.length}
onOpenCart={() => setIsCartOpen(true)}
/>

<CartDrawer
isOpen={isCartOpen}
onClose={() => setIsCartOpen(false)}
cart={cart}
removeFromCart={removeFromCart}
clearCart={clearCart}
/>

<LiveOrderPopup />

<main className="flex-grow">

<AnimatePresence mode="wait">
  <motion.div
    key={location.pathname}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.3 }}
  >
    <Routes location={location}>

<Route path="/" element={
<ProtectedRoute>
<Hero />
<ProductShowcase />
<HowItWorks />
</ProtectedRoute>
} />

<Route path="/register" element={<Register />} />
<Route path="/login" element={<Login />} />

<Route path="/shop" element={
<ProtectedRoute>
<Shop />
</ProtectedRoute>
} />

<Route path="/gallery" element={
<ProtectedRoute>
<Gallery />
</ProtectedRoute>
} />

<Route path="/product/:id" element={
<ProtectedRoute>
<ProductDetail onAddToCart={addToCart} />
</ProtectedRoute>
} />

<Route path="/dashboard" element={
<ProtectedRoute>
<DashboardLayout>
<UserProfile section="orders" />
</DashboardLayout>
</ProtectedRoute>
} />

<Route path="/admin" element={
<AdminRoute>
<AdminLayout>
<AdminDashboard />
</AdminLayout>
</AdminRoute>
} />

<Route path="/return-policy" element={<ReturnPolicy />} />
<Route path="/refund-policy" element={<RefundPolicy />} />
<Route path="/privacy-policy" element={<PrivacyPolicy />} />
<Route path="/disclaimer" element={<Disclaimer />} />
<Route path="/about-us" element={<AboutUs />} />
<Route path="/contact-us" element={<ContactUs />} />
<Route path="/terms-of-service" element={<TermsOfService />} />

</Routes>
</motion.div>
</AnimatePresence>

</main>

<Footer />

</div>

</AuthProvider>

);
}

export default App;