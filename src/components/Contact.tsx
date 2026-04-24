import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Facebook, Phone, MessageCircle, Send, MapPin, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  const contactInfo = [
    { icon: <Instagram className="w-5 h-5" />, label: 'Instagram', value: '@canjuicee', link: 'https://www.instagram.com/canjuicee?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==' },
    { icon: <Facebook className="w-5 h-5" />, label: 'Facebook', value: 'CÁN-JUICE Official', link: 'https://www.facebook.com/share/p/1KDu3pZGT9/' },
    { icon: <Phone className="w-5 h-5" />, label: 'Phone', value: '+9923219222830', link: 'tel:+9923219222830' },
    { icon: <MessageCircle className="w-5 h-5" />, label: 'WhatsApp', value: '+9923219222830', link: 'https://wa.me/9923219222830' },
  ];

  return (
    <section id="contact" className="py-48 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-display mb-10">Get in <span className="text-primary tracking-tighter">Touch</span>.</h2>
            <p className="text-base text-slate-500 mb-16 max-w-md font-medium leading-relaxed">
              Have questions or want to partner with us? Reach out through any of our channels.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {contactInfo.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="p-6 bg-slate-50 rounded-3xl flex items-center gap-4 hover:bg-slate-100 transition-all border border-slate-100"
                >
                  <div className="text-primary">{item.icon}</div>
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">{item.label}</div>
                    <div className="font-bold text-slate-900 text-sm tracking-tight">{item.value}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-12 bg-slate-50 border border-slate-100 rounded-[60px]"
          >
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Full Name</label>
                  <input type="text" className="w-full bg-white border border-slate-100 rounded-2xl px-6 py-3 focus:outline-none focus:border-primary transition-colors text-sm" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Email Address</label>
                  <input type="email" className="w-full bg-white border border-slate-100 rounded-2xl px-6 py-3 focus:outline-none focus:border-primary transition-colors text-sm" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Message</label>
                <textarea rows={4} className="w-full bg-white border border-slate-100 rounded-2xl px-6 py-3 focus:outline-none focus:border-primary transition-colors resize-none text-sm" placeholder="How can we help?"></textarea>
              </div>
              <button className="btn-primary w-full text-sm">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
