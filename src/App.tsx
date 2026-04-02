import { useState, useEffect, useRef, FormEvent, ReactNode } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { 
  ChevronDown, 
  Leaf, 
  Droplets, 
  Zap, 
  ShieldCheck, 
  Recycle, 
  Heart, 
  Star, 
  Instagram, 
  Twitter, 
  Send,
  Menu,
  X,
  ArrowRight
} from 'lucide-react';

// --- Components ---

const Section = ({ children, className = "", id = "" }: { children: ReactNode, className?: string, id?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section 
      id={id}
      ref={ref}
      className={`py-20 px-6 md:px-12 ${className}`}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? "translateY(0)" : "translateY(30px)",
        transition: "all 0.8s cubic-bezier(0.17, 0.55, 0.55, 1) 0.2s"
      }}
    >
      {children}
    </section>
  );
};

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 30, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const target = new Date();
    target.setDate(target.getDate() + 30);

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = target.getTime() - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-4 mt-8">
      {[
        { label: 'DAYS', value: timeLeft.days },
        { label: 'HOURS', value: timeLeft.hours },
        { label: 'MINUTES', value: timeLeft.minutes },
        { label: 'SECONDS', value: timeLeft.seconds },
      ].map((item, i) => (
        <div key={i} className="flex flex-col items-center justify-center w-20 h-20 md:w-24 md:h-24 glass-card rounded-xl border-green-500/30 glow-green">
          <span className="text-2xl md:text-3xl font-black text-white">{item.value.toString().padStart(2, '0')}</span>
          <span className="text-[10px] text-[#aaaaaa] font-bold tracking-widest">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

const StatItem = ({ target, label, suffix = "" }: { target: number, label: string, suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = target / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, target]);

  return (
    <div ref={ref} className="flex flex-col items-center text-center px-4">
      <span className="text-5xl md:text-6xl font-black text-white mb-2">
        {count}{suffix}
      </span>
      <span className="text-sm md:text-base text-[#aaaaaa] font-medium uppercase tracking-widest">
        {label}
      </span>
    </div>
  );
};

const FAQItem = ({ question, answer }: { question: string, answer: string, key?: any }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`faq-item glass-card rounded-2xl mb-4 transition-all duration-300 ${isOpen ? 'active border-green-500/50' : ''}`}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 text-left"
      >
        <span className="text-lg font-bold text-white">{question}</span>
        <ChevronDown className={`faq-icon text-[#aaaaaa] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div className="faq-answer px-6 pb-6">
        <p className="text-[#aaaaaa] leading-relaxed">{answer}</p>
      </div>
    </div>
  );
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNotify = (e: FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <div className="relative overflow-x-hidden">
      {/* SECTION 1 — STICKY NAVIGATION BAR */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'py-4 bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/5' : 'py-8 bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black tracking-tighter text-white">CAN-JUICE</span>
            <div className="w-2 h-2 rounded-full bg-[#4caf50] shadow-[0_0_10px_#4caf50]" />
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['Home', 'Products', 'About', 'Benefits', 'Reviews', 'Contact'].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-medium text-[#aaaaaa] hover:text-white transition-colors">
                {link}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden md:block px-6 py-2 rounded-full bg-[#4caf50] text-[#0a0a0f] font-bold text-sm glow-green hover:scale-105 transition-transform">
              Get Notified
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-white">
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-[#0a0a0f] border-b border-white/10 p-6 flex flex-col gap-4 md:hidden"
            >
              {['Home', 'Products', 'About', 'Benefits', 'Reviews', 'Contact'].map((link) => (
                <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMobileMenuOpen(false)} className="text-lg font-bold text-white">
                  {link}
                </a>
              ))}
              <button className="w-full py-4 rounded-xl bg-[#4caf50] text-[#0a0a0f] font-bold">
                Get Notified
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* SECTION 2 — HERO */}
      <section id="home" className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20 overflow-hidden">
        {/* Animated Orbs */}
        <div className="orb orb-blue w-[400px] h-[400px] top-[10%] left-[-10%] opacity-40" style={{ animationDelay: '0s' }} />
        <div className="orb orb-green w-[500px] h-[500px] bottom-[10%] right-[-10%] opacity-40" style={{ animationDelay: '2s' }} />
        <div className="orb orb-orange w-[300px] h-[300px] top-[40%] left-[50%] opacity-30" style={{ animationDelay: '4s' }} />

        <div className="relative z-10 max-w-5xl">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-8xl font-black text-white leading-tight mb-6 text-glow-white"
          >
            THE JUICE REVOLUTION IS COMING
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg md:text-2xl font-bold text-[#4caf50] tracking-[0.3em] mb-4"
          >
            CAN-JUICE — PURE | NATURAL | REFRESHING
          </motion.p>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-[#aaaaaa] max-w-2xl mx-auto mb-10"
          >
            Three bold flavors. Zero compromise. Cold-pressed from the finest fruits on earth. Launching soon.
          </motion.p>

          <div className="flex flex-col items-center">
            <Countdown />
            
            <form onSubmit={handleNotify} className="mt-12 flex flex-col md:flex-row gap-4 w-full max-w-lg">
              <input 
                type="email" 
                required
                placeholder="Enter your email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white focus:border-[#4caf50] outline-none transition-all"
              />
              <button className="px-10 py-4 rounded-full bg-[#4caf50] text-[#0a0a0f] font-black glow-green hover:scale-105 transition-transform animate-pulse">
                NOTIFY ME
              </button>
            </form>
            
            <AnimatePresence>
              {submitted && (
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 text-[#4caf50] font-bold"
                >
                  You're on the list! 🎉
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
        >
          <ChevronDown size={40} />
        </motion.div>
      </section>

      {/* SECTION 3 — MARQUEE ANNOUNCEMENT STRIP */}
      <div className="bg-[#0a0a0f] border-y border-white/5 py-4 overflow-hidden">
        <div className="animate-marquee">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-8 px-4 whitespace-nowrap">
              <span className="text-xl font-black text-[#4caf50] text-glow-green">🍏 APPLE GREEN</span>
              <span className="text-white/20">·</span>
              <span className="text-xl font-black text-[#1a6fff] shadow-[0_0_10px_#1a6fff]">🔵 CLASSIC BLUE</span>
              <span className="text-white/20">·</span>
              <span className="text-xl font-black text-[#ff8c00] shadow-[0_0_10px_#ff8c00]">🍑 PEACH ORANGE</span>
              <span className="text-white/20">·</span>
              <span className="text-xl font-black text-white">COMING SOON</span>
              <span className="text-white/20">·</span>
              <span className="text-xl font-black text-[#aaaaaa]">PURE · NATURAL · REFRESHING</span>
              <span className="text-white/20">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 4 — BRAND STORY */}
      <Section id="about" className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8">Born From a Simple Belief</h2>
          <div className="space-y-6 text-[#aaaaaa] text-lg leading-relaxed">
            <p>
              We were tired of "fruit drinks" that were 90% sugar and 10% mystery. The beverage industry had lost its way, trading health for shelf-life and real flavor for chemical substitutes.
            </p>
            <p>
              CAN-JUICE was born in a small kitchen with a simple mission: to put the orchard back into the can. We spent two years perfecting a cold-press process that keeps the nutrients alive and the flavor explosive.
            </p>
            <p>
              Our vision is simple: natural refreshment for everyone, everywhere. No compromises, no additives, just the pure essence of the finest fruits on earth, sealed fresh for your next adventure.
            </p>
          </div>
          <button className="mt-10 px-8 py-3 rounded-full border border-white/20 text-white font-bold hover:bg-white hover:text-[#0a0a0f] transition-all">
            Learn More
          </button>
        </div>
        <div className="relative flex justify-center">
          <div className="w-64 h-64 md:w-96 md:h-96 rounded-full border-4 border-[#4caf50] flex items-center justify-center relative">
            <div className="absolute inset-0 border-4 border-[#1a6fff] rounded-full animate-[spin_10s_linear_infinite] scale-110 opacity-30" />
            <div className="absolute inset-0 border-4 border-[#ff8c00] rounded-full animate-[spin_15s_linear_infinite_reverse] scale-125 opacity-20" />
            <div className="text-center">
              <span className="block text-3xl md:text-5xl font-black text-white">CAN-JUICE</span>
              <span className="block text-sm font-bold text-[#4caf50] tracking-widest mt-2">EST. 2025</span>
            </div>
          </div>
        </div>
      </Section>

      {/* SECTION 5 — PRODUCT SHOWCASE */}
      <Section id="products" className="bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-4">Three Flavors. One Mission.</h2>
            <div className="w-24 h-1.5 bg-[#4caf50] mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                emoji: '🔵', 
                name: 'CLASSIC BLUE', 
                subtitle: 'Citrus Wave', 
                desc: 'A refreshing explosion of arctic blueberries and zesty lemon. Perfect for post-workout recovery or a midday brain boost.',
                ingredients: ['Wild Blueberries', 'Lemon Zest', 'Spring Water'],
                color: '#1a6fff'
              },
              { 
                emoji: '🍏', 
                name: 'APPLE GREEN', 
                subtitle: 'Apple Burst', 
                desc: 'The crispest Granny Smith apples meet a hint of organic mint. It is like biting into a fresh orchard morning.',
                ingredients: ['Granny Smith Apples', 'Fresh Mint', 'Lime Juice'],
                color: '#4caf50'
              },
              { 
                emoji: '🍑', 
                name: 'PEACH ORANGE', 
                subtitle: 'Peach Sunrise', 
                desc: 'Velvety peaches blended with sun-ripened blood oranges. A vibrant, sweet, and tangy celebration of summer.',
                ingredients: ['Yellow Peaches', 'Blood Orange', 'Agave Nectar'],
                color: '#ff8c00'
              }
            ].map((product, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -20 }}
                className="glass-card rounded-[2.5rem] p-10 flex flex-col items-center text-center group transition-all duration-500"
                style={{ borderColor: `${product.color}33` }}
              >
                <div className="w-32 h-32 rounded-full flex items-center justify-center text-6xl mb-8 relative">
                  <div className="absolute inset-0 rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition-opacity" style={{ backgroundColor: product.color }} />
                  <span className="relative z-10">{product.emoji}</span>
                </div>
                <h3 className="text-3xl font-black text-white mb-2">{product.name}</h3>
                <span className="text-[#aaaaaa] font-bold tracking-widest mb-6">{product.subtitle}</span>
                <p className="text-[#aaaaaa] mb-8 leading-relaxed">{product.desc}</p>
                
                <ul className="w-full text-left space-y-3 mb-8">
                  {product.ingredients.map((ing, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm text-white/80">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: product.color }} />
                      {ing}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between w-full mt-auto">
                  <span className="px-4 py-1 rounded-full bg-white/5 text-[10px] font-bold text-[#aaaaaa]">Calories: Only 45 per can</span>
                  <span className="px-4 py-1 rounded-full text-[10px] font-bold glow-green" style={{ backgroundColor: `${product.color}33`, color: product.color }}>Coming Soon</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* SECTION 6 — INGREDIENTS TRANSPARENCY STRIP */}
      <Section className="bg-[#4caf50]/10">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-16">What's Actually Inside Your Can</h2>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
            {[
              { icon: '🍋', name: 'Fresh Citrus', desc: 'Hand-squeezed zest' },
              { icon: '🍏', name: 'Cold-Pressed', desc: 'Pure apple juice' },
              { icon: '🍑', name: 'Real Peach', desc: 'Fresh fruit pulp' },
              { icon: '💧', name: 'Spring Water', desc: 'Purified source' },
              { icon: '🌿', name: 'Natural Mint', desc: 'Organic essence' },
              { icon: '🍬', name: 'Cane Sugar', desc: 'Minimal organic' },
            ].map((item, i) => (
              <div key={i} className="glass-card p-6 rounded-2xl hover:glow-green transition-all group">
                <span className="text-4xl block mb-4 group-hover:scale-125 transition-transform">{item.icon}</span>
                <h4 className="font-bold text-white mb-1">{item.name}</h4>
                <p className="text-[10px] text-[#aaaaaa] uppercase tracking-widest">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* SECTION 7 — HOW IT'S MADE */}
      <Section id="process" className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black text-white text-center mb-20">From Farm to Can</h2>
        <div className="relative space-y-20">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-white/10 -translate-x-1/2 z-0" />
          
          {[
            { icon: '🌱', title: 'Sourced', desc: 'We partner with certified organic farms to handpick fruits at peak ripeness.' },
            { icon: '🧪', title: 'Cold-Pressed', desc: 'Our proprietary low-temp extraction preserves 98% of natural vitamins and enzymes.' },
            { icon: '🔬', title: 'Tested', desc: 'Every single batch undergoes rigorous lab testing for purity and flavor consistency.' },
            { icon: '🥫', title: 'Canned', desc: 'Sealed in eco-friendly aluminum within 4 hours of pressing to lock in freshness.' },
            { icon: '🚚', title: 'Delivered', desc: 'Shipped via carbon-neutral logistics directly to your doorstep, cold and ready.' },
          ].map((step, i) => (
            <div key={i} className={`relative z-10 flex items-center gap-12 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              <div className="w-16 h-16 rounded-full bg-[#4caf50] flex items-center justify-center text-2xl font-black text-[#0a0a0f] shadow-[0_0_20px_#4caf50] shrink-0">
                {i + 1}
              </div>
              <div className={`glass-card p-8 rounded-3xl flex-1 ${i % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                <span className="text-4xl block mb-4">{step.icon}</span>
                <h3 className="text-2xl font-black text-white mb-2">{step.title}</h3>
                <p className="text-[#aaaaaa] leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* SECTION 8 — BRAND NUMBERS */}
      <div className="bg-[#0a0a0f] border-y border-white/5 py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
          <StatItem target={100} label="Natural Ingredients" suffix="%" />
          <StatItem target={3} label="Bold Flavors" />
          <StatItem target={45} label="Calories Per Can" />
          <StatItem target={0} label="Artificial Additives" />
        </div>
      </div>

      {/* SECTION 9 — WHY CAN-JUICE */}
      <Section id="benefits" className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black text-white text-center mb-20">Why You'll Love CAN-JUICE</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: <Leaf />, title: 'All Natural', desc: 'Zero synthetic colors or flavors. Just what nature intended.' },
            { icon: <Droplets />, title: 'Hydrating', desc: 'Packed with natural electrolytes to keep you moving.' },
            { icon: <Zap />, title: 'Energy Boosting', desc: 'Natural fruit sugars for a clean, crash-free energy lift.' },
            { icon: <ShieldCheck />, title: 'No Preservatives', desc: 'Freshness locked in through cold-press technology.' },
            { icon: <Recycle />, title: 'Eco-Friendly', desc: '100% recyclable aluminum cans for a cleaner planet.' },
            { icon: <Heart />, title: 'Vitamin Rich', desc: 'Bursting with Vitamin C, B-complex, and antioxidants.' },
          ].map((benefit, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="glass-card p-10 rounded-[2rem] border-t-4 transition-all duration-300"
              style={{ borderTopColor: i < 3 ? '#4caf50' : '#1a6fff' }}
            >
              <div className="text-[#4caf50] mb-6">{benefit.icon}</div>
              <h3 className="text-2xl font-black text-white mb-4">{benefit.title}</h3>
              <p className="text-[#aaaaaa] leading-relaxed">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* SECTION 10 — SOCIAL PROOF */}
      <Section id="reviews" className="bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-4">Early Tasters Are Obsessed</h2>
            <p className="text-[#aaaaaa]">We gave 50 beta testers early access. Here's what they said.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                name: 'Sarah M.', 
                loc: 'Dubai', 
                quote: "Apple Green is unlike anything I've tasted. Actual apple flavor, not that fake stuff. The mint hint is genius.",
                initial: 'S',
                color: '#4caf50'
              },
              { 
                name: 'James K.', 
                loc: 'London', 
                quote: "Finally a canned juice that doesn't taste like sugar water. CAN-JUICE is different. Classic Blue is my go-to.",
                initial: 'J',
                color: '#1a6fff'
              },
              { 
                name: 'Nadia R.', 
                loc: 'Baku', 
                quote: "The Peach Orange is my new addiction. It's so vibrant and fresh. Can't wait for the full launch next month!",
                initial: 'N',
                color: '#ff8c00'
              }
            ].map((review, i) => (
              <div key={i} className="glass-card p-10 rounded-[2.5rem] relative">
                <div className="flex gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} fill="#ff8c00" color="#ff8c00" />)}
                </div>
                <p className="text-white text-lg italic mb-8 leading-relaxed">"{review.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center font-black text-white shadow-[0_0_15px_rgba(255,255,255,0.2)]" style={{ backgroundColor: review.color }}>
                    {review.initial}
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{review.name}</h4>
                    <span className="text-xs text-[#aaaaaa] uppercase tracking-widest">{review.loc}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* SECTION 11 — FLAVOR COMPARISON TABLE */}
      <Section className="max-w-7xl mx-auto overflow-x-auto">
        <h2 className="text-4xl md:text-6xl font-black text-white text-center mb-20">Compare the Flavors</h2>
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="bg-[#4caf50]/20">
              <th className="p-6 text-white font-black uppercase tracking-widest">Feature</th>
              <th className="p-6 text-[#1a6fff] font-black uppercase tracking-widest">Classic Blue</th>
              <th className="p-6 text-[#4caf50] font-black uppercase tracking-widest">Apple Green</th>
              <th className="p-6 text-[#ff8c00] font-black uppercase tracking-widest">Peach Orange</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Flavor Profile', 'Zesty & Cool', 'Crisp & Minty', 'Sweet & Tangy'],
              ['Main Fruit', 'Blueberry', 'Granny Smith', 'Yellow Peach'],
              ['Calories', '45 kcal', '42 kcal', '48 kcal'],
              ['Sugar', '8g (Natural)', '7g (Natural)', '9g (Natural)'],
              ['Vitamins', 'B12, C', 'A, C, K', 'C, E, A'],
              ['Best For', 'Focus', 'Refreshment', 'Energy'],
              ['Intensity', 'Medium', 'High', 'High'],
            ].map((row, i) => (
              <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                <td className="p-6 text-white font-bold">{row[0]}</td>
                <td className="p-6 text-[#aaaaaa] group-hover:text-white transition-colors">{row[1]}</td>
                <td className="p-6 text-[#aaaaaa] group-hover:text-white transition-colors">{row[2]}</td>
                <td className="p-6 text-[#aaaaaa] group-hover:text-white transition-colors">{row[3]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      {/* SECTION 12 — LAUNCH OFFER */}
      <Section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a6fff]/20 via-[#4caf50]/20 to-[#ff8c00]/20 opacity-30" />
        <div className="max-w-4xl mx-auto glass-card p-12 md:p-20 rounded-[3rem] text-center relative z-10 border-[#4caf50]/30 glow-green">
          <h2 className="text-4xl md:text-7xl font-black text-white mb-8">Launch Day Deal</h2>
          <div className="space-y-6 mb-12">
            <div className="flex items-center justify-center gap-4 text-xl md:text-2xl font-bold text-white">
              <Zap className="text-[#4caf50]" />
              First 500 subscribers get 20% OFF
            </div>
            <div className="flex items-center justify-center gap-4 text-xl md:text-2xl font-bold text-white">
              <Zap className="text-[#1a6fff]" />
              FREE shipping on launch day
            </div>
            <div className="flex items-center justify-center gap-4 text-xl md:text-2xl font-bold text-white">
              <Zap className="text-[#ff8c00]" />
              Exclusive early access
            </div>
          </div>

          <form onSubmit={handleNotify} className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto">
            <input 
              type="email" 
              required
              placeholder="Your best email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white focus:border-[#4caf50] outline-none"
            />
            <button className="px-10 py-4 rounded-full bg-white text-[#0a0a0f] font-black hover:bg-[#4caf50] transition-colors">
              CLAIM OFFER
            </button>
          </form>
          <p className="mt-6 text-xs text-[#666666]">No spam. Just juice. Unsubscribe anytime.</p>
          
          <div className="mt-12 flex justify-center">
            <Countdown />
          </div>
        </div>
      </Section>

      {/* SECTION 13 — FAQ ACCORDION */}
      <Section id="contact" className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black text-white text-center mb-20">Got Questions?</h2>
        <div className="space-y-4">
          {[
            { q: "When is CAN-JUICE launching?", a: "We are officially launching in 30 days! Subscribers will get access 24 hours before the general public." },
            { q: "Where will it be available?", a: "Initially, we are launching online across the US, UK, and EU. Retail partnerships are coming later this year." },
            { q: "Are the ingredients really 100% natural?", a: "Yes. We use zero synthetic additives. Our color comes from the fruit, and our sweetness comes from natural ripeness." },
            { q: "How many calories per can?", a: "Each 330ml can contains between 42 and 48 calories, depending on the flavor profile." },
            { q: "Will it be available internationally?", a: "Yes! We are starting with US/UK/EU shipping and plan to expand to Asia and the Middle East by Q4 2025." },
            { q: "Can I pre-order now?", a: "Pre-orders will open exclusively for our email list 7 days before the official launch date." },
            { q: "What makes CAN-JUICE different?", a: "Our cold-press technology. Most canned juices are heat-pasteurized, which kills flavor and nutrients. We keep it raw and fresh." },
          ].map((faq, i) => (
            <FAQItem key={i} question={faq.q} answer={faq.a} />
          ))}
        </div>
      </Section>

      {/* SECTION 14 — FOOTER */}
      <footer className="bg-[#0a0a0f] border-t border-white/5 pt-20 pb-10 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-2xl font-black tracking-tighter text-white">CAN-JUICE</span>
              <div className="w-2 h-2 rounded-full bg-[#4caf50]" />
            </div>
            <p className="text-[#aaaaaa] text-sm leading-relaxed mb-6">
              Pure | Natural | Refreshing. Redefining the beverage industry one can at a time with cold-pressed fruit goodness.
            </p>
            <div className="flex gap-4">
              <Instagram className="text-[#aaaaaa] hover:text-[#4caf50] cursor-pointer transition-colors" />
              <Twitter className="text-[#aaaaaa] hover:text-[#1a6fff] cursor-pointer transition-colors" />
              <Send className="text-[#aaaaaa] hover:text-[#ff8c00] cursor-pointer transition-colors" />
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-4 text-sm text-[#aaaaaa]">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Products</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#benefits" className="hover:text-white transition-colors">Benefits</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Contact</h4>
            <ul className="space-y-4 text-sm text-[#aaaaaa]">
              <li>hello@canjuice.com</li>
              <li>+1 (555) JUICE-ME</li>
              <li>123 Orchard Lane</li>
              <li>Fruit Valley, CA 90210</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Newsletter</h4>
            <p className="text-[#aaaaaa] text-sm mb-4">Get the latest juice news.</p>
            <form className="flex gap-2">
              <input type="email" placeholder="Email" className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm w-full outline-none focus:border-[#4caf50]" />
              <button className="p-2 bg-[#4caf50] rounded-lg text-[#0a0a0f]"><ArrowRight size={20} /></button>
            </form>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto pt-10 border-t border-white/5 text-center">
          <p className="text-[#444444] text-xs">
            © 2025 CAN-JUICE. All Rights Reserved. Made with 🍏 and passion.
          </p>
        </div>
      </footer>
    </div>
  );
}
