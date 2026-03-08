import { useState, useRef, ChangeEvent } from "react";
import { useParams } from "react-router-dom";
import { ShoppingBag, Check, X } from "lucide-react";
import { Button, Input } from "../components/UI";
import { PRODUCTS, SAMPLE_IMAGES } from "../constants";
import { motion, AnimatePresence } from "motion/react";

export const ProductDetail = ({ onAddToCart }: { onAddToCart: (item: any) => void }) => {

const { id } = useParams();
const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];

const [uploadedImages, setUploadedImages] = useState<string[]>([]);
const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
const [customText, setCustomText] = useState("");
const [isAdded, setIsAdded] = useState(false);
const [previewImage, setPreviewImage] = useState<string | null>(null);

const fileInputRef = useRef<HTMLInputElement>(null);
const [addMagnet, setAddMagnet] = useState(false);

const samples = SAMPLE_IMAGES[product.id] || [];
const maxImages =
product.id === "strip-4" ? 4 :
product.id === "strip-3" ? 3 :
1;

const openUpload = (index:number) => {
setSelectedIndex(index);
fileInputRef.current?.click();
};

const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {

if (!e.target.files || !e.target.files[0] || selectedIndex === null) return;

const reader = new FileReader();

reader.onload = () => {

setUploadedImages(prev => {

const newImages = [...prev];
newImages[selectedIndex] = reader.result as string;
return newImages;

});

};

reader.readAsDataURL(e.target.files[0]);

};

  const getPrice = () => {
  const personalizationCost = customText.trim() ? 30 : 0;
  const magnetCost = addMagnet ? 49 : 0;

  return product.price + personalizationCost + magnetCost;
};

  const handleAddToCart = () => {
    if (uploadedImages.length === 0) return;
    
    onAddToCart({
      cartId: `cart-${Date.now()}`,
      id: product.id,
      name: product.name,
      price: getPrice(),
      image: uploadedImages[0],
      customText,
      quantity: 1
    });
    
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

return (

<div className="min-h-screen pt-32 pb-24">

<div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16">

{/* LEFT PREVIEW */}

        <div className="flex justify-center">
          <div className="bg-white rounded-[2rem] p-6 shadow-lg">
            <svg width="0" height="0" className="absolute">
              <defs>
                <clipPath id="heart-clip" clipPathUnits="objectBoundingBox">
                  <path d="M0.5,0.9 C0.2,0.7,0,0.5,0,0.3 A0.25,0.25,0,0,1,0.5,0.3 A0.25,0.25,0,0,1,1,0.3 C1,0.5,0.8,0.7,0.5,0.9 Z" />
                </clipPath>
              </defs>
            </svg>
            <div className="flex flex-col gap-2 items-center">
              {product.category === "Strip" ? (
                [...Array(maxImages)].map((_, index) => (
                  <div
                    key={index}
                    className="w-[140px] h-[160px] border border-zinc-200 rounded-md flex items-center justify-center overflow-hidden"
                  >
                    {uploadedImages[index] ? (
                      <img
                        src={uploadedImages[index]}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-xs text-zinc-500">
                        + Photo {index + 1}
                      </span>
                    )}
                  </div>
                ))
              ) : (
                <div 
                  className="overflow-hidden bg-zinc-50"
                  style={{
                    clipPath: product.id === 'magnet-heart' ? 'url(#heart-clip)' : 'none',
                    width: '240px',
                    height: '240px'
                  }}
                >
                  {uploadedImages[0] ? (
                    <img src={uploadedImages[0]} className="w-full h-full object-cover" />
                  ) : (
                    <img src={product.image} className="w-full h-full object-cover opacity-40 grayscale"/>
                  )}
                </div>
              )}
              {customText && (
                <p className="text-black text-lg mt-2 font-display italic">
                  {customText}
                </p>
              )}
            </div>
            <div className="mt-6 text-center max-w-[280px] mx-auto">
              <p className="text-sm font-bold text-red-500 animate-blink animate-glow-red tracking-wide leading-tight">
                Live preview for reference only. Final product may appear more refined.
              </p>
            </div>

          </div>
        </div>

{/* RIGHT SIDE */}

        <div className="space-y-8">
          <h1 className="text-4xl font-display font-bold text-brand-primary">{product.name}</h1>
          <p className="text-xs text-zinc-400 uppercase tracking-wider mt-1">
          {product.size}
  
</p>
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <span className="text-zinc-400 line-through text-sm">₹{Math.round(getPrice() * 1.5)}</span>
              <div className="text-5xl font-display font-bold text-brand-primary">
                ₹{getPrice()}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-2 py-1 rounded-md uppercase tracking-[0.2em] w-fit">
                Limited Time Offer
              </span>
              {customText.trim() && (
                <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">
                  Includes Customization
                </span>
              )}
            </div>
          </div>

{/* UPLOAD BUTTONS */}

<div className="space-y-4">

{[...Array(maxImages)].map((_, index) => (

<Button
key={index}
onClick={() => openUpload(index)}
className="w-full"

>

Upload Photo {index + 1}

</Button>

))}

<input
type="file"
ref={fileInputRef}
onChange={handleImageUpload}
className="hidden"
accept="image/*"
/>

</div>
{["strip-3", "strip-4", "spotify-card", "magnet-heart"].includes(product.id) && (
<div
  onClick={() => setAddMagnet(!addMagnet)}
  className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer ${
    addMagnet ? "border-black bg-gray-50" : "border-zinc-200"
  }`}
>
  <div className="flex items-center gap-3">
    <div
      className={`w-5 h-5 border rounded flex items-center justify-center ${
        addMagnet
  ? "bg-green-600 text-white border-green-600"
  : ""
      }`}
    >
      {addMagnet && <Check size={12} />}
    </div>

    <div className="flex flex-col">
      <span className="font-medium text-sm">
        Add Magnet Backing
      </span>
      <span className="text-[10px] text-green-600 font-semibold">
        ⭐ Most customers add this
      </span>
    </div>
  </div>

  <span className="text-sm font-bold">+₹49</span>
</div> )}
          {/* CUSTOM TEXT */}
          <div className="space-y-4 pt-6 border-t border-zinc-100">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Custom Message</label>
              <span className="text-[10px] font-bold text-brand-primary bg-brand-secondary/30 px-2 py-0.5 rounded-md">+₹30</span>
            </div>
            <Input
              value={customText}
              onChange={(e)=>setCustomText(e.target.value)}
              placeholder="Type your message here..."
            />
          </div>

          {/* SAMPLE DESIGNS */}
          {samples.length > 0 && (
            <div className="space-y-4 pt-6 border-t border-zinc-100">
              <div>
                <h3 className="text-sm font-bold text-brand-primary uppercase tracking-widest">Sample Designs</h3>
                <p className="text-[10px] text-zinc-400 font-medium">See how your product could look</p>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {samples.map((img, idx) => (
                  <div 
                    key={idx} 
                    className="aspect-square rounded-md overflow-hidden cursor-pointer hover:opacity-80 transition-opacity bg-zinc-100"
                    onClick={() => setPreviewImage(img)}
                  >
                    <img 
                      src={img} 
                      alt={`Sample ${idx + 1}`} 
                      className="w-full h-full object-cover"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ADD TO CART */}

<Button
onClick={handleAddToCart}
icon={<ShoppingBag size={18}/>}
className="w-full"

>

{isAdded ? "Added to Cart" : "Add to Cart"}

</Button>

</div>

</div>

<AnimatePresence>
  {previewImage && (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-10"
      onClick={() => setPreviewImage(null)}
    >
      <button 
        className="absolute top-6 right-6 text-white hover:text-zinc-300 transition-colors"
        onClick={() => setPreviewImage(null)}
      >
        <X size={32} />
      </button>
      <motion.img 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        src={previewImage} 
        alt="Preview" 
        className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        referrerPolicy="no-referrer"
      />
    </motion.div>
  )}
</AnimatePresence>

</div>

);

};
