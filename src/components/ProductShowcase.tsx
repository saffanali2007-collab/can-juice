import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Star } from 'lucide-react';
import { CartoonBlueberry, CartoonGreenApple, CartoonMango, CartoonPeach } from './CartoonFruits';

const flavors = [
  {
    id: 'blueberry',
    name: 'Electric Essence',
    color: '#6A5ACD',
    bg: 'from-blue-600/30',
    description: 'Bloop! 🫐 The secret’s in the squeeze. A concentrated fusion of deep blue mystery and high-pop carbonation.',
    Component: CartoonBlueberry,
    stats: { fun: 100, sweetness: 70, zing: 90 }
  },
  {
    id: 'apple',
    name: 'Neon Apple',
    color: '#32CD32',
    bg: 'from-green-600/30',
    description: 'Crunch-less crispness! 🍏 We’ve extracted the soul of the orchard and bubbled it into a neon green masterpiece.',
    Component: CartoonGreenApple,
    stats: { fun: 95, sweetness: 60, zing: 85 }
  },
  {
    id: 'orange',
    name: 'Sunset Fusion',
    color: '#FF8C00',
    bg: 'from-orange-600/30',
    description: 'Peach & Mango undercover! 🧡 A stealthy blend of sunshine essences and aggressive fizz. Don’t blink.',
    Component: CartoonPeach,
    stats: { fun: 100, sweetness: 80, zing: 95 }
  }
];

const ProductShowcase: React.FC = () => {
  const [activeFlavor, setActiveFlavor] = useState(flavors[0]);

  return (
    <section id="products" className="py-48 relative overflow-hidden transition-colors duration-1000">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-display"
          >
            Fruity <span className="text-primary italic">Vibes</span> Only!
          </motion.h2>
          <p className="text-slate-400 mt-6 uppercase tracking-[0.4em] text-[10px] font-bold">Pop, Sip, and Smile! ✨</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-24 items-center">
          {/* Left: The Playful Frame */}
          <div className="relative h-full flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFlavor.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.5 }}
                className="relative w-full max-w-md aspect-square rounded-[60px] bg-slate-50 flex items-center justify-center p-12 border border-slate-100"
              >
                <activeFlavor.Component className="w-2/3 h-2/3 drop-shadow-xl" />
              </motion.div>
            </AnimatePresence>

            {/* Flavor Selector Dots */}
            <div className="absolute -right-8 top-1/2 -translate-y-1/2 flex flex-col gap-4">
              {flavors.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setActiveFlavor(f)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    activeFlavor.id === f.id ? 'scale-125' : 'bg-slate-200 hover:bg-slate-300'
                  }`}
                  style={{ backgroundColor: activeFlavor.id === f.id ? f.color : '' }}
                />
              ))}
            </div>
          </div>

          {/* Right: Info */}
          <div className="flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFlavor.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <h3 className="text-4xl font-black uppercase mb-6" style={{ color: activeFlavor.color }}>
                  {activeFlavor.name}
                </h3>
                <p className="text-base text-slate-500 mb-10 leading-relaxed max-w-sm">
                  {activeFlavor.description}
                </p>

                <div className="space-y-6 mb-12 max-w-sm">
                  {Object.entries(activeFlavor.stats).map(([key, value]) => (
                    <div key={key}>
                      <div className="flex justify-between text-[10px] uppercase tracking-widest mb-2 font-bold text-slate-400">
                        <span>{key}</span>
                        <span>{value}%</span>
                      </div>
                      <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${value}%` }}
                          transition={{ duration: 1 }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: activeFlavor.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-4">
                  <button 
                    className="btn-primary"
                    style={{ backgroundColor: activeFlavor.color }}
                  >
                    Add to Cart
                  </button>
                  <button className="px-8 py-3 border border-slate-200 rounded-full font-bold text-slate-400 hover:text-slate-900 transition-all text-sm">
                    View Details
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
