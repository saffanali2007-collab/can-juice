import React from 'react';
import { motion } from 'motion/react';

interface BrandingProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const Branding: React.FC<BrandingProps> = ({ className = '', size = 'md' }) => {
  const sizes = {
    sm: 'text-xl',
    md: 'text-2xl md:text-3xl',
    lg: 'text-4xl md:text-5xl'
  };

  const iconSizes = {
    sm: 'w-5 h-5',
    md: 'w-7 h-7',
    lg: 'w-10 h-10'
  };

  return (
    <motion.div
      className={`font-black tracking-tighter uppercase flex items-center gap-2 ${sizes[size]} ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className={`${iconSizes[size]} bg-primary rounded-lg flex items-center justify-center p-1 shadow-lg shadow-primary/20`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-white w-full h-full">
          <path d="M5 21V3M19 21V3M5 12h14M5 7h14M5 17h14" />
        </svg>
      </div>
      <div>
        <span className="text-slate-900">CÁN</span>
        <span className="text-primary">-</span>
        <span className="text-slate-900">JUICE</span>
      </div>
      <div className="w-2 h-2 rounded-full bg-primary mt-auto mb-1 animate-pulse" />
    </motion.div>
  );
};

export default Branding;
