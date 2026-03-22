import React from 'react';
import { motion } from 'motion/react';

const plans = [
  {
    tier: '// Starter',
    amount: '799',
    period: 'per month',
    features: [
      { text: 'Gym floor access', dimmed: false },
      { text: 'All cardio equipment', dimmed: false },
      { text: 'Free weights area', dimmed: false },
      { text: 'Locker & shower', dimmed: false },
      { text: 'Group classes', dimmed: true },
      { text: 'Personal trainer', dimmed: true },
      { text: 'Nutrition plan', dimmed: true }
    ],
    featured: false
  },
  {
    tier: '// Pro',
    amount: '1,399',
    period: 'per month',
    features: [
      { text: 'Full gym floor access', dimmed: false },
      { text: 'All cardio equipment', dimmed: false },
      { text: 'Free weights area', dimmed: false },
      { text: 'Locker & shower', dimmed: false },
      { text: 'All group classes', dimmed: false },
      { text: '2x PT sessions/month', dimmed: false },
      { text: 'Custom nutrition plan', dimmed: true }
    ],
    featured: true
  },
  {
    tier: '// Elite',
    amount: '2,199',
    period: 'per month',
    features: [
      { text: 'Full gym floor access', dimmed: false },
      { text: 'All cardio equipment', dimmed: false },
      { text: 'Free weights area', dimmed: false },
      { text: 'Locker & shower', dimmed: false },
      { text: 'All group classes', dimmed: false },
      { text: 'Unlimited PT sessions', dimmed: false },
      { text: 'Custom nutrition plan', dimmed: false }
    ],
    featured: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-28 px-8 md:px-20 bg-gym-dark">
      <div className="mb-14">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-mono text-[10px] tracking-[0.26em] uppercase text-gym-red mb-3.5 flex items-center gap-3 before:content-[''] before:block before:w-10 before:h-px before:bg-gym-red"
        >
          Membership Plans
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-condensed text-[clamp(2.4rem,4.5vw,4rem)] font-black uppercase leading-[0.95] tracking-tighter"
        >
          Simple Pricing.<br/>No Nonsense.
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {plans.map((plan, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={`bg-gym-dark2 border p-10 relative overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-gym-red ${plan.featured ? 'border-gym-red bg-gym-dark3' : 'border-gym-steel'}`}
          >
            {plan.featured && (
              <div className="absolute top-[1.2rem] right-[-2.5rem] bg-gym-red text-gym-white font-mono text-[8.5px] tracking-[0.18em] uppercase py-1.5 px-12 rotate-45">
                MOST POPULAR
              </div>
            )}
            
            <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-gym-red mb-4">
              {plan.tier}
            </div>
            
            <div className="font-condensed text-[3.5rem] font-black text-gym-white leading-none mb-1">
              <sup className="text-[1.4rem] font-semibold align-super">₹</sup>{plan.amount}
            </div>
            
            <div className="font-mono text-[9.5px] tracking-[0.14em] text-gym-steel-light uppercase mb-8">
              {plan.period}
            </div>
            
            <div className="h-px bg-gym-steel mb-7" />
            
            <ul className="list-none mb-8 flex flex-col gap-3">
              {plan.features.map((feat, j) => (
                <li key={j} className={`text-[14.5px] flex items-center gap-3 ${feat.dimmed ? 'text-gym-steel-light line-through' : 'text-gym-off-white'}`}>
                  <span className={`text-[12px] flex-shrink-0 ${feat.dimmed ? 'text-gym-steel' : 'text-gym-red'}`}>▸</span>
                  {feat.text}
                </li>
              ))}
            </ul>
            
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className={`w-full font-condensed font-bold text-[14.5px] tracking-[0.14em] uppercase bg-transparent text-gym-white border-1.5 border-gym-steel py-3.5 clip-parallelogram-sm cursor-pointer transition-all duration-250 group-hover:bg-gym-red group-hover:border-gym-red ${plan.featured ? 'bg-gym-red border-gym-red' : 'hover:bg-gym-red hover:border-gym-red'}`}
            >
              {plan.featured ? 'Join Now' : plan.tier.includes('Elite') ? 'Go Elite' : 'Get Started'}
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
