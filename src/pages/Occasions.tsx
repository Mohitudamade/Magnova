import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Star, Gift, GraduationCap, Baby, Music, Camera } from 'lucide-react';
import { Badge, Button } from '../components/UI';

const Occasions = () => {
  const sections = [
    {
      id: 'birthday',
      title: 'Birthday Gifts',
      description: 'Make their special day unforgettable with personalized memory magnets and photo strips.',
      items: ['Personalized memory magnets', 'Photo strips for best friends', 'Spotify memory magnets'],
      image: 'https://images.unsplash.com/photo-1530103862676-fa8c91bbebdd?auto=format&fit=crop&q=80&w=1000',
      icon: Gift,
      color: 'bg-pink-50',
      textColor: 'text-pink-600',
      filter: 'birthday'
    },
    {
      id: 'anniversary',
      title: 'Anniversary & Love',
      description: 'Celebrate your journey together with heart-shaped collages and "Our Song" Spotify magnets.',
      items: ['Heart shape magnets', 'Couple photo collage', 'Spotify "Our Song" magnet'],
      image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=1000',
      icon: Heart,
      color: 'bg-red-50',
      textColor: 'text-red-600',
      filter: 'anniversary'
    },
    {
      id: 'graduation',
      title: 'Graduation',
      description: 'Preserve the milestones of academic success with custom quote magnets and memory strips.',
      items: ['Photo strips of college memories', 'Custom quote magnets'],
      image: 'https://images.unsplash.com/photo-1523050853064-80d83904895d?auto=format&fit=crop&q=80&w=1000',
      icon: GraduationCap,
      color: 'bg-blue-50',
      textColor: 'text-blue-600',
      filter: 'graduation'
    },
    {
      id: 'baby',
      title: 'Baby & New Parents',
      description: 'Capture every precious first moment with milestone magnets and Polaroid-style baby prints.',
      items: ['Baby milestone magnets', 'Polaroid style baby prints'],
      image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=1000',
      icon: Baby,
      color: 'bg-indigo-50',
      textColor: 'text-indigo-600',
      filter: 'baby'
    },
    {
      id: 'festivals',
      title: 'Festivals & Celebrations',
      description: 'From Diwali to Christmas, keep the festive spirit alive with handcrafted memory magnets.',
      items: ['Diwali memories', 'Christmas gifts', 'Rakhi sibling memories'],
      image: 'https://images.unsplash.com/photo-1511278339434-315fa35bc931?auto=format&fit=crop&q=80&w=1000',
      icon: Star,
      color: 'bg-amber-50',
      textColor: 'text-amber-600',
      filter: 'festivals'
    },
    {
      id: 'weddings',
      title: 'Weddings',
      description: 'Elegant "Save the Date" magnets and return gifts that your guests will cherish forever.',
      items: ['Save the date magnets', 'Return gift magnets', 'Couple polaroids'],
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1000',
      icon: Camera,
      color: 'bg-zinc-50',
      textColor: 'text-zinc-600',
      filter: 'wedding'
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-brand-background">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 mb-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Badge variant="primary" className="mb-6">Curated Collections</Badge>
          <h1 className="text-6xl md:text-8xl font-display font-bold text-brand-primary mb-8 leading-tight tracking-tight">
            Moments for Every <br />
            <span className="text-brand-secondary italic">Occasion</span>
          </h1>
          <p className="text-zinc-500 text-xl md:text-2xl font-light max-w-3xl mx-auto leading-relaxed">
            Discover the perfect way to preserve your most cherished memories, tailored for the moments that matter most in life.
          </p>
        </motion.div>
      </section>

      {/* Occasion Sections */}
      <div className="space-y-32">
        {sections.map((section, index) => (
          <section key={section.id} className="max-w-7xl mx-auto px-6">
            <div className={`grid lg:grid-cols-2 gap-16 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={index % 2 === 1 ? 'lg:order-2' : ''}
              >
                <div className="relative group">
                  <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-premium border-8 border-white group-hover:scale-[1.02] transition-transform duration-1000">
                    <img
                      src={section.image}
                      alt={section.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>
                  </div>
                  {/* Decorative element */}
                  <div className={`absolute -bottom-6 -right-6 w-24 h-24 ${section.color} rounded-3xl -z-10 blur-2xl opacity-50`}></div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`space-y-8 ${index % 2 === 1 ? 'lg:order-1' : ''}`}
              >
                <div className="space-y-4">
                  <div className={`w-16 h-16 ${section.color} ${section.textColor} rounded-2xl flex items-center justify-center shadow-soft`}>
                    <section.icon size={32} strokeWidth={1.5} />
                  </div>
                  <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-primary">{section.title}</h2>
                  <p className="text-zinc-500 text-xl font-light leading-relaxed">
                    {section.description}
                  </p>
                </div>

                <ul className="space-y-4">
                  {section.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-4 text-zinc-600 font-medium">
                      <div className={`w-2 h-2 rounded-full ${section.textColor} bg-current opacity-30`}></div>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="pt-6">
                  <Link to={`/shop?occasion=${section.filter}`}>
                    <Button size="lg" className="group">
                      Explore Collection <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </section>
        ))}
      </div>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 mt-40">
        <div className="bg-brand-primary rounded-[4rem] p-16 md:p-24 text-center relative overflow-hidden shadow-premium">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-secondary/10 rounded-full blur-[120px] -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-[120px] -ml-48 -mb-48"></div>
          
          <div className="relative z-10 max-w-3xl mx-auto space-y-10">
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight">
              Ready to create your own <br />
              <span className="text-brand-secondary italic">masterpiece?</span>
            </h2>
            <p className="text-white/60 text-xl font-light leading-relaxed">
              Every memory is unique. Start designing your custom magnets today and bring your digital moments to life.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
              <Link to="/shop">
                <Button size="lg" variant="secondary" className="px-12">
                  Shop All Products
                </Button>
              </Link>
              <Link to="/#customizer">
                <Button size="lg" variant="outline" className="px-12 border-white/20 text-white hover:bg-white/10">
                  Customizer
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Occasions;
