import React from 'react';
import { Instagram, Facebook, Twitter, Youtube } from 'lucide-react';
import Branding from './Branding';

const Footer: React.FC = () => {
  return (
    <footer className="py-24 px-6 border-t border-slate-100 relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto relative z-20">
        <div className="grid md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-2">
            <Branding size="lg" className="mb-6" />
            <p className="text-slate-400 max-w-sm leading-relaxed text-sm font-medium">
              Redefining the carbonated experience with signature essences and premium craftsmanship.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-8 uppercase tracking-widest text-[10px] text-slate-900">Navigation</h4>
            <ul className="space-y-4 text-slate-400 text-xs font-bold">
              <li><a href="#" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#products" className="hover:text-primary transition-colors">Our Flavors</a></li>
              <li><a href="#gallery" className="hover:text-primary transition-colors">Gallery</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-8 uppercase tracking-widest text-[10px] text-slate-900">Connect</h4>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/canjuicee?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-slate-100 flex items-center justify-center hover:bg-primary hover:text-white transition-all group"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/share/p/1KDu3pZGT9/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-slate-100 flex items-center justify-center hover:bg-primary hover:text-white transition-all group"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
            <div className="mt-12">
              <h4 className="font-bold mb-4 uppercase tracking-widest text-[10px] text-slate-900">Newsletter</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Email"
                  className="bg-slate-50 border border-slate-100 rounded-2xl px-4 py-2 text-xs focus:outline-none focus:border-primary w-full"
                />
                <button className="bg-primary px-6 py-2 rounded-2xl text-[10px] font-bold text-white uppercase tracking-widest">Join</button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-slate-50 gap-4">
          <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest">© {new Date().getFullYear()} CÁN-JUICE. All rights reserved.</p>
          <div className="flex gap-8 text-[10px] text-slate-300 font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
          </div>
        </div>
      </div>
      
      {/* Background Text */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-[15vw] font-black text-white/[0.02] select-none pointer-events-none">
        REFRESH
      </div>
    </footer>
  );
};

export default Footer;
