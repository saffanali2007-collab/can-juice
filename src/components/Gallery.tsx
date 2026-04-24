import React from 'react';
import { motion } from 'motion/react';
import { CartoonBlueberry, CartoonGreenApple, CartoonPeach } from './CartoonFruits';

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-48 px-6 relative">
      <div className="max-w-7xl mx-auto relative z-10 text-center">
        <div className="mb-24">
            <h2 className="text-display mb-6">The <span className="text-primary italic">Joy</span> of Can.</h2>
            <p className="text-slate-400 uppercase tracking-[0.3em] text-[10px] font-bold">Exploring the Bubbly Universe of Flavor</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="p-12 bg-slate-50 rounded-[60px] border border-slate-100 flex flex-col items-center text-center"
          >
            <div className="w-40 h-40 mb-10 drop-shadow-lg">
                <CartoonBlueberry />
            </div>
            <h3 className="text-2xl font-black uppercase mb-4 text-slate-800">Liquid Fusion</h3>
            <p className="text-sm text-slate-400 font-medium leading-relaxed max-w-[200px]">A concentrated fusion for the bold.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="p-12 bg-slate-50 rounded-[60px] border border-slate-100 flex flex-col items-center text-center"
          >
            <div className="w-40 h-40 mb-10 drop-shadow-lg">
                <CartoonGreenApple />
            </div>
            <h3 className="text-2xl font-black uppercase mb-4 text-slate-800">Green Essence</h3>
            <p className="text-sm text-slate-400 font-medium leading-relaxed max-w-[200px]">Sharp green vibes from the orchard.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-12 bg-slate-50 rounded-[60px] border border-slate-100 flex flex-col items-center text-center"
          >
            <div className="w-40 h-40 mb-10 drop-shadow-lg">
                <CartoonPeach />
            </div>
            <h3 className="text-2xl font-black uppercase mb-4 text-slate-800">Velvet Spark</h3>
            <p className="text-sm text-slate-400 font-medium leading-relaxed max-w-[200px]">Soft landing with a hard fizz.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
