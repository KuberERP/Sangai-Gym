import React from 'react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-28 px-8 md:px-20 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center bg-gym-dark relative">
      <div className="absolute bottom-[-1rem] right-8 font-condensed font-black text-[12rem] text-white/[0.02] tracking-tighter uppercase pointer-events-none leading-none hidden lg:block">
        SANGAI
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="hidden lg:block relative"
      >
        <div className="bg-gym-dark2 border border-gym-steel h-[460px] flex items-center justify-center relative overflow-hidden before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-[3px] before:bg-gym-red">
          <svg viewBox="0 0 280 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full p-10">
            {/* Dumbbell rack illustration */}
            <rect x="30" y="240" width="220" height="12" rx="4" fill="#3a3a3a"/>
            <rect x="20" y="200" width="10" height="52" rx="3" fill="#3a3a3a"/>
            <rect x="250" y="200" width="10" height="52" rx="3" fill="#3a3a3a"/>
            {/* Dumbbells */}
            <rect x="50" y="205" width="12" height="28" rx="3" fill="#e01a1a"/>
            <rect x="64" y="211" width="30" height="16" rx="4" fill="#5a5a5a"/>
            <rect x="96" y="205" width="12" height="28" rx="3" fill="#e01a1a"/>

            <rect x="115" y="203" width="14" height="32" rx="3" fill="#e01a1a"/>
            <rect x="131" y="210" width="30" height="18" rx="4" fill="#5a5a5a"/>
            <rect x="163" y="203" width="14" height="32" rx="3" fill="#e01a1a"/>

            <rect x="182" y="200" width="16" height="38" rx="3" fill="#e01a1a"/>
            <rect x="200" y="208" width="28" height="20" rx="4" fill="#5a5a5a"/>
            <rect x="230" y="200" width="16" height="38" rx="3" fill="#e01a1a"/>

            {/* Weight plates leaning */}
            <ellipse cx="60" cy="145" rx="32" ry="32" fill="#2a2a2a" stroke="#e01a1a" strokeWidth="4"/>
            <ellipse cx="60" cy="145" rx="20" ry="20" fill="#3a3a3a"/>
            <ellipse cx="60" cy="145" rx="6" ry="6" fill="#5a5a5a"/>

            <ellipse cx="140" cy="150" rx="40" ry="40" fill="#2a2a2a" stroke="#e01a1a" strokeWidth="4"/>
            <ellipse cx="140" cy="150" rx="26" ry="26" fill="#3a3a3a"/>
            <ellipse cx="140" cy="150" rx="7" ry="7" fill="#5a5a5a"/>

            <ellipse cx="222" cy="148" rx="28" ry="28" fill="#2a2a2a" stroke="#c01414" strokeWidth="3"/>
            <ellipse cx="222" cy="148" rx="17" ry="17" fill="#3a3a3a"/>
            <ellipse cx="222" cy="148" rx="5" ry="5" fill="#5a5a5a"/>
          </svg>
          <div className="absolute top-[-1.2rem] left-[-1.2rem] bg-gym-black border border-gym-steel py-3 px-5 font-mono text-[10px] tracking-[0.18em] uppercase text-gym-red z-[2]">
            Kakching, Manipur
          </div>
        </div>
        <div className="absolute bottom-[-1.5rem] right-[-1.5rem] bg-gym-red text-gym-white p-6 text-center z-[2]">
          <span className="font-condensed text-[2.2rem] font-black block leading-none">2015</span>
          <span className="font-mono text-[8.5px] tracking-[0.12em] uppercase opacity-80 mt-1 block">Founded</span>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="relative z-10"
      >
        <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-gym-red mb-4 flex items-center gap-3 before:content-[''] before:block before:w-10 before:h-px before:bg-gym-red">
          Who We Are
        </p>
        <h2 className="font-condensed text-[clamp(2.4rem,4.5vw,4rem)] font-black uppercase leading-[0.95] tracking-tighter mb-6">
          Built for<br/>Champions
        </h2>
        <p className="text-base font-light text-gym-off-white leading-relaxed mb-4">
          Kakching Sangai Gym was built with one mission — to give the people of Kakching access to a <strong className="text-gym-white font-semibold">world-class fitness experience</strong> without leaving Manipur. Named after the majestic Sangai deer, our gym embodies grace, power, and resilience.
        </p>
        <p className="text-base font-light text-gym-off-white leading-relaxed mb-4">
          From beginners finding their footing to competitive athletes grinding for gold, our facility is designed to <strong className="text-gym-white font-semibold">meet you where you are</strong> and push you beyond where you thought you could go.
        </p>
        
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-px border border-gym-steel">
          {[
            { icon: '🏋️', name: 'Premium Equipment', desc: 'Free weights, machines, cables — all maintained to perfection.' },
            { icon: '🥊', name: 'Combat Zone', desc: 'Dedicated boxing & martial arts training area.' },
            { icon: '🧬', name: 'Science-Backed', desc: 'Programs built on proven sports science and nutrition.' },
            { icon: '🔥', name: 'Elite Community', desc: 'A tribe of driven individuals who push each other daily.' }
          ].map((pillar, i) => (
            <div key={i} className="p-5 bg-gym-dark2 border border-gym-steel transition-colors hover:bg-gym-dark3">
              <div className="text-2xl mb-2">{pillar.icon}</div>
              <div className="font-condensed font-bold text-base uppercase tracking-wider text-gym-white mb-1">{pillar.name}</div>
              <div className="text-[13px] text-gym-steel-light leading-snug">{pillar.desc}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
