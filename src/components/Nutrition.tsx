import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Product {
  id: string;
  name: string;
  price: number;
  icon: string;
  cat: string;
  tag: string;
  desc: string;
  flavors: { name: string; color: string }[];
  badge?: { text: string; type: 'hot' | 'new' | 'sale' };
  per: string;
}

const products: Product[] = [
  {
    id: 'whey-gold',
    name: 'Sangai Whey Gold',
    price: 1899,
    icon: '🥛',
    cat: 'protein',
    tag: '// Whey Protein',
    desc: '25g protein per scoop. Fast-absorbing whey concentrate ideal post-workout. Low sugar, high purity.',
    flavors: [
      { name: 'Chocolate', color: '#3a1a08' },
      { name: 'Vanilla', color: '#f5f5dc' },
      { name: 'Strawberry', color: '#8b0000' },
      { name: 'Matcha', color: '#1a3a1a' }
    ],
    badge: { text: 'Best Seller', type: 'hot' },
    per: 'per 1kg'
  },
  {
    id: 'isolate-pro',
    name: 'Sangai Isolate Pro',
    price: 2499,
    icon: '🥚',
    cat: 'protein',
    tag: '// Isolate Protein',
    desc: '27g protein, near-zero fat. Ultra-filtered whey isolate for serious athletes watching every macro.',
    flavors: [
      { name: 'Chocolate', color: '#3a1a08' },
      { name: 'Vanilla', color: '#f5f5dc' },
      { name: 'Blueberry', color: '#2a4a6a' }
    ],
    badge: { text: 'New', type: 'new' },
    per: 'per 1kg'
  },
  {
    id: 'mass-blitz',
    name: 'Sangai Mass Blitz',
    price: 2199,
    icon: '⚡',
    cat: 'gainer',
    tag: '// Mass Gainer',
    desc: '1,250 kcal per serving. 50g protein + complex carbs for serious hard gainers looking to pack on size fast.',
    flavors: [
      { name: 'Chocolate', color: '#3a1a08' },
      { name: 'Vanilla', color: '#f5f5dc' },
      { name: 'Caramel', color: '#6a3a1a' }
    ],
    badge: { text: 'Top Pick', type: 'hot' },
    per: 'per 3kg'
  },
  {
    id: 'ignite-x',
    name: 'Sangai Ignite X',
    price: 1299,
    icon: '🔥',
    cat: 'preworkout',
    tag: '// Pre-Workout',
    desc: 'Explosive energy, laser focus, insane pumps. Caffeine + Beta-Alanine + Citrulline. 30 scoops per tub.',
    flavors: [
      { name: 'Watermelon', color: '#8b0000' },
      { name: 'Green Apple', color: '#2a6a2a' },
      { name: 'Blue Raspberry', color: '#1a1a6a' }
    ],
    badge: { text: 'New', type: 'new' },
    per: '30 servings'
  },
  {
    id: 'daily-stack',
    name: 'Sangai Daily Stack',
    price: 699,
    icon: '🌿',
    cat: 'wellness',
    tag: '// Multivitamin',
    desc: 'Complete daily micronutrient formula. 23 vitamins & minerals in one tablet. Immunity, energy, recovery.',
    flavors: [
      { name: 'Unflavoured Tablet', color: '#4a6a1a' }
    ],
    per: '60 tablets'
  },
  {
    id: 'creatine-pure',
    name: 'Sangai Creatine Pure',
    price: 849,
    icon: '🦴',
    cat: 'wellness',
    tag: '// Creatine',
    desc: '100% Creatine Monohydrate. Micronised for absorption. Proven strength, power & recovery booster. Unflavoured.',
    flavors: [
      { name: 'Unflavoured', color: '#aaaaaa' }
    ],
    badge: { text: 'Popular', type: 'sale' },
    per: '250g / 83 srv'
  },
  {
    id: 'plant-power',
    name: 'Sangai Plant Power',
    price: 1749,
    icon: '🌱',
    cat: 'protein',
    tag: '// Plant Protein',
    desc: '22g protein from pea + rice blend. 100% vegan, no whey, no soy. Perfect for plant-based athletes.',
    flavors: [
      { name: 'Chocolate', color: '#3a1a08' },
      { name: 'Matcha Vanilla', color: '#4a6a1a' }
    ],
    per: 'per 1kg'
  },
  {
    id: 'night-restore',
    name: 'Sangai Night Restore',
    price: 999,
    icon: '💤',
    cat: 'wellness',
    tag: '// Recovery',
    desc: 'Magnesium + Zinc + Ashwagandha + L-Theanine. Deep sleep support, cortisol control, night-time muscle recovery.',
    flavors: [
      { name: 'Berry Relax', color: '#2a1a3a' },
      { name: 'Unflavoured', color: '#aaaaaa' }
    ],
    badge: { text: 'New', type: 'new' },
    per: '30 servings'
  }
];

interface CartItem extends Product {
  qty: number;
}

export default function Nutrition() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [filter, setFilter] = useState('all');
  const [showToast, setShowToast] = useState<string | null>(null);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setIsCartOpen(true);
    setShowToast(`✓ Added to cart: ${product.name}`);
  };

  const changeQty = (id: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQty = item.qty + delta;
          return newQty > 0 ? { ...item, qty: newQty } : null;
        }
        return item;
      }).filter((item): item is CartItem => item !== null);
    });
  };

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalAmt = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const filteredProducts = products.filter(p => filter === 'all' || p.cat === filter);

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(null), 2200);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  const whatsappOrder = () => {
    if (cart.length === 0) return;
    const lines = cart.map(i => `• ${i.name} x${i.qty} = ₹${(i.price * i.qty).toLocaleString('en-IN')}`).join('%0A');
    const msg = `Hello Sangai Nutrition! I'd like to order:%0A%0A${lines}%0A%0ATotal: ₹${totalAmt.toLocaleString('en-IN')}%0A%0APlease confirm my order. Thank you!`;
    window.open('https://wa.me/917005213426?text=' + msg, '_blank');
  };

  return (
    <>
      {/* Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-8 right-8 bg-gym-red text-gym-white py-4 px-7 font-mono text-[11px] tracking-[0.12em] uppercase clip-parallelogram z-[9000]"
          >
            {showToast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Overlay & Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/70 z-[800]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-[420px] bg-gym-dark border-l border-gym-steel z-[900] flex flex-col"
            >
              <div className="p-6 border-b border-gym-steel flex justify-between items-center border-t-[3px] border-gym-yellow">
                <div className="font-condensed font-black text-[1.3rem] uppercase tracking-wider">🧪 Your Order</div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="bg-none border border-gym-steel text-gym-off-white w-8 h-8 cursor-pointer text-base flex items-center justify-center transition-colors hover:border-gym-red hover:text-gym-red"
                >
                  ✕
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-7">
                {cart.length === 0 ? (
                  <div className="text-center py-12 text-gym-steel-light text-[14.5px]">
                    <div className="text-5xl mb-4">🛒</div>
                    <div>Your cart is empty.<br/>Add supplements to get started.</div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex gap-4 py-4 border-b border-gym-steel/50 items-center">
                        <div className="text-3xl w-[52px] h-[52px] bg-gym-dark2 border border-gym-steel flex items-center justify-center flex-shrink-0">
                          {item.icon}
                        </div>
                        <div className="flex-1">
                          <div className="font-condensed font-bold text-[15px] uppercase text-gym-white mb-1">{item.name}</div>
                          <div className="font-mono text-[9px] tracking-[0.12em] uppercase text-gym-steel-light">Sangai Nutrition · Kakching</div>
                          <div className="flex items-center gap-2 mt-2">
                            <button onClick={() => changeQty(item.id, -1)} className="w-6 h-6 bg-gym-dark3 border border-gym-steel text-gym-white cursor-pointer text-[13.5px] flex items-center justify-center hover:border-gym-yellow hover:text-gym-yellow">−</button>
                            <span className="font-condensed font-bold text-base min-w-[20px] text-center">{item.qty}</span>
                            <button onClick={() => changeQty(item.id, 1)} className="w-6 h-6 bg-gym-dark3 border border-gym-steel text-gym-white cursor-pointer text-[13.5px] flex items-center justify-center hover:border-gym-yellow hover:text-gym-yellow">+</button>
                          </div>
                        </div>
                        <div className="font-condensed font-black text-[1.1rem] text-gym-yellow flex-shrink-0">
                          ₹{(item.price * item.qty).toLocaleString('en-IN')}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="p-7 border-t border-gym-steel">
                <div className="flex justify-between items-baseline mb-5">
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-gym-steel-light">// Total</span>
                  <span className="font-condensed font-black text-[1.8rem] text-gym-yellow">₹{totalAmt.toLocaleString('en-IN')}</span>
                </div>
                <button 
                  onClick={() => {
                    if (cart.length > 0) {
                      setCart([]);
                      setIsCartOpen(false);
                      setShowToast('✓ Order Placed! We will contact you shortly.');
                    }
                  }}
                  className="w-full font-condensed font-black text-base tracking-[0.16em] uppercase bg-gym-yellow text-gym-black border-none py-4 clip-parallelogram-sm cursor-pointer transition-all hover:brightness-110 hover:scale-[1.01] mb-3"
                >
                  PLACE ORDER →
                </button>
                <button 
                  onClick={whatsappOrder}
                  className="w-full font-condensed font-bold text-[13.5px] tracking-[0.12em] uppercase bg-transparent text-[#25d366] border border-[#25d366] py-3.5 cursor-pointer transition-colors hover:bg-[#25d366]/10 flex items-center justify-center gap-2"
                >
                  💬 Order via WhatsApp
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <section id="nutrition" className="py-28 px-8 md:px-20 bg-gym-black relative overflow-hidden">
        {/* Faint hexagon pattern bg */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none" 
             style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='92'%3E%3Cpolygon points='40,2 78,22 78,70 40,90 2,70 2,22' fill='none' stroke='%23f5c518' stroke-width='1'/%3E%3C/svg%3E")`, backgroundSize: '80px 92px' }} 
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-20 items-center mb-20 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-gym-yellow mb-3.5 flex items-center gap-3 before:content-[''] before:block before:w-10 before:h-px before:bg-gym-yellow">
              Powered by Sangai Nutrition
            </p>
            <h2 className="font-condensed text-[clamp(2.4rem,4.5vw,4rem)] font-black uppercase leading-[0.95] tracking-tighter mb-5">
              FUEL YOUR<br/><span className="text-gym-yellow">GAINS.</span>
            </h2>
            <p className="text-base font-light text-gym-off-white leading-relaxed mb-7 max-w-[460px]">
              <strong className="text-gym-white font-semibold">Sangai Nutrition Kakching</strong> — our in-house supplement partner — brings you pharmaceutical-grade proteins, mass gainers, pre-workouts, and wellness stacks. Every product is <strong className="text-gym-white font-semibold">lab-tested, trainer-recommended,</strong> and available right here at the gym or delivered to your door in Kakching.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              {['✓ Lab Tested', '✓ Trainer Approved', '✓ Local Delivery', '✓ Kakching Based'].map((b, i) => (
                <span key={i} className="font-mono text-[9.5px] tracking-[0.14em] uppercase py-1.5 px-4 border border-gym-yellow/35 text-gym-yellow">
                  {b}
                </span>
              ))}
            </div>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-3 font-condensed font-bold text-[14px] tracking-[0.12em] uppercase bg-gym-yellow/10 border-1.5 border-gym-yellow text-gym-yellow py-3 px-6 clip-parallelogram-sm cursor-pointer transition-colors hover:bg-gym-yellow/20"
            >
              🛒 View Cart
              <span className="bg-gym-yellow text-gym-black w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-black">
                {totalQty}
              </span>
            </button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="hidden lg:flex items-center justify-center relative"
          >
            <div className="absolute w-[280px] h-[280px] bg-[radial-gradient(circle,rgba(245,197,24,0.12)_0%,transparent_70%)] rounded-full" />
            <svg className="relative z-10 w-[75%] max-w-[300px] animate-hero-float" viewBox="0 0 260 380" xmlns="http://www.w3.org/2000/svg">
              <ellipse cx="130" cy="368" rx="80" ry="12" fill="#000" opacity="0.4"/>
              <rect x="40" y="100" width="180" height="240" rx="18" fill="#1a1a1a"/>
              <ellipse cx="130" cy="100" rx="90" ry="18" fill="#222"/>
              <rect x="42" y="115" width="176" height="200" rx="8" fill="#0d0d0d"/>
              <rect x="40" y="108" width="180" height="8" rx="2" fill="#f5c518"/>
              <rect x="40" y="310" width="180" height="8" rx="2" fill="#f5c518"/>
              <text x="130" y="165" textAnchor="middle" fontFamily="'Barlow Condensed',sans-serif" fontWeight="900" fontSize="18" fill="#f5c518" letterSpacing="2">SANGAI</text>
              <text x="130" y="188" textAnchor="middle" fontFamily="'Barlow Condensed',sans-serif" fontWeight="700" fontSize="11" fill="#c8c8c0" letterSpacing="3">NUTRITION</text>
              <text x="130" y="228" textAnchor="middle" fontFamily="'Barlow Condensed',sans-serif" fontWeight="900" fontSize="30" fill="#f5f5f0" letterSpacing="1">WHEY</text>
              <text x="130" y="252" textAnchor="middle" fontFamily="'Barlow Condensed',sans-serif" fontWeight="900" fontSize="30" fill="#f5f5f0" letterSpacing="1">PROTEIN</text>
              <text x="130" y="278" textAnchor="middle" fontFamily="'Share Tech Mono',monospace" fontSize="9" fill="#5a5a5a" letterSpacing="2">30 SERVINGS · 25g PROTEIN</text>
              <line x1="55" y1="196" x2="205" y2="196" stroke="rgba(245,197,24,0.15)" strokeWidth="1"/>
              <line x1="55" y1="262" x2="205" y2="262" stroke="rgba(245,197,24,0.15)" strokeWidth="1"/>
              <path d="M105 220 Q115 205 130 210 Q145 205 155 220 Q148 216 145 225 Q140 230 130 228 Q120 230 115 225 Q112 216 105 220Z" fill="rgba(245,197,24,0.15)"/>
              <ellipse cx="130" cy="100" rx="90" ry="18" fill="none" stroke="#f5c518" strokeWidth="1.5" opacity="0.5"/>
              <rect x="108" y="82" width="44" height="20" rx="10" fill="#2a2a2a" stroke="#f5c518" strokeWidth="1"/>
              <text x="130" y="96" textAnchor="middle" fontFamily="'Share Tech Mono',monospace" fontSize="7" fill="#f5c518" letterSpacing="1">OPEN</text>
              <ellipse cx="90" cy="100" rx="14" ry="5" fill="#3a3a3a" opacity="0.7"/>
            </svg>
          </motion.div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 relative z-10">
          <div>
            <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-gym-yellow mb-2">Product Range</p>
            <h3 className="font-condensed text-[1.8rem] font-black uppercase tracking-wider">Shop Supplements</h3>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-4 md:mt-0">
            {['all', 'protein', 'gainer', 'preworkout', 'wellness'].map((cat) => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`font-mono text-[10px] tracking-[0.14em] uppercase py-2 px-5 border cursor-pointer transition-all ${filter === cat ? 'bg-gym-yellow border-gym-yellow text-gym-black' : 'bg-transparent border-gym-steel text-gym-steel-light hover:bg-gym-yellow hover:border-gym-yellow hover:text-gym-black'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gym-steel border border-gym-steel relative z-10">
          {filteredProducts.map((product) => (
            <motion.div 
              key={product.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-gym-dark p-7 relative transition-colors duration-300 hover:bg-gym-dark2 group cursor-pointer before:content-[''] before:absolute before:top-0 before:left-0 before:right-0 before:h-[2px] before:bg-gym-yellow before:scale-x-0 before:origin-left before:transition-transform before:duration-300 hover:before:scale-x-100"
            >
              {product.badge && (
                <span className={`absolute top-4 right-4 font-mono text-[8px] tracking-[0.12em] uppercase py-1 px-2.5 ${product.badge.type === 'hot' ? 'bg-gym-red text-gym-white' : product.badge.type === 'new' ? 'bg-gym-yellow text-gym-black' : 'bg-gym-dark3 border border-gym-steel text-gym-off-white'}`}>
                  {product.badge.text}
                </span>
              )}
              <div className="h-[140px] flex items-center justify-center text-[4.5rem] mb-5 bg-gym-yellow/5 border border-gym-yellow/10">
                {product.icon}
              </div>
              <div className="font-mono text-[8.5px] tracking-[0.16em] uppercase text-gym-yellow mb-1.5">{product.tag}</div>
              <div className="font-condensed font-extrabold text-[1.1rem] uppercase tracking-wider text-gym-white mb-1.5 leading-tight">{product.name}</div>
              <p className="text-[13px] text-gym-steel-light leading-relaxed mb-4 h-[60px] overflow-hidden">{product.desc}</p>
              <div className="flex gap-1.5 mb-4">
                {product.flavors.map((f, i) => (
                  <span key={i} className="w-3.5 h-3.5 rounded-full border border-gym-steel transition-transform hover:scale-125" style={{ backgroundColor: f.color }} title={f.name} />
                ))}
              </div>
              <div className="flex justify-between items-center">
                <div className="font-condensed font-black text-[1.4rem] text-gym-yellow">
                  ₹{product.price.toLocaleString('en-IN')}
                  <span className="text-[10px] text-gym-steel-light font-normal tracking-wider block font-mono">{product.per}</span>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                  className="font-condensed font-bold text-[11.5px] tracking-[0.1em] uppercase bg-transparent border border-gym-yellow text-gym-yellow py-2 px-4 clip-parallelogram-sm cursor-pointer transition-all hover:bg-gym-yellow hover:text-gym-black"
                >
                  + ADD
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 bg-gym-dark2 border border-gym-steel border-t-[3px] border-t-gym-yellow mt-14 relative z-10">
          {[
            { icon: '🏠', title: 'Kakching Local', desc: 'Based right here — pick up in-store or get same-day delivery in Kakching.' },
            { icon: '🔬', title: 'Lab Certified', desc: 'Every batch third-party tested for purity, label accuracy, and contaminants.' },
            { icon: '👨‍⚕️', title: 'Coach Guided', desc: 'Our trainers will recommend the right stack for your specific goal.' },
            { icon: '📦', title: 'Bundle Deals', desc: 'Gym members get 10% off all supplements. Elite members get 15%.' }
          ].map((item, i) => (
            <div key={i} className="p-7 border-r border-gym-steel last:border-none text-center">
              <div className="text-[1.8rem] mb-3">{item.icon}</div>
              <div className="font-condensed font-extrabold text-[0.95rem] uppercase tracking-wider text-gym-white mb-1.5">{item.title}</div>
              <div className="text-[12.5px] text-gym-steel-light leading-relaxed">{item.desc}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
