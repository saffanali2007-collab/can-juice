import React from 'react';
import { motion } from 'motion/react';
import { CartoonBlueberry, CartoonGreenApple, CartoonMango, CartoonPeach } from './CartoonFruits';

const ingredients = [
  {
    name: 'Wild Blueberries',
    desc: 'Super round and bouncy forest friends.',
    Component: CartoonBlueberry,
    color: '#6A5ACD'
  },
  {
    name: 'Granny Smith',
    desc: 'The crispest green friend you\'ll ever meet!',
    Component: CartoonGreenApple,
    color: '#32CD32'
  },
  {
    name: 'Yummy Mango',
    desc: 'A tropical teardrop full of golden sun.',
    Component: CartoonMango,
    color: '#FFD700'
  },
  {
    name: 'Velvet Peach',
    desc: 'Fuzzy, friendly, and totally adorable.',
    Component: CartoonPeach,
    color: '#FF8C00'
  }
];

const IngredientsShowcase: React.FC = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Perfect Atmospheric Background - Playful Glows */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] bg-primary/20 blur-[180px] rounded-full opacity-30" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <motion.span 
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            className="text-xs uppercase tracking-[0.5em] text-primary font-black mb-4 inline-block bg-primary/10 px-4 py-1 rounded-full"
          >
            THE FRUIT SQUAD 🍓
          </motion.span>
          <h2 className="text-display">Only the <span className="text-primary italic">Cutest</span> Ingredients.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {ingredients.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1, type: "spring" }}
              className="group relative"
            >
              <div className="relative aspect-[3/4] rounded-[50px] overflow-hidden glass-panel p-1 border-white/20 group-hover:border-primary transition-all duration-500 shadow-xl">
                <div className="w-full h-full relative overflow-hidden rounded-[48px] bg-white/5 backdrop-blur-xl flex items-center justify-center p-12 group-hover:bg-white/10 transition-colors">
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: [0, -5, 5, 0] }}
                    className="w-full h-full drop-shadow-2xl"
                  >
                    <item.Component />
                  </motion.div>
                  
                  {/* Floating Shine */}
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <div className="absolute bottom-10 left-10 right-10 text-center">
                  <h4 className="text-xl font-black uppercase mb-2 tracking-tight text-white">{item.name}</h4>
                  <p className="text-xs text-white/50 leading-relaxed font-bold">{item.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IngredientsShowcase;
