import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Zap, Leaf, Droplets } from 'lucide-react';
import { CartoonBlueberry, CartoonGreenApple, CartoonMango, CartoonPeach } from './CartoonFruits';

const About: React.FC = () => {
  const features = [
    {
      icon: <Droplets className="w-8 h-8 text-primary" />,
      title: 'Bouncy Bubbles',
      description: 'High-pop carbonation engineered for a sharp, refreshing tickle in every single sip!',
    },
    {
      icon: <Leaf className="w-8 h-8 text-primary" />,
      title: 'Signature Essences',
      description: 'Expertly crafted fruit fusions that deliver a punchy, unforgettable flavor profile.',
    },
    {
      icon: <Zap className="w-8 h-8 text-primary" />,
      title: 'Flavor Rush',
      description: 'Designed to wake up your senses with a blast of concentrated flavor magic.',
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary" />,
      title: 'Pure Perfection',
      description: 'Rigorous balance-testing ensures every can meets our premium flavor standards.',
    },
  ];

  return (
    <section id="about" className="py-48 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-display mb-10">
              The <span className="text-primary italic">CÁN-JUICE</span> <br />
              Magic.
            </h2>
            <p className="text-base text-slate-500 mb-16 leading-relaxed font-medium max-w-lg">
              We didn't just build a drink. We engineered a <span className="text-primary font-bold">flavor revolution in a can!</span> CÁN-JUICE is all about precision-blended essences and signature fusions.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-x-12 gap-y-12">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="space-y-4"
                >
                  <div className="p-3 bg-slate-50 rounded-2xl w-fit">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-black uppercase text-slate-900">{feature.title}</h3>
                  <p className="text-sm text-slate-400 font-medium leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="relative p-12 bg-slate-50 rounded-[60px]"
          >
            <div className="aspect-[4/5] relative flex items-center justify-center">
                <motion.div
                  animate={{ 
                    y: [0, -15, 0],
                    rotate: [0, 3, -3, 0]
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-full h-full relative"
                >
                  <div className="absolute top-0 right-0 w-32 h-32"><CartoonBlueberry /></div>
                  <div className="absolute bottom-10 left-0 w-40 h-40"><CartoonGreenApple /></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 drop-shadow-2xl">
                     <CartoonMango />
                  </div>
                </motion.div>
            </div>
            
            <div className="absolute -bottom-6 -right-6 p-8 bg-white border border-slate-100 shadow-xl rounded-3xl max-w-[200px]">
               <div className="font-black text-2xl text-primary">100%</div>
               <div className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mt-1">Happiness Flowing</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
