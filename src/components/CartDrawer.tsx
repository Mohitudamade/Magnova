import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  X, 
  Trash2, 
  ArrowLeft, 
  ArrowRight, 
  Shield, 
  Check, 
  AlertCircle, 
  Lock, 
  Mail, 
  Truck, 
  Gift, 
  Music, 
  User,
  MapPin,
  CreditCard,
  Star,
  Heart
} from 'lucide-react';
import { Badge, Input, Button } from './UI';
import { supabase } from '../supabaseClient';
import { useAuth } from '../context/AuthContext';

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

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  removeFromCart: (id: string) => void;
  clearCart: () => void;
}

export const CartDrawer = ({ 
  isOpen, 
  onClose, 
  cart, 
  removeFromCart,
  clearCart
}: CartDrawerProps) => {
  const { user } = useAuth();
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'details' | 'payment' | 'success'>('cart');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    deliveryMethod: 'pickup' as 'pickup' | 'delivery',
    paymentMethod: 'COD' as 'COD' | 'ONLINE'
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'creating' | 'verifying' | 'emailing'>('idle');

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const uploadImageToSupabase = async (blobUrl: string): Promise<string> => {
    try {
      if (!blobUrl.startsWith('blob:')) return blobUrl;
      
      const response = await fetch(blobUrl);
      const blob = await response.blob();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.jpg`;
      const filePath = `order-images/${fileName}`;

      const { data, error } = await supabase.storage
        .from('magnova-assets')
        .upload(filePath, blob);

      if (error) throw error;

      const { data: { publicUrl } } = supabase.storage
        .from('magnova-assets')
        .getPublicUrl(filePath);

      return publicUrl;
    } catch (err) {
      console.error("Image upload failed:", err);
      return blobUrl; // Fallback to blob if upload fails
    }
  };

  const sendOrderEmail = async (orderId: string, products: any[]) => {
    try {
      const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
      
      if (!accessKey) {
        console.warn("Web3Forms Access Key is missing (VITE_WEB3FORMS_ACCESS_KEY). Email notification will not be sent.");
        return;
      }
      const productDetails = products.map(p => 
        `Product: ${p.name}\nVariant: ${p.variant}\nQuantity: ${p.quantity}\nPrice: ₹${p.price}${p.customText ? `\nCustom Text: ${p.customText}` : ''}${p.image ? `\nImage URL: ${p.image}` : ''}`
      ).join('\n\n');

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: "Magnova Store",
          from_name: "Magnova Store",
          email: "officialmagnova.co@gmail.com",
          replyto: formData.email,
          subject: `New Magnova Order Received - ${orderId}`,
          message: `
New Order Received!

Order ID: ${orderId}
Total Amount: ₹${total}
Payment Method: ${formData.paymentMethod}

Customer Details:
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Address: ${formData.deliveryMethod === 'delivery' ? `${formData.address}, ${formData.city} - ${formData.pincode}` : 'Pickup at SGSITS'}

Order Details:
${productDetails}

Gift Details:
${cart.map(item => item.giftDetails?.isGift ? `Gift from ${item.giftDetails.sender}: ${item.giftDetails.message}${item.giftDetails.wrap ? ' (Premium Wrap)' : ''}` : '').filter(Boolean).join('\n') || 'None'}
          `
        })
      });

      const result = await response.json();
      if (!result.success) {
        console.error("Web3Forms email failed:", result);
      }
    } catch (err) {
      console.error("Error sending email:", err);
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = "Valid email is required";
    if (!formData.phone.match(/^\d{10}$/)) newErrors.phone = "Valid 10-digit phone required";
    
    if (formData.deliveryMethod === 'delivery') {
      if (!formData.address.trim()) newErrors.address = "Address is required";
      if (!formData.city.trim()) newErrors.city = "City is required";
      if (!formData.pincode.match(/^\d{6}$/)) newErrors.pincode = "Valid 6-digit pincode required";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleProceedToPayment = () => {
    if (validateForm()) {
      setCheckoutStep('payment');
    }
  };

  const processOrder = async (paymentType: 'COD' | 'ONLINE', paymentDetails?: any) => {
    // Summarize cart for the simplified schema
    const productNames = cart.map(item => `${item.name} (${item.variant})${item.customText ? ` - "${item.customText}"` : ''}`).join(', ');
    const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
    const photoUrl = cart[0]?.image || '';
    const address = formData.deliveryMethod === 'delivery' 
      ? `${formData.address}, ${formData.city} - ${formData.pincode}` 
      : 'Pickup at SGSITS';
      
console.log("CART DATA:", cart);
    const orderDetails = {
      customer_name: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: address,
      product_name: productNames,
      quantity: totalQuantity,
      price: total,
      photo_url: (cart[0] as any)?.images?.[0] ?? null,
images_urls: (cart[0] as any)?.images ?? [],
      user_id: user?.id || null
    };

    let endpoint = '';
    let body = {};

    if (paymentType === 'COD') {
      endpoint = '/.netlify/functions/create-cod-order';
      body = { order_details: orderDetails };
    } else {
      endpoint = '/.netlify/functions/verify-payment';
      body = { 
        ...paymentDetails,
        order_details: orderDetails 
      };
    }

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    let result: any = {};
try {
  result = await response.json();
} catch (e) {
  console.error("Server returned invalid JSON");
}

    if (!response.ok || !result) {
      throw new Error(result.error || `Failed to ${paymentType === 'COD' ? 'create COD order' : 'verify payment'}`);
    }

    // Send email via Web3Forms
    await sendOrderEmail(result?.order?.order_id || result?.order?.id || "ORD-" + Date.now(), cart);

    return result.order?.order_id || result.order?.id;
  };

  const handleRazorpayPayment = async () => {
    console.log("Initiating Razorpay payment for amount:", total);
    
    setIsProcessing(true);
    setPaymentStatus('creating');

    // Timeout protection
    const timeoutId = setTimeout(() => {
      if (paymentStatus === 'creating') {
        setIsProcessing(false);
        setPaymentStatus('idle');
        alert("Payment initiation timed out. Please try again.");
      }
    }, 15000);

    try {
      // 1. Load Razorpay script
      if (!(window as any).Razorpay) {
        const loaded = await loadRazorpay();
        if (!loaded) {
          clearTimeout(timeoutId);
          throw new Error("Razorpay SDK failed to load. Please check your internet connection.");
        }
      }

      // Final safety check
      if (!(window as any).Razorpay) {
        clearTimeout(timeoutId);
        alert("Payment system loading issue. Please refresh.");
        setIsProcessing(false);
        setPaymentStatus('idle');
        return;
      }

      // 2. Create order on backend (include order_details so they are saved to Supabase)
      const productNames = cart.map(item => `${item.name}${item.customText ? ` - "${item.customText}"` : ''}`).join(', ');
      const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
      const address = formData.deliveryMethod === 'delivery'
        ? `${formData.address}, ${formData.city} - ${formData.pincode}`
        : 'Pickup at SGSITS';

      const orderDetails = {
        customer_name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address,
        product_name: productNames,
        quantity: totalQuantity,
        price: total,
        photo_url: (cart[0] as any)?.images?.[0] ?? cart[0]?.image ?? null,
        user_id: user?.id || null,
      };

      const orderResponse = await fetch('/.netlify/functions/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: total, order_details: orderDetails }),
      });

      clearTimeout(timeoutId);

      if (!orderResponse.ok) {
        let errorMsg = "Failed to create Razorpay order";
        try {
          const errorData = await orderResponse.json();
          errorMsg = errorData.error || errorMsg;
        } catch (e) {
          
          errorMsg = `${errorMsg} (${orderResponse.status})`;
        }
        throw new Error(errorMsg);
      }

      const rzpOrder = await orderResponse.json();
      
      if (!rzpOrder.order_id) {
        throw new Error("Invalid order received from server: missing order_id");
      }

      // 3. Open Razorpay checkout
      const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID;
      if (!razorpayKey) {
        throw new Error("Razorpay Key ID is missing in environment variables (VITE_RAZORPAY_KEY_ID)");
      }

      const options = {
        key: razorpayKey,
        amount: rzpOrder.amount,
        currency: "INR",
        name: "Magnova",
        description: "Magnova Photo Magnet Order",
        order_id: rzpOrder.order_id,
        image: "https://lh3.googleusercontent.com/d/1v0p3dUS_5FDcLQgbLbeuNbH79DkoGIEi",
        handler: async function (response: any) {
          console.log("Razorpay payment successful, verifying...");
          setPaymentStatus('verifying');
          
          try {
            // 4. Verify payment on backend
            const verifyResponse = await fetch('/.netlify/functions/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature
              })
            });

            if (!verifyResponse.ok) {
              let errorMsg = "Payment verification failed";
              try {
                const errorData = await verifyResponse.json();
                errorMsg = errorData.message || errorData.error || errorMsg;
              } catch (e) {
                const text = await verifyResponse.text();
                errorMsg = `${errorMsg} (${verifyResponse.status}): ${text.substring(0, 100) || 'Empty response'}`;
              }
              throw new Error(errorMsg);
            }

            const verifyResult = await verifyResponse.json();
            
            if (verifyResult.status === 'success') {
              setPaymentStatus('emailing');
              const finalOrderId = response.razorpay_order_id || "ORD-" + Date.now();
              await sendOrderEmail(finalOrderId, cart);
              setOrderId(finalOrderId);
              setCheckoutStep('success');
              clearCart();
            } else {
              throw new Error(verifyResult.message || "Payment verification failed");
            }
          } catch (err: any) {
            console.error("Verification/Insertion failed:", err);
            alert(`Error: ${err.message || "Payment verification failed"}`);
          } finally {
            setIsProcessing(false);
            setPaymentStatus('idle');
          }
        },
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone
        },
        theme: { color: "#000000" },
        modal: {
          ondismiss: function() {
            console.log("Razorpay modal dismissed");
            setIsProcessing(false);
            setPaymentStatus('idle');
          }
        }
      };

      const rzp = new (window as any).Razorpay(options);
      
      rzp.on('payment.failed', function (response: any) {
        console.error("Razorpay payment failed:", response.error);
        alert(`Payment failed: ${response.error.description}`);
        setIsProcessing(false);
        setPaymentStatus('idle');
      });

      rzp.open();
    } catch (error: any) {
      console.error("Razorpay initiation failed:", error);
      alert(`Payment initiation failed: ${error.message}`);
      setIsProcessing(false);
      setPaymentStatus('idle');
    }
  };

  const handleOrderConfirmation = async () => {
    if (formData.paymentMethod === 'ONLINE') {
      handleRazorpayPayment();
      return;
    }

    setIsProcessing(true);
    try {
      const id = await processOrder('COD');
      setOrderId(id);
      setCheckoutStep('success');
      clearCart();
    } catch (error: any) {
      console.error("Process failed:", error);
      alert(error.message || "Something went wrong. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const resetCheckout = () => {
    setCheckoutStep('cart');
    setOrderId(null);
    setFormData({ 
      name: '', 
      email: '', 
      phone: '', 
      address: '', 
      city: '', 
      pincode: '', 
      deliveryMethod: 'pickup',
      paymentMethod: 'COD'
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} className="fixed inset-0 bg-black/60 backdrop-blur-md z-[60]"
          />
          <motion.div 
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-[70] flex flex-col border-l border-zinc-100"
          >
            {/* Header */}
            <div className="p-8 border-b border-zinc-50 flex justify-between items-center bg-white/80 backdrop-blur-xl z-10 sticky top-0">
              <div className="flex items-center gap-4">
                {checkoutStep !== 'cart' && checkoutStep !== 'success' && (
                  <button onClick={() => setCheckoutStep(checkoutStep === 'payment' ? 'details' : 'cart')} className="p-3 hover:bg-zinc-100 rounded-2xl transition-all">
                    <ArrowLeft size={20} className="text-brand-primary" />
                  </button>
                )}
                <h2 className="text-2xl font-display font-bold text-brand-primary tracking-tight">
                  {checkoutStep === 'cart' && 'Your Cart'}
                  {checkoutStep === 'details' && 'Shipping'}
                  {checkoutStep === 'payment' && 'Payment'}
                  {checkoutStep === 'success' && 'Confirmed'}
                </h2>
              </div>
              <button onClick={onClose} className="p-3 hover:bg-zinc-100 rounded-2xl transition-all group">
                <X size={24} className="text-zinc-400 group-hover:text-brand-primary transition-colors" />
              </button>
            </div>

            {/* Progress Bar */}
            {checkoutStep !== 'cart' && checkoutStep !== 'success' && (
              <div className="px-8 py-3 bg-zinc-50/50 border-b border-zinc-100">
  <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-400 mb-2">
    <span className={checkoutStep === 'details' ? 'text-brand-primary' : 'text-zinc-400'}>Details</span>
    <span className={checkoutStep === 'payment' ? 'text-brand-primary' : 'text-zinc-400'}>Payment</span>
    <span>Done</span>
  </div>

  <div className="h-1 bg-zinc-200 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-brand-primary"
                    initial={{ width: '0%' }}
                    animate={{ width: checkoutStep === 'details' ? '33%' : '66%' }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  />
                </div>
              </div>
            )}

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
              {checkoutStep === 'cart' && (
                <div className="space-y-8">
                  {cart.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-[60vh] text-zinc-400">
                      <div className="w-24 h-24 bg-zinc-50 rounded-3xl flex items-center justify-center mb-6 shadow-inner">
                        <ShoppingBag size={40} strokeWidth={1.5} className="opacity-50" />
                      </div>
                      <p className="text-xl font-display font-bold text-brand-primary mb-2">Your cart is empty</p>
                      <p className="text-sm text-zinc-500 max-w-[200px] text-center font-light">Looks like you haven't added any memories yet.</p>
                      <Button onClick={onClose} className="mt-8">Start Creating</Button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {cart.map((item) => (
                        <motion.div 
                          layout
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          key={item.cartId} 
                          className="flex gap-6 bg-white p-5 rounded-3xl border border-zinc-100 shadow-soft hover:shadow-premium transition-all group relative"
                        >
                          <div className="w-24 h-24 rounded-2xl overflow-hidden bg-zinc-50 flex-shrink-0 border border-zinc-100 shadow-inner">
                            <img src={(item as any).images?.[0] || item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={item.name} />
                          </div>
                          
                          <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                            <div>
                              <div className="flex justify-between items-start mb-1">
                                <h3 className="font-display font-bold text-brand-primary text-base truncate pr-8">{item.name}</h3>
                                <button 
                                  onClick={() => removeFromCart(item.cartId)} 
                                  className="text-zinc-300 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-xl absolute top-4 right-4"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                              <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mb-2">{item.variant}</p>
                              
                              {item.customText && (
                                <div className="text-[10px] text-brand-primary bg-brand-secondary/20 px-2 py-0.5 rounded-md inline-block mb-1 font-bold border border-brand-secondary/10">
                                  "{item.customText}"
                                </div>
                              )}
                            </div>
                            
                            <div className="flex items-center gap-2">
                              <span className="text-zinc-400 line-through text-xs">₹{Math.round(item.price * 1.5)}</span>
                              <div className="font-display font-bold text-brand-primary text-lg">₹{item.price}</div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {checkoutStep === 'details' && (
                <div className="space-y-8">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-4 tracking-[0.2em]">Delivery Method</label>
                      <div className="grid grid-cols-1 gap-3">
                        {[
                          { id: 'pickup', title: 'Free Pickup', desc: 'SGSITS College Campus', icon: MapPin },
                          { id: 'delivery', title: 'Home Delivery', desc: 'Doorstep delivery', icon: Truck }
                        ].map(method => (
                          <div 
                            key={method.id}
                            onClick={() => setFormData({...formData, deliveryMethod: method.id as any})}
                            className={`p-5 rounded-2xl border cursor-pointer transition-all flex items-center gap-4 ${formData.deliveryMethod === method.id ? 'border-brand-primary bg-brand-primary text-white shadow-xl shadow-zinc-900/20' : 'border-zinc-100 hover:border-zinc-200 bg-zinc-50/50'}`}
                          >
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${formData.deliveryMethod === method.id ? 'bg-white/10 text-white' : 'bg-white text-zinc-400 shadow-sm'}`}>
                              <method.icon size={20} />
                            </div>
                            <div>
                              <p className="font-bold text-sm">{method.title}</p>
                              <p className={`text-[10px] font-medium uppercase tracking-wider ${formData.deliveryMethod === method.id ? 'text-white/60' : 'text-zinc-400'}`}>{method.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Input 
                      label="Full Name" 
                      value={formData.name} 
                      onChange={(e) => setFormData({...formData, name: e.target.value})} 
                      error={errors.name}
                      placeholder="Enter your name"
                    />
                    <Input 
                      label="Email" 
                      type="email"
                      value={formData.email} 
                      onChange={(e) => setFormData({...formData, email: e.target.value})} 
                      error={errors.email}
                      placeholder="your@email.com"
                    />
                    <Input 
                      label="Phone" 
                      type="tel"
                      value={formData.phone} 
                      onChange={(e) => setFormData({...formData, phone: e.target.value})} 
                      error={errors.phone}
                      placeholder="10-digit number"
                    />

                    {formData.deliveryMethod === 'delivery' && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                        <Input 
                          label="Address" 
                          value={formData.address} 
                          onChange={(e) => setFormData({...formData, address: e.target.value})} 
                          error={errors.address}
                          placeholder="Street, Building, Flat"
                        />
                        <div className="grid grid-cols-2 gap-4">
                          <Input 
                            label="City" 
                            value={formData.city} 
                            onChange={(e) => setFormData({...formData, city: e.target.value})} 
                            error={errors.city}
                            placeholder="City"
                          />
                          <Input 
                            label="Pincode" 
                            value={formData.pincode} 
                            onChange={(e) => setFormData({...formData, pincode: e.target.value})} 
                            error={errors.pincode}
                            placeholder="6-digit"
                          />
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              )}

              {checkoutStep === 'payment' && (
                <div className="space-y-8">
                  <div className="bg-brand-primary p-5 rounded-[1.5rem] text-white relative overflow-hidden shadow-premium">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -mr-10 -mt-10"></div>
                    <h3 className="font-display font-bold mb-5 text-lg relative z-10">Order Summary</h3>
                    <div className="space-y-3 mb-5 relative z-10">
                      {cart.map((item) => (
                        <div key={item.cartId} className="flex justify-between text-sm items-center">
                          <span className="text-zinc-400 font-medium">{item.quantity}x {item.name}</span>
                          <span className="font-bold">₹{item.price}</span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-white/10 pt-5 flex justify-between items-center relative z-10">
                      <div className="flex flex-col">
                        <span className="text-zinc-400 font-medium">Total Amount</span>
                        <span className="text-emerald-400 text-[10px] font-bold uppercase tracking-widest">You saved ₹{Math.round(total * 0.5)}!</span>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="text-zinc-400 line-through text-sm">₹{Math.round(total * 1.5)}</span>
                        <span className="font-display font-bold text-3xl">₹{total}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-4 tracking-[0.2em]">Select Payment Method</label>
                    <div className="grid grid-cols-1 gap-3">
                      {[
                        { id: 'COD', title: 'Cash on Delivery', desc: 'Pay when you receive', icon: Truck },
                        { id: 'ONLINE', title: 'Online Payment', desc: 'Secure via Razorpay', icon: CreditCard }
                      ].map(method => (
                        <div 
                          key={method.id}
                          onClick={() => setFormData({...formData, paymentMethod: method.id as any})}
                          className={`p-5 rounded-2xl border cursor-pointer transition-all flex items-center gap-4 ${formData.paymentMethod === method.id ? 'border-brand-primary bg-brand-primary text-white shadow-xl shadow-zinc-900/20' : 'border-zinc-100 hover:border-zinc-200 bg-zinc-50/50'}`}
                        >
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${formData.paymentMethod === method.id ? 'bg-white/10 text-white' : 'bg-white text-zinc-400 shadow-sm'}`}>
                            <method.icon size={20} />
                          </div>
                          <div>
                            <p className="font-bold text-sm">{method.title}</p>
                            <p className={`text-[10px] font-medium uppercase tracking-wider ${formData.paymentMethod === method.id ? 'text-white/60' : 'text-zinc-400'}`}>{method.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-soft text-center group hover:border-brand-secondary transition-all duration-500">
                    <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500">
                      <Shield size={32} className="text-emerald-500" strokeWidth={1.5} />
                    </div>
                    <h4 className="font-display font-bold text-brand-primary mb-2 text-xl">Secure Payment</h4>
                    <p className="text-sm text-zinc-500 mb-8 font-light leading-relaxed">Complete your purchase securely. We use industry-standard encryption to protect your data.</p>
                    
                    <div className="flex items-center justify-center gap-2 text-zinc-400 text-[10px] font-bold uppercase tracking-[0.2em]">
                      <Lock size={12} />
                      <span>256-Bit SSL Encrypted</span>
                    </div>
                  </div>
                </div>
              )}

              {checkoutStep === 'success' && (
                <div className="text-center py-12">
                  <motion.div 
                    initial={{ scale: 0 }} animate={{ scale: 1 }} 
                    transition={{ type: 'spring', damping: 15, stiffness: 200 }}
                    className="w-32 h-32 bg-emerald-50 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 text-emerald-500 shadow-xl shadow-emerald-500/10"
                  >
                    <Check size={64} strokeWidth={3} />
                  </motion.div>
                  <h3 className="text-4xl font-display font-bold text-brand-primary mb-4 leading-tight">Order Confirmed</h3>
                  <p className="text-zinc-500 mb-12 max-w-xs mx-auto font-light text-lg leading-relaxed">Thank you for your order. We've sent a confirmation email to <span className="font-bold text-brand-primary">{formData.email}</span>.</p>
                  
                  <div className="bg-zinc-50 p-8 rounded-[2.5rem] border border-zinc-100 mb-12 text-left shadow-inner relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500"></div>
                    <div className="flex justify-between items-center mb-8 border-b border-zinc-200 pb-8">
                      <div>
                        <p className="text-[10px] text-zinc-400 uppercase tracking-widest mb-1 font-bold">Order ID</p>
                        <p className="font-mono font-bold text-lg text-brand-primary">{orderId}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-zinc-400 uppercase tracking-widest mb-1 font-bold">Amount Paid Online</p>
                        <p className="font-display font-bold text-2xl text-brand-primary">₹{total}</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                       <div className="flex items-center gap-4 text-zinc-600">
                         <div className="w-10 h-10 rounded-xl bg-white border border-zinc-100 flex items-center justify-center text-zinc-400 shadow-sm"><CreditCard size={18} /></div>
                         <p className="text-sm font-medium">Payment Method: <span className="font-bold text-brand-primary">{formData.paymentMethod === 'ONLINE' ? 'Razorpay' : 'Cash on Delivery'}</span></p>
                       </div>
                       <div className="flex items-center gap-4 text-zinc-600">
                         <div className="w-10 h-10 rounded-xl bg-white border border-zinc-100 flex items-center justify-center text-zinc-400 shadow-sm"><Truck size={18} /></div>
                         <p className="text-sm font-medium">Estimated delivery: <span className="font-bold text-brand-primary">5-7 Business Days</span></p>
                       </div>
                    </div>
                  </div>

                  <Button onClick={resetCheckout} className="w-full" size="lg">
                    Back to Home <ArrowRight size={20} className="ml-2" />
                  </Button>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            {checkoutStep !== 'success' && cart.length > 0 && (
              <div className="p-5 border-t border-zinc-50 bg-white/80 backdrop-blur-xl z-20">
                <div className="flex justify-between mb-5 items-end">
                  <div className="flex flex-col">
                    <span className="text-zinc-400 font-bold uppercase tracking-widest text-xs">Total Amount</span>
                    <span className="text-emerald-500 text-[10px] font-bold uppercase tracking-widest">Limited Time Discount</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-zinc-400 line-through text-sm">₹{Math.round(total * 1.5)}</span>
                    <span className="font-display font-bold text-3xl text-brand-primary">₹{total}</span>
                  </div>
                </div>
                
                {checkoutStep === 'cart' && (
                  <Button 
                    onClick={() => setCheckoutStep('details')}
                    className="w-full"
                    size="lg"
                    icon={<ArrowRight size={20} />}
                  >
                    Checkout Now
                  </Button>
                )}

                {checkoutStep === 'details' && (
                  <Button 
                    onClick={handleProceedToPayment}
                    className="w-full"
                    size="lg"
                    icon={<CreditCard size={20} />}
                  >
                    Proceed to Payment
                  </Button>
                )}

                {checkoutStep === 'payment' && (
                  <div className="space-y-4">
                    <Button 
                      onClick={handleOrderConfirmation}
                      disabled={isProcessing}
                      className="w-full py-4 rounded-full bg-brand-primary text-white font-bold uppercase tracking-[0.2em] text-[11px] shadow-lg hover:bg-brand-button-hover transition-all"
                    >
                      <AnimatePresence mode="wait">
                        {isProcessing ? (
                          <motion.div 
                            key="processing"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="flex items-center gap-3"
                          >
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            <span>
                              {paymentStatus === 'creating' && 'Processing Order...'}
                              {paymentStatus === 'verifying' && 'Verifying Payment...'}
                              {paymentStatus === 'emailing' && 'Finalizing...'}
                              {paymentStatus === 'idle' && 'Processing Order...'}
                            </span>
                          </motion.div>
                        ) : (
                          <motion.div 
                            key="idle"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="flex items-center gap-2"
                          >
                            {formData.paymentMethod === 'ONLINE' ? <CreditCard size={20} /> : <Check size={20} />}
                            <span>{formData.paymentMethod === 'ONLINE' ? 'Pay with Razorpay' : 'Confirm Order'}</span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </Button>
                    <p className="text-[10px] text-zinc-400 text-center font-bold uppercase tracking-widest">
                      By clicking, you agree to our terms
                    </p>
                    
                    <div className="pt-4 grid grid-cols-2 gap-3">
                      {[
                        { icon: Shield, text: 'Secure Payment' },
                        { icon: Star, text: 'Quality Guarantee' },
                        { icon: Truck, text: 'Fast Delivery' },
                        { icon: Heart, text: 'Trusted by Customers' }
                      ].map((badge, i) => (
                        <div key={i} className="flex items-center gap-2 text-[8px] font-bold uppercase tracking-widest text-zinc-400 bg-zinc-50 p-2 rounded-lg border border-zinc-100">
                          <badge.icon size={10} className="text-brand-primary" />
                          <span>{badge.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
