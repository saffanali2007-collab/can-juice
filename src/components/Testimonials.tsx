import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Heart } from 'lucide-react';
import { CartoonBlueberry, CartoonGreenApple, CartoonMango } from './CartoonFruits';

const testimonials = [
  {
    name: 'Umer',
    text: 'Loved both flavours but Neon Apple tops the other one right now. We tried it after dinner instead of soft drinks and honestly... we’re choosing this fusion every time now.',
    subtext: 'Will order again InshaAllah ❤️',
    color: '#32CD32', // Apple Green
    Component: CartoonGreenApple
  },
  {
    name: 'Shahmir',
    text: 'ngl didn’t expect much at first but this actually surprised me 😭 the Neon Apple one just tastes clean and refreshing, not heavy or overly sweet like most drinks.',
    subtext: 'pretty solid stuff, will be ordering again InshaAllah',
    color: '#32CD32',
    Component: CartoonGreenApple
  },
  {
    name: 'Abdullah',
    text: 'I dont drink cold drinks but this one was really good, carbonation was on point, flavor magic was real',
    color: '#1a6fff', // Primary Blue
    Component: CartoonBlueberry
  },
  {
    name: 'Affan',
    text: 'Really liked that one ❤️❤️ keep it up mate',
    color: '#FF8C00', // Mango Orange
    Component: CartoonMango
  },
  {
    name: 'Happy User',
    text: 'Enjoyed the Apple essence!! Keep it up, definitely worth it 💙💚',
    color: '#32CD32',
    Component: CartoonGreenApple
  },
  {
    name: 'Flavor Fan',
    text: 'Hey, i tried the new Sunset Fusion flavour, loved it and i think im getting addicted to the essence. Need moreeeeee of em',
    color: '#FF8C00',
    Component: CartoonMango
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-48 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <h2 className="text-display">Voices of <span className="text-primary italic">Can</span>.</h2>
          <p className="text-slate-400 uppercase tracking-[0.3em] text-[10px] font-bold mt-4">REAL VIBES ONLY 💬</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="p-8 bg-slate-50 rounded-[40px] border border-slate-100 flex flex-col items-center text-center shadow-sm"
            >
                <div 
                  className="w-16 h-16 mb-6 rounded-2xl flex items-center justify-center p-3 bg-white border border-slate-100 shadow-sm"
                >
                  <t.Component />
                </div>
                <div className="mb-4">
                  <h4 className="font-black uppercase tracking-widest text-slate-900 text-xs">{t.name}</h4>
                  <div className="flex gap-1 justify-center mt-1">
                    {[1,2,3].map(s => <Heart key={s} className="w-2 h-2 fill-primary text-primary" />)}
                  </div>
                </div>
                <p className="text-sm text-slate-500 font-medium italic leading-relaxed">"{t.text}"</p>
                {t.subtext && (
                   <p className="text-[10px] text-primary font-bold uppercase mt-4 tracking-widest">{t.subtext}</p>
                )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
