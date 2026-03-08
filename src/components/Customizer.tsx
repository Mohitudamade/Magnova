import { useState, useRef, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Upload, 
  ArrowRight, 
  Shield, 
  Check, 
  Camera, 
  Gift, 
  Music, 
  User,
  Star,
  Package,
  ChevronRight,
  Maximize,
  ShoppingBag
} from 'lucide-react';
import { Badge, Button, Input } from './UI';

interface Product {
  id: string;
  name: string;
  type: 'standard' | 'spotify';
  variant: string;
  price: number;
  image?: string;
  images?: string[];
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

interface CartItem extends Product {
  cartId: string;
  quantity: number;
}

const STANDARD_PRODUCTS = [
  { id: 'magnet-3x3', name: 'Mini Square Magnet', dim: '3x3"', price: 99, desc: 'Perfect for collages' },
  { id: 'magnet-4x4', name: 'Classic Square Magnet', dim: '4x4"', price: 149, desc: 'Our best seller' },
  { id: 'magnet-heart', name: 'Heart Shape Magnet', dim: '3x3"', price: 179, desc: 'Romantic & Cute' },
  { id: 'print-polaroid', name: 'Polaroid Print', dim: '4x4"', price: 49, desc: 'No Magnet, Just Print' },
  { id: 'strip-2', name: '2 Photo Strip', dim: '2x6"', price: 79, desc: 'Classic Booth Style' },
  { id: 'strip-3', name: '3 Photo Strip', dim: '2x8"', price: 99, desc: 'Extended Strip' }
];

const SPOTIFY_PRODUCTS = [
  { id: 'spotify-print', name: 'Spotify Print', dim: '4x4"', price: 99, desc: 'High Quality Print' },
  { id: 'spotify-magnet', name: 'Spotify Magnet', dim: '4x4"', price: 169, desc: 'Magnetic Backing' }
];

const FONTS = [
  { id: 'sans', name: 'Modern Sans', class: 'font-sans' },
  { id: 'serif', name: 'Elegant Serif', class: 'font-display' },
  { id: 'script', name: 'Handwritten', class: 'italic font-display' },
];

const OCCASIONS = [
  "Birthday", "Anniversary", "Wedding", "Engagement", "Proposal", 
  "Couple", "Friendship", "Parents", "Long Distance", "Custom"
];

const SUGGESTIONS_MAP: Record<string, string[]> = {
  "Birthday": ["Happy Birthday 🎉", "Making Memories Since [Year]", "Cheers to Another Year", "Birthday Vibes", "Forever Young"],
  "Anniversary": ["Happy Anniversary ❤️", "Together Since [Year]", "Growing Old Together", "Our Love Story", "Still in Love"],
  "Wedding": ["Just Married", "Mr & Mrs [Name]", "Save The Date", "A New Beginning", "Forever Starts Today"],
  "Engagement": ["Engaged 💍", "She Said Yes", "Future Mr & Mrs", "Officially Engaged", "The Beginning of Forever"],
  "Proposal": ["Will You Marry Me?", "She Said Yes ❤️", "Our Forever Starts Now", "Popped The Question", "Forever Together"],
  "Couple": ["Better Together", "My Forever", "You & Me", "Endless Love", "Soulmates"],
  "Friendship": ["Best Friends Forever", "Partners in Crime", "Friendship Goals", "Forever Friends", "Side by Side"],
  "Parents": ["Best Mom & Dad", "My First Heroes", "Family Forever", "Love You Always", "Home Is You"],
  "Long Distance": ["Distance Means Nothing", "Miles Apart, Hearts Together", "Always Connected", "No Matter The Distance", "Love Knows No Distance"],
  "Custom": ["Your Custom Message", "Made With Love", "Special Moments", "Forever Memory"]
};

export const Customizer = ({ onAddToCart }: { onAddToCart: (item: CartItem) => void }) => {
  const [activeTab, setActiveTab] = useState<'standard' | 'spotify'>('standard');
  const [step, setStep] = useState(1);
  
  const [uploadedImages, setUploadedImages] = useState<(string | null)[]>([null, null, null]);
  const [isUploading, setIsUploading] = useState<boolean[]>([false, false, false]);
  const [isAnyUploading, setIsAnyUploading] = useState(false);
  
  const [selectedStandard, setSelectedStandard] = useState(STANDARD_PRODUCTS[1]);
  const [selectedSpotify, setSelectedSpotify] = useState(SPOTIFY_PRODUCTS[0]);
  const [spotifyDesign, setSpotifyDesign] = useState<'classic' | 'minimal'>('classic');
  const [songName, setSongName] = useState('');
  const [artistName, setArtistName] = useState('');
  const [occasion, setOccasion] = useState('Custom');
  const [text, setText] = useState('');
  const [font, setFont] = useState(FONTS[0]);
  const [isGift, setIsGift] = useState(false);
  const [giftMessage, setGiftMessage] = useState('');
  const [senderName, setSenderName] = useState('');
  const [addGiftWrap, setAddGiftWrap] = useState(false);
  const [addMagnet, setAddMagnet] = useState(false);
  
  const fileInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const getRequiredPhotoCount = () => {
    if (activeTab === 'standard') {
      if (selectedStandard.id === 'strip-2') return 2;
      if (selectedStandard.id === 'strip-3') return 3;
    }
    return 1;
  };

  const requiredPhotos = getRequiredPhotoCount();

  const uploadToCloudinary = async (file: File) => {
    const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "djp9ap3ze";
    const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || "magnova_unsigned";
    
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", uploadPreset);

    try {
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();
      console.log("Cloudinary response:", data);
       return data.secure_url;

      if (!response.ok) {
        console.error("Cloudinary error response:", data);
        throw new Error(data.error?.message || "Cloudinary upload failed");
      }

      if (!data.secure_url) {
        throw new Error("Cloudinary upload failed: No secure URL returned");
      }

      return data.secure_url;
    } catch (error: any) {
      console.error("Cloudinary upload error:", error);
      throw error;
    }
  };

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>, index: number) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const newUploading = [...isUploading];
      newUploading[index] = true;
      setIsUploading(newUploading);
      setIsAnyUploading(true);

      try {
        const url = await uploadToCloudinary(file);
        const newImages = [...uploadedImages];
        newImages[index] = url;
        setUploadedImages(newImages);
      } catch (error) {
        console.error("Image upload failed:", error);
        alert("Image upload failed. Please try again.");
      } finally {
        const newUploading = [...isUploading];
        newUploading[index] = false;
        setIsUploading(newUploading);
        setIsAnyUploading(newUploading.some(u => u));
      }
    }
  };

  const getPrice = () => {
  let basePrice = activeTab === 'standard'
    ? selectedStandard.price
    : selectedSpotify.price;

  const personalizationCost = text.trim() ? 30 : 0;
  const giftWrapCost = (isGift && addGiftWrap) ? 30 : 0;

  const magnetCost =
    activeTab === 'spotify' && addMagnet ? 49 : 0;

  return basePrice + personalizationCost + giftWrapCost + magnetCost;
};

  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    const currentImages = uploadedImages.slice(0, requiredPhotos);
    if (currentImages.some(img => !img)) {
      alert(`Please upload all ${requiredPhotos} photos.`);
      return;
    }
    
    const product = activeTab === 'standard' ? selectedStandard : selectedSpotify;
    const finalImages = uploadedImages.slice(0, requiredPhotos) as string[];

    onAddToCart({
      id: product.id,
      cartId: Date.now().toString(),
      name: product.name,
      type: activeTab,
      variant: product.dim,
      price: getPrice(),
      image: finalImages[0] || null,
      images: finalImages,
      customText: text,
      fontStyle: font.name,
      spotifyDesign: activeTab === 'spotify' ? spotifyDesign : undefined,
      songName: activeTab === 'spotify' ? songName : undefined,
      artistName: activeTab === 'spotify' ? artistName : undefined,
      quantity: 1,
      giftDetails: isGift ? {
        isGift: true,
        message: giftMessage,
        sender: senderName,
        wrap: addGiftWrap
      } : undefined
    });
    
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);

    // Reset
    setStep(1);
    setUploadedImages([null, null, null]);
    setText('');
    setSongName('');
    setArtistName('');
    setIsGift(false);
  };

  return (
    <section id="customizer" className="py-32 bg-brand-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-secondary/10 rounded-full blur-[120px] -mr-40 -mt-40"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-zinc-100/30 rounded-full blur-[120px] -ml-40 -mb-40"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <Badge variant="primary" className="mb-6">Design Studio</Badge>
          <h2 className="text-5xl md:text-6xl font-display font-bold text-brand-primary mb-6 tracking-tight">Create Your Masterpiece</h2>
          <p className="text-zinc-500 text-xl font-light max-w-2xl mx-auto">Choose your canvas, upload your memories, and let us handle the rest.</p>
        </div>

        {/* Product Type Tabs */}
        <div className="flex justify-center mb-20">
          <div className="glass p-2 rounded-[2rem] flex gap-2 shadow-premium">
            <button
              onClick={() => { setActiveTab('standard'); setStep(1); }}
              className={`px-10 py-4 rounded-[1.5rem] text-sm font-bold uppercase tracking-widest transition-all duration-500 ${activeTab === 'standard' ? 'bg-brand-primary text-white shadow-xl shadow-zinc-900/20' : 'text-zinc-400 hover:text-brand-primary hover:bg-white/50'}`}
            >
              Classic Magnets
            </button>
            <button
              onClick={() => { setActiveTab('spotify'); setStep(1); }}
              className={`px-10 py-4 rounded-[1.5rem] text-sm font-bold uppercase tracking-widest transition-all duration-500 ${activeTab === 'spotify' ? 'bg-brand-primary text-white shadow-xl shadow-zinc-900/20' : 'text-zinc-400 hover:text-brand-primary hover:bg-white/50'}`}
            >
              Spotify Prints
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-start">
            {/* Left Column: Customization Steps */}
            <div className="space-y-10">
              {/* Step 1: Product Selection */}
              <motion.div 
                layout
                className={`p-10 rounded-[3rem] border transition-all duration-700 ${step === 1 ? 'border-brand-secondary bg-white shadow-premium ring-1 ring-brand-secondary/20' : 'border-zinc-100 bg-white/50 backdrop-blur-sm'}`}
              >
                <div className="flex items-center gap-6 mb-10">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-display font-bold text-2xl shadow-inner transition-all duration-500 ${step === 1 ? 'bg-brand-primary text-white shadow-zinc-900/30' : 'bg-zinc-100 text-zinc-400'}`}>01</div>
                  <div>
                    <h3 className="text-2xl font-display font-bold text-brand-primary">Select Variant</h3>
                    <p className="text-[10px] text-zinc-400 uppercase tracking-[0.2em] font-bold">Choose your canvas size</p>
                  </div>
                </div>
                
                {step === 1 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {(activeTab === 'standard' ? STANDARD_PRODUCTS : SPOTIFY_PRODUCTS).map((p) => (
                      <button 
                        key={p.id}
                        onClick={() => { 
                          if(activeTab === 'standard') setSelectedStandard(p); 
                          else setSelectedSpotify(p);
                        }}
                        className={`p-6 rounded-3xl border text-left transition-all duration-500 relative overflow-hidden group ${(activeTab === 'standard' ? selectedStandard.id : selectedSpotify.id) === p.id ? 'border-brand-primary bg-brand-secondary/5 ring-1 ring-brand-primary/20' : 'border-zinc-100 hover:border-brand-secondary bg-white hover:shadow-xl hover:-translate-y-1'}`}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div className="font-display font-bold text-brand-primary text-lg group-hover:text-brand-primary transition-colors">{p.name}</div>
                          {(activeTab === 'standard' ? selectedStandard.id : selectedSpotify.id) === p.id && <div className="w-3 h-3 rounded-full bg-brand-primary shadow-lg shadow-brand-primary/50"></div>}
                        </div>
                        <div className="text-[10px] text-zinc-400 mb-6 font-bold uppercase tracking-widest">{p.dim} • {p.desc}</div>
                        <div className="font-display font-bold text-brand-primary bg-white inline-block px-4 py-1.5 rounded-xl text-sm shadow-sm">₹{p.price}</div>
                      </button>
                    ))}
                  </div>
                )}
                {step === 1 && (
                   <Button 
                     onClick={() => setStep(2)}
                     className="w-full mt-10"
                     size="lg"
                     icon={<ArrowRight size={20} />}
                   >
                     Continue Customizing
                   </Button>
                )}
              </motion.div>

              {/* Step 2: Upload & Details */}
              <motion.div 
                layout
                className={`p-10 rounded-[3rem] border transition-all duration-700 ${step === 2 ? 'border-brand-secondary bg-white shadow-premium ring-1 ring-brand-secondary/20' : 'border-zinc-100 bg-white/50 backdrop-blur-sm'}`}
              >
                <div className="flex items-center gap-6 mb-10">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-display font-bold text-2xl shadow-inner transition-all duration-500 ${step === 2 ? 'bg-brand-primary text-white shadow-zinc-900/30' : 'bg-zinc-100 text-zinc-400'}`}>02</div>
                  <div>
                    <h3 className="text-2xl font-display font-bold text-brand-primary">Personalize</h3>
                    <p className="text-[10px] text-zinc-400 uppercase tracking-[0.2em] font-bold">Upload and add your touch</p>
                  </div>
                </div>
                
                {step === 2 && (
                  <div className="space-y-10">
                    {/* Image Upload Grid */}
                    <div className="grid grid-cols-1 gap-6">
                      {Array.from({ length: requiredPhotos }).map((_, index) => (
                        <div 
                          key={index}
                          onClick={() => !isUploading[index] && fileInputRefs.current[index]?.click()}
                          className={`
                            border-2 border-dashed rounded-[2rem] p-10 text-center cursor-pointer transition-all duration-500 group relative overflow-hidden
                            ${uploadedImages[index] ? 'border-emerald-500 bg-emerald-50/10' : 'border-zinc-100 hover:border-brand-secondary hover:bg-brand-secondary/5'}
                          `}
                        >
                          {isUploading[index] ? (
                            <div className="flex flex-col items-center justify-center py-4">
                              <div className="w-10 h-10 border-4 border-brand-primary border-t-transparent rounded-full animate-spin mb-4"></div>
                              <p className="text-sm font-bold text-brand-primary uppercase tracking-widest">Uploading Memory...</p>
                            </div>
                          ) : uploadedImages[index] ? (
                            <div className="flex items-center justify-center gap-8">
                              <div className="relative">
                                <img src={uploadedImages[index]!} alt={`Uploaded ${index + 1}`} className="w-24 h-24 object-cover rounded-2xl shadow-premium border-4 border-white" />
                                <div className="absolute -top-2 -right-2 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-lg">
                                  <Check size={16} strokeWidth={3} />
                                </div>
                              </div>
                              <div className="text-left">
                                <p className="font-display font-bold text-brand-primary text-xl">Photo {index + 1} Ready</p>
                                <p className="text-xs text-zinc-400 font-medium mt-1">Click to replace with another memory</p>
                              </div>
                            </div>
                          ) : (
                            <>
                              <div className="w-20 h-20 bg-zinc-50 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:bg-brand-secondary/20 group-hover:scale-110 transition-all duration-500 shadow-inner">
                                <Upload className="text-zinc-400 group-hover:text-brand-primary" size={32} strokeWidth={1.5} />
                              </div>
                              <h4 className="font-display font-bold text-brand-primary text-xl">Upload Photo {requiredPhotos > 1 ? index + 1 : ''}</h4>
                              <p className="text-xs text-zinc-400 mt-2 font-medium uppercase tracking-widest">High resolution recommended for best results</p>
                            </>
                          )}
                          <input 
                            type="file" 
                            ref={el => fileInputRefs.current[index] = el} 
                            className="hidden" 
                            accept="image/*" 
                            onChange={(e) => handleImageUpload(e, index)} 
                          />
                        </div>
                      ))}
                    </div>

                    {/* Spotify Fields */}
                    {activeTab === 'spotify' && (
                      <div className="space-y-6 pt-10 border-t border-zinc-100">
                        <div className="grid grid-cols-2 gap-4 mb-6">
                          {['classic', 'minimal'].map(design => (
                            <button 
                              key={design}
                              onClick={() => setSpotifyDesign(design as any)}
                              className={`p-5 rounded-2xl border text-center transition-all duration-500 font-bold uppercase tracking-widest text-[10px] ${spotifyDesign === design ? 'border-brand-primary bg-brand-primary text-white shadow-xl' : 'border-zinc-100 text-zinc-400 hover:bg-zinc-50'}`}
                            >
                              {design} Player
                            </button>
                          ))}
                        </div>
                        <Input label="Song Name" value={songName} onChange={(e) => setSongName(e.target.value)} placeholder="e.g. Perfect" />
                        <Input label="Artist Name" value={artistName} onChange={(e) => setArtistName(e.target.value)} placeholder="e.g. Ed Sheeran" />
                      {/* Magnet Add-on */}
<div
  onClick={() => setAddMagnet(!addMagnet)}
  className={`p-6 rounded-2xl border cursor-pointer transition-all duration-500 flex items-center justify-between ${
    addMagnet
      ? "border-brand-primary bg-brand-secondary/5"
      : "border-zinc-100 bg-white"
  }`}
>
  <div className="flex items-center gap-4">
    <div
      className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center ${
        addMagnet
          ? "bg-brand-primary border-brand-primary"
          : "border-zinc-200"
      }`}
    >
      {addMagnet && <Check size={14} className="text-white" />}
    </div>

    <span className="font-bold text-brand-primary text-sm">
      Add Magnet Backing
    </span>
  </div>

  <Badge variant="warning">+₹49</Badge>
</div></div>
                    )}

                    {/* Standard Text */}
                    {activeTab === 'standard' && (
                      <div className="space-y-6 pt-10 border-t border-zinc-100">
                        <div className="flex justify-between items-center mb-2">
                          <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Custom Message</label>
                          <Badge variant="secondary" className="text-[8px] bg-brand-secondary/20 text-brand-primary border-brand-secondary/10">+₹30</Badge>
                        </div>
                        <Input 
                          value={text} 
                          onChange={(e) => setText(e.target.value)} 
                          placeholder="Type your message here..." 
                        />
                        <div className="flex flex-wrap gap-2">
                          {SUGGESTIONS_MAP[occasion].map(sugg => (
                            <button 
                              key={sugg} 
                              onClick={() => setText(sugg)} 
                              className="px-4 py-2 rounded-xl bg-white border border-zinc-100 text-zinc-500 text-[10px] font-bold uppercase tracking-widest hover:border-brand-300 hover:text-brand-700 transition-all shadow-sm"
                            >
                              {sugg}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <Button 
                      onClick={() => setStep(3)}
                      className="w-full"
                      size="lg"
                      disabled={!uploadedImages.slice(0, requiredPhotos).every(img => img)}
                    >
                      Final Touches <ArrowRight size={20} className="ml-2" />
                    </Button>
                  </div>
                )}
              </motion.div>

              {/* Step 3: Gift Option */}
              <motion.div 
                layout
                className={`p-10 rounded-[3rem] border transition-all duration-700 ${step === 3 ? 'border-brand-secondary bg-white shadow-premium ring-1 ring-brand-secondary/20' : 'border-zinc-100 bg-white/50 backdrop-blur-sm'}`}
              >
                <div className="flex items-center gap-6 mb-10">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-display font-bold text-2xl shadow-inner transition-all duration-500 ${step === 3 ? 'bg-brand-primary text-white shadow-zinc-900/30' : 'bg-zinc-100 text-zinc-400'}`}>03</div>
                  <div>
                    <h3 className="text-2xl font-display font-bold text-brand-primary">Gifting</h3>
                    <p className="text-[10px] text-zinc-400 uppercase tracking-[0.2em] font-bold">Make it a surprise</p>
                  </div>
                </div>
                
                {step === 3 && (
                  <div className="space-y-8">
                    <div 
                      onClick={() => setIsGift(!isGift)}
                      className={`p-8 rounded-[2rem] border cursor-pointer transition-all duration-500 flex items-center justify-between ${isGift ? 'border-brand-primary bg-brand-secondary/5' : 'border-zinc-100 bg-zinc-50/50 hover:bg-white'}`}
                    >
                      <div className="flex items-center gap-6">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 ${isGift ? 'bg-brand-primary text-white shadow-xl shadow-brand-primary/20' : 'bg-white text-zinc-400 shadow-sm'}`}>
                          <Gift size={24} strokeWidth={1.5} />
                        </div>
                        <div>
                          <h4 className="font-display font-bold text-xl text-brand-primary">Is this a gift?</h4>
                          <p className="text-xs text-zinc-500 font-medium">Add a message and premium wrap</p>
                        </div>
                      </div>
                      <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-500 ${isGift ? 'border-brand-primary bg-brand-primary scale-110' : 'border-zinc-200'}`}>
                        {isGift && <Check size={16} className="text-white" strokeWidth={3} />}
                      </div>
                    </div>

                    <AnimatePresence>
                      {isGift && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                          className="space-y-6 overflow-hidden"
                        >
                          <Input label="Sender Name" value={senderName} onChange={(e) => setSenderName(e.target.value)} placeholder="From (Your Name)" />
                          <div className="space-y-2">
                            <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Gift Message</label>
                            <textarea 
                              value={giftMessage} onChange={(e) => setGiftMessage(e.target.value)} 
                              placeholder="Write a heartfelt note..." rows={3}
                              className="w-full px-5 py-4 rounded-2xl border border-zinc-100 bg-zinc-50 focus:bg-white focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10 outline-none transition-all font-medium resize-none"
                            />
                          </div>
                          <div 
                            onClick={() => setAddGiftWrap(!addGiftWrap)}
                            className={`p-6 rounded-2xl border cursor-pointer transition-all duration-500 flex items-center justify-between ${addGiftWrap ? 'border-brand-primary bg-brand-secondary/5' : 'border-zinc-100 bg-white'}`}
                          >
                            <div className="flex items-center gap-4">
                              <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${addGiftWrap ? 'bg-brand-primary border-brand-primary' : 'border-zinc-200'}`}>
                                {addGiftWrap && <Check size={14} className="text-white" strokeWidth={3} />}
                              </div>
                              <span className="font-bold text-brand-primary text-sm tracking-wide">Add Premium Gift Wrap</span>
                            </div>
                            <Badge variant="warning">+₹30</Badge>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="pt-10 border-t border-zinc-100 flex justify-between items-center">
                      <div className="flex flex-col">
                        <div className="text-zinc-400 font-bold uppercase tracking-widest text-[10px] mb-1">Total Price</div>
                        <span className="text-emerald-500 font-bold text-[10px] uppercase tracking-widest">Special Offer Applied</span>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="text-zinc-400 line-through text-sm">₹{Math.round(getPrice() * 1.5)}</span>
                        <div className="text-4xl font-display font-bold text-brand-primary">₹{getPrice()}</div>
                      </div>
                    </div>

                    <Button 
                      onClick={handleAddToCart} 
                      className={`w-full transition-all duration-500 ${isAdded ? 'bg-emerald-500 hover:bg-emerald-600' : ''}`} 
                      size="lg" 
                      disabled={isAnyUploading}
                      icon={isAdded ? <Check size={20} /> : <ShoppingBag size={20} />}
                    >
                      {isAnyUploading ? 'Uploading...' : isAdded ? 'Added to Cart' : 'Add to Cart'}
                    </Button>
                  </div>
                )}
              </motion.div>
            </div>

            {/* Right Column: Live Preview */}
            <div className="lg:sticky lg:top-32 h-fit">
              <div className="bg-white rounded-[4rem] p-12 border border-zinc-100 shadow-premium relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-96 h-96 bg-brand-50 rounded-full blur-[100px] -mr-20 -mt-20 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-zinc-50 rounded-full blur-[80px] -ml-20 -mb-20 pointer-events-none"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-center gap-2 mb-12">
                    <span className="w-2 h-2 bg-brand-500 rounded-full animate-pulse"></span>
                    <h3 className="text-center text-zinc-400 font-bold uppercase tracking-[0.3em] text-[10px]">Live Masterpiece Preview</h3>
                  </div>
                  
                  <div className="relative mx-auto shadow-premium bg-white p-4 rounded-sm transform transition-all duration-1000 group-hover:scale-[1.05] group-hover:rotate-1" style={{ 
                    width: activeTab === 'standard' && (selectedStandard.id === 'strip-2' || selectedStandard.id === 'strip-3') ? '180px' : '100%',
                    maxWidth: activeTab === 'standard' && (selectedStandard.id === 'strip-2' || selectedStandard.id === 'strip-3') ? '180px' : '400px',
                    aspectRatio: activeTab === 'standard' ? (selectedStandard.id === 'strip-3' ? '1/4' : selectedStandard.id === 'strip-2' ? '1/3' : '1/1') : '1/1'
                  }}>
                    <svg width="0" height="0" className="absolute">
                      <defs>
                        <clipPath id="heart-clip-customizer" clipPathUnits="objectBoundingBox">
                          <path d="M0.5,0.9 C0.2,0.7,0,0.5,0,0.3 A0.25,0.25,0,0,1,0.5,0.3 A0.25,0.25,0,0,1,1,0.3 C1,0.5,0.8,0.7,0.5,0.9 Z" />
                        </clipPath>
                      </defs>
                    </svg>
                    <div className="relative w-full h-full bg-zinc-50 overflow-hidden flex flex-col" style={{
                      clipPath: activeTab === 'standard' && selectedStandard.id === 'magnet-heart' ? 'url(#heart-clip-customizer)' : 'none'
                    }}>
                      {activeTab === 'standard' ? (
                        <>
                          {(selectedStandard.id === 'strip-2' || selectedStandard.id === 'strip-3') ? (
                             <div className={`flex flex-col gap-1.5 w-full ${text ? 'h-[88%]' : 'h-full'}`}>
                               {Array.from({ length: selectedStandard.id === 'strip-3' ? 3 : 2 }).map((_, idx) => (
                                 <div key={idx} className="relative flex-1 w-full bg-zinc-100 overflow-hidden">
                                   {uploadedImages[idx] ? (
                                     <img src={uploadedImages[idx]!} alt={`Preview ${idx+1}`} className="w-full h-full object-cover" />
                                   ) : (
                                     <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-200">
                                       <Camera size={24} strokeWidth={1} />
                                     </div>
                                   )}
                                 </div>
                               ))}
                             </div>
                          ) : (
                            <div className={`relative w-full transition-all duration-500 ${text ? 'h-[82%]' : 'h-full'}`}>
                              {uploadedImages[0] ? (
                                <img src={uploadedImages[0]!} alt="Preview" className="w-full h-full object-cover" />
                              ) : (
                                <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-200 bg-zinc-50">
                                  <Camera size={64} strokeWidth={1} />
                                  <p className="text-[10px] font-bold uppercase tracking-widest mt-4">Upload Your Memory</p>
                                </div>
                              )}
                              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/20 pointer-events-none mix-blend-overlay"></div>
                            </div>
                          )}

                          {text && (
                            <div className={`${(selectedStandard.id === 'strip-2' || selectedStandard.id === 'strip-3') ? 'h-[12%]' : 'h-[18%]'} w-full bg-white flex items-center justify-center px-4`}>
                              <p className={`text-zinc-900 text-center leading-tight break-words w-full ${font.class}`} style={{ fontSize: 'clamp(10px, 1.2vw, 20px)' }}>
                                {text}
                              </p>
                            </div>
                          )}
                        </>
                      ) : (
                        <div className="relative w-full h-full bg-white">
                          <img 
                            src={spotifyDesign === 'classic' 
                              ? "https://lh3.googleusercontent.com/d/1v0p3dUS_5FDcLQgbLbeuNbH79DkoGIEi" 
                              : "https://lh3.googleusercontent.com/d/1c3Kq56XqeUXyRMGTfFnfBVGmrdsCLFxj"} 
                            alt="Spotify Template" 
                            className="w-full h-full object-contain z-10 relative"
                            referrerPolicy="no-referrer"
                          />
                          {uploadedImages[0] && (
                            <div className="absolute top-[15%] left-[15%] right-[15%] bottom-[40%] z-0">
                               <img src={uploadedImages[0]} className="w-full h-full object-cover" />
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-8 text-center px-4">
                    <p className="text-sm font-bold text-red-500 animate-blink animate-glow-red tracking-wide">
                      Live preview for reference only. Final product may appear more refined.
                    </p>
                  </div>

                  <div className="mt-12 space-y-4">
                    <div className="flex items-center justify-center gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                      <span className="flex items-center gap-2"><Shield size={14} className="text-brand-500" /> Waterproof</span>
                      <span className="flex items-center gap-2"><Package size={14} className="text-brand-500" /> Strong Magnet</span>
                      <span className="flex items-center gap-2"><Star size={14} className="text-brand-500" /> HD Print</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
};
