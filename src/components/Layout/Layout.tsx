import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Menu, X, User } from "lucide-react";
import { motion } from "motion/react";
import { useAuth } from "../../context/AuthContext";

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export const Navbar = ({ cartCount, onOpenCart }: NavbarProps) => {
  const { user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

useEffect(() => {
document.body.style.overflow = mobileMenuOpen ? "hidden" : "auto";
}, [mobileMenuOpen]);

return (

<nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-zinc-100">

<div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-14">

<Link to="/" className="font-bold text-2xl tracking-[0.2em] text-black">
MAGNOVA
</Link>

<div className="hidden lg:flex items-center gap-10 text-sm font-bold">
<Link to="/shop">Shop</Link>
<Link to="/gallery">Gallery</Link>
<Link to="/about-us">About</Link>
<Link to="/contact-us">Contact</Link>
</div>

<div className="flex items-center gap-6">

{user && (
  <Link to="/dashboard" className="hidden lg:flex items-center gap-2 text-zinc-900 hover:text-brand-primary transition-colors">
    <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center">
      <User size={16} />
    </div>
    <span className="text-xs font-bold uppercase tracking-widest">Account</span>
  </Link>
)}

<button onClick={onOpenCart} className="relative">
<ShoppingBag size={20}/>
{cartCount > 0 && (
<motion.span 
  key={cartCount}
  initial={{ scale: 0.5, opacity: 0 }}
  animate={{ scale: 1, opacity: 1 }}
  className="absolute -top-1 -right-1 bg-black text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center"
>
{cartCount}
</motion.span>
)}
</button>

<button
className="lg:hidden"
onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
>
{mobileMenuOpen ? <X size={24}/> : <Menu size={24}/>}
</button>
</div>

</div>

{mobileMenuOpen && (

<div className="fixed inset-0 bg-white z-[999] flex flex-col p-8">

<div className="flex items-center justify-between mb-16">

<span className="text-xl font-bold tracking-[0.2em]">
MAGNOVA
</span>

<button
onClick={() => setMobileMenuOpen(false)}
className="p-2"
>
<X size={26}/>
</button>

</div>

<nav className="flex flex-col items-center justify-center flex-1 gap-10">

{user && (
  <Link
    to="/dashboard"
    onClick={() => setMobileMenuOpen(false)}
    className="text-4xl font-display font-bold tracking-tight hover:text-brand-secondary transition-colors"
  >
    Account
  </Link>
)}

<Link
to="/gallery"
onClick={() => setMobileMenuOpen(false)}
className="text-4xl font-display font-bold tracking-tight hover:text-brand-secondary transition-colors"
>
Gallery
</Link>

<Link
to="/about-us"
onClick={() => setMobileMenuOpen(false)}
className="text-4xl font-display font-bold tracking-tight hover:text-brand-secondary transition-colors"
>
About
</Link>

<Link
to="/contact-us"
onClick={() => setMobileMenuOpen(false)}
className="text-4xl font-display font-bold tracking-tight hover:text-brand-secondary transition-colors"
>
Contact
</Link>

<Link
to="/shop"
onClick={() => setMobileMenuOpen(false)}
className="mt-8 px-12 py-6 bg-brand-primary text-white rounded-full font-bold uppercase tracking-[0.2em] text-sm shadow-xl shadow-zinc-900/20"
>
Shop Now
</Link>

</nav>

</div>

)}
)

</nav>

);
};

export const Footer = () => {
  return (
    <footer className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-6">
            <h3 className="font-bold text-2xl tracking-[0.2em]">MAGNOVA</h3>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
              Transforming your digital moments into premium tangible masterpieces.
            </p>
          </div>
          <div className="space-y-6">
            <h4 className="font-bold text-xs uppercase tracking-widest">Shop</h4>
            <ul className="space-y-4 text-zinc-400 text-xs font-bold uppercase tracking-widest">
              <li><Link to="/shop" className="hover:text-white transition-colors">All Products</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
              <li><Link to="/about-us" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact-us" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="font-bold text-xs uppercase tracking-widest">Legal</h4>
            <ul className="space-y-4 text-zinc-400 text-xs font-bold uppercase tracking-widest">
              <li><Link to="/return-policy" className="hover:text-white transition-colors">Returns</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy</Link></li>
              <li><Link to="/terms-of-service" className="hover:text-white transition-colors">Terms</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-20 pt-8 border-t border-zinc-800 text-[10px] text-zinc-500 font-bold uppercase tracking-widest flex justify-between">
          <p>© 2026 MAGNOVA. ALL RIGHTS RESERVED.</p>
        </div>
      </div>
    </footer>
  );
};
