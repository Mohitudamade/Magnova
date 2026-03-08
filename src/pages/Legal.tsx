import React from 'react';
import { Shield, Check, Mail, Phone, Clock } from 'lucide-react';

export const ReturnPolicy = () => (
  <section className="py-24 bg-brand-background">
    <div className="max-w-3xl mx-auto px-4">
      <h1 className="text-5xl font-display font-bold text-brand-primary mb-12 tracking-tight">Return Policy</h1>
      <div className="prose prose-zinc max-w-none space-y-8 text-zinc-600 leading-relaxed">
        <p className="text-lg font-light">At Magnova, we strive to ensure you are completely satisfied with your purchase. However, due to the personalized nature of our products, we have specific guidelines for returns.</p>
        
        <div className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-soft">
          <h3 className="text-xl font-display font-bold text-brand-primary mb-6">Conditions for Return</h3>
          <ul className="space-y-4">
            <li className="flex gap-4">
              <div className="w-6 h-6 rounded-full bg-brand-secondary/30 flex items-center justify-center shrink-0 mt-1">
                <Check size={14} className="text-brand-primary" />
              </div>
              <span>Returns are accepted <strong>only</strong> for damaged or wrong products received.</span>
            </li>
            <li className="flex gap-4">
              <div className="w-6 h-6 rounded-full bg-brand-secondary/30 flex items-center justify-center shrink-0 mt-1">
                <Check size={14} className="text-brand-primary" />
              </div>
              <span>You must report the issue within <strong>24–48 hours</strong> of delivery.</span>
            </li>
            <li className="flex gap-4">
              <div className="w-6 h-6 rounded-full bg-brand-secondary/30 flex items-center justify-center shrink-0 mt-1">
                <Check size={14} className="text-brand-primary" />
              </div>
              <span>An <strong>unboxing video</strong> is mandatory as proof of damage or missing items. Without this, we cannot process the return.</span>
            </li>
            <li className="flex gap-4">
              <div className="w-6 h-6 rounded-full bg-brand-secondary/30 flex items-center justify-center shrink-0 mt-1">
                <Check size={14} className="text-brand-primary" />
              </div>
              <span>Customized products (with personal photos/text) are <strong>non-returnable</strong> unless they arrive damaged or defective.</span>
            </li>
          </ul>
        </div>

        <h3 className="text-xl font-display font-bold text-brand-primary mt-12 mb-4">How to Initiate a Return</h3>
        <p className="font-light">Please contact our support team at <a href="mailto:officialmagnova.co@gmail.com" className="text-brand-primary font-bold hover:underline">officialmagnova.co@gmail.com</a> with your order ID and the unboxing video.</p>
      </div>
    </div>
  </section>
);

export const RefundPolicy = () => (
  <section className="py-24 bg-brand-background">
    <div className="max-w-3xl mx-auto px-4">
      <h1 className="text-5xl font-display font-bold text-brand-primary mb-12 tracking-tight">Refund Policy</h1>
      <div className="prose prose-zinc max-w-none space-y-8 text-zinc-600 leading-relaxed">
        <p className="text-lg font-light">Once your return is received and inspected, we will notify you of the approval or rejection of your refund.</p>
        
        <div className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-soft">
          <h3 className="text-xl font-display font-bold text-brand-primary mb-6">Refund Process</h3>
          <ul className="space-y-4">
            <li className="flex gap-4">
              <div className="w-6 h-6 rounded-full bg-brand-secondary/30 flex items-center justify-center shrink-0 mt-1">
                <Check size={14} className="text-brand-primary" />
              </div>
              <span>Refunds are processed only after successful verification of the returned item.</span>
            </li>
            <li className="flex gap-4">
              <div className="w-6 h-6 rounded-full bg-brand-secondary/30 flex items-center justify-center shrink-0 mt-1">
                <Check size={14} className="text-brand-primary" />
              </div>
              <span>The refund will be issued to the <strong>original payment mode</strong> used during the purchase.</span>
            </li>
            <li className="flex gap-4">
              <div className="w-6 h-6 rounded-full bg-brand-secondary/30 flex items-center justify-center shrink-0 mt-1">
                <Check size={14} className="text-brand-primary" />
              </div>
              <span>Please allow <strong>5–7 business days</strong> for the refund to reflect in your account after approval.</span>
            </li>
            <li className="flex gap-4">
              <div className="w-6 h-6 rounded-full bg-brand-secondary/30 flex items-center justify-center shrink-0 mt-1">
                <Check size={14} className="text-brand-primary" />
              </div>
              <span>Shipping charges are <strong>non-refundable</strong>, unless the return is due to a company error (e.g., wrong item sent).</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export const PrivacyPolicy = () => (
  <section className="py-24 bg-brand-background">
    <div className="max-w-3xl mx-auto px-4">
      <h1 className="text-5xl font-display font-bold text-brand-primary mb-12 tracking-tight">Privacy Policy</h1>
      <div className="prose prose-zinc max-w-none space-y-10 text-zinc-600 leading-relaxed">
        <p className="text-lg font-light">Your privacy is important to us. This policy outlines how we collect, use, and protect your personal information.</p>
        
        <div className="space-y-12">
          <div className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-soft">
            <h3 className="text-xl font-display font-bold text-brand-primary mb-4">Information Collection</h3>
            <p className="font-light">We collect your name, email address, phone number, and shipping address solely for the purpose of processing and delivering your order.</p>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-soft">
            <h3 className="text-xl font-display font-bold text-brand-primary mb-4">Payment Security</h3>
            <p className="font-light">Your payment details are 100% secure. We do not store your card or banking information. All transactions are handled by our secure payment gateway partners.</p>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-soft">
            <h3 className="text-xl font-display font-bold text-brand-primary mb-4">Data Protection</h3>
            <p className="font-light">We do not sell, trade, or rent your personal identification information to others. Your photos are used strictly for printing your order and are deleted from our systems after a certain period.</p>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-soft">
            <h3 className="text-xl font-display font-bold text-brand-primary mb-4">Cookies</h3>
            <p className="font-light">Our website may use "cookies" to enhance your user experience. You may choose to set your web browser to refuse cookies or to alert you when cookies are being sent.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const Disclaimer = () => (
  <section className="py-24 bg-brand-background">
    <div className="max-w-3xl mx-auto px-4">
      <h1 className="text-5xl font-display font-bold text-brand-primary mb-12 tracking-tight">Disclaimer</h1>
      <div className="prose prose-zinc max-w-none space-y-10 text-zinc-600 leading-relaxed">
        <div className="space-y-12">
          <div className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-soft">
            <h3 className="text-xl font-display font-bold text-brand-primary mb-4">Product Representation</h3>
            <p className="font-light">The product preview on our website is a digital simulation. While we strive for accuracy, the final printed product may have slight variations in color, brightness, and finish due to differences in screen calibration and printing processes.</p>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-soft">
            <h3 className="text-xl font-display font-bold text-brand-primary mb-4">Handmade Variations</h3>
            <p className="font-light">As our magnets are custom-made, minor variations in alignment or cut may occur. These are not considered defects but rather a characteristic of personalized items.</p>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-soft">
            <h3 className="text-xl font-display font-bold text-brand-primary mb-4">Shipping Delays</h3>
            <p className="font-light">Magnova is not responsible for delays caused by courier partners due to unforeseen circumstances, weather conditions, or operational issues. However, we will assist you in tracking your order.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const AboutUs = () => (
  <section className="py-24 bg-brand-background">
    <div className="max-w-3xl mx-auto px-4">
      <h1 className="text-5xl font-display font-bold text-brand-primary mb-12 tracking-tight">About Us</h1>
      <div className="prose prose-zinc max-w-none space-y-8 text-zinc-600 leading-relaxed">
        <p className="text-2xl font-display font-bold text-brand-primary">Welcome to Magnova.</p>
        <p className="text-lg font-light">We believe that memories shouldn't just live on your phone screen. They deserve to be held, seen, and cherished every day.</p>
        <p className="text-lg font-light">Based in India, Magnova is dedicated to transforming your fleeting moments into tangible, premium keepsakes. We specialize in high-quality custom photo magnets that turn your fridge or any magnetic surface into a gallery of your life's best moments.</p>
        
        <div className="bg-brand-primary p-10 rounded-[3rem] text-white shadow-premium relative overflow-hidden my-12">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <p className="text-2xl font-display font-bold mb-4 relative z-10">Our commitment is simple:</p>
          <p className="text-3xl font-display font-bold text-brand-secondary relative z-10">Premium Quality, Emotional Value, and Customer Satisfaction.</p>
        </div>

        <p className="text-lg font-light">Each magnet is crafted with care, using top-grade materials to ensure your memories last a lifetime. Thank you for letting us be a part of your story.</p>
      </div>
    </div>
  </section>
);

export const ContactUs = () => (
  <section className="py-24 bg-brand-background">
    <div className="max-w-3xl mx-auto px-4">
      <h1 className="text-5xl font-display font-bold text-brand-primary mb-12 tracking-tight">Contact Us</h1>
      <div className="grid md:grid-cols-1 gap-12">
        <div className="space-y-12">
          <p className="text-xl text-zinc-500 font-light leading-relaxed">Have a question or need assistance? We're here to help! Reach out to us through any of the channels below.</p>
          
          <div className="grid sm:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-soft hover:shadow-premium transition-all group">
              <div className="w-16 h-16 bg-brand-secondary/30 rounded-2xl flex items-center justify-center text-brand-primary mb-6 group-hover:scale-110 transition-transform">
                <Mail size={28} />
              </div>
              <h3 className="font-display font-bold text-brand-primary text-xl mb-2">Email Us</h3>
              <a href="mailto:officialmagnova.co@gmail.com" className="text-zinc-500 hover:text-brand-primary transition-colors font-medium">officialmagnova.co@gmail.com</a>
              <p className="text-xs text-zinc-400 mt-4 font-bold uppercase tracking-widest">Response within 24 hours</p>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-soft hover:shadow-premium transition-all group">
              <div className="w-16 h-16 bg-brand-secondary/30 rounded-2xl flex items-center justify-center text-brand-primary mb-6 group-hover:scale-110 transition-transform">
                <Clock size={28} />
              </div>
              <h3 className="font-display font-bold text-brand-primary text-xl mb-2">Business Hours</h3>
              <p className="text-zinc-500 font-medium">Monday - Saturday</p>
              <p className="text-zinc-500 font-medium">10:00 AM - 7:00 PM IST</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const TermsOfService = () => (
  <section className="py-24 bg-brand-background">
    <div className="max-w-3xl mx-auto px-4">
      <h1 className="text-5xl font-display font-bold text-brand-primary mb-12 tracking-tight">Terms of Service</h1>
      <div className="prose prose-zinc max-w-none space-y-10 text-zinc-600 leading-relaxed">
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-soft">
            <h3 className="text-xl font-display font-bold text-brand-primary mb-4">1. Introduction</h3>
            <p className="font-light">Welcome to Magnova. By accessing our website and using our services, you agree to comply with and be bound by the following terms and conditions. Please read them carefully.</p>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-soft">
            <h3 className="text-xl font-display font-bold text-brand-primary mb-4">2. Orders and Payments</h3>
            <p className="font-light">All orders placed through our website are subject to acceptance. We reserve the right to refuse any order. Payments must be made in full at the time of purchase through our secure payment gateways.</p>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-soft">
            <h3 className="text-xl font-display font-bold text-brand-primary mb-4">3. Custom Product Policy</h3>
            <p className="font-light">As our products are personalized with your photos and text, it is your responsibility to ensure the quality and accuracy of the content provided. We are not responsible for low-resolution images or spelling errors provided by the customer.</p>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-soft">
            <h3 className="text-xl font-display font-bold text-brand-primary mb-4">4. Shipping and Delivery</h3>
            <p className="font-light">We aim to process and ship orders within 3-5 business days. Delivery times may vary based on your location and courier performance. Magnova is not liable for delays beyond our control.</p>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-soft">
            <h3 className="text-xl font-display font-bold text-brand-primary mb-4">5. Returns and Refunds</h3>
            <p className="font-light">Due to the custom nature of our products, returns are only accepted for damaged or incorrect items. Please refer to our Return and Refund policies for detailed information.</p>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-soft">
            <h3 className="text-xl font-display font-bold text-brand-primary mb-4">6. Intellectual Property</h3>
            <p className="font-light">All content on this website, including designs, text, and logos, is the property of Magnova. You may not use our intellectual property without prior written consent.</p>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-soft">
            <h3 className="text-xl font-display font-bold text-brand-primary mb-4">7. Limitation of Liability</h3>
            <p className="font-light">Magnova shall not be liable for any indirect, incidental, or consequential damages arising from the use of our products or website.</p>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-soft">
            <h3 className="text-xl font-display font-bold text-brand-primary mb-4">8. Contact Information</h3>
            <p className="font-light">If you have any questions regarding these terms, please contact us at <a href="mailto:officialmagnova.co@gmail.com" className="text-brand-primary font-bold hover:underline">officialmagnova.co@gmail.com</a>.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);
