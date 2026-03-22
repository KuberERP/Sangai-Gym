import React from 'react';
import { motion } from 'motion/react';

const trainers = [
  {
    name: 'Tomba Singh',
    role: '// Head Strength Coach',
    bio: '10+ years coaching competitive powerlifters. Former state champion, now shaping Manipur\'s strongest athletes.',
    specs: ['Powerlifting', 'Hypertrophy', 'Programming'],
    svg: (
      <svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">
        <circle cx="100" cy="70" r="38" fill="#d4956a"/>
        <path d="M62 65 Q65 40 100 37 Q135 40 138 65 Q120 55 100 57 Q80 55 62 65Z" fill="#111"/>
        <circle cx="89" cy="68" r="4" fill="#2c1810"/>
        <circle cx="111" cy="68" r="4" fill="#2c1810"/>
        <path d="M88 82 Q100 90 112 82" stroke="#2c1810" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <rect x="78" y="60" width="44" height="7" rx="3.5" fill="#e01a1a"/>
        <path d="M52 175 Q52 145 100 140 Q148 145 148 175 L152 230 Q152 242 100 244 Q48 242 48 230Z" fill="#222"/>
        <ellipse cx="75" cy="155" rx="18" ry="28" fill="#333" transform="rotate(-15,75,155)"/>
        <ellipse cx="125" cy="155" rx="18" ry="28" fill="#333" transform="rotate(15,125,155)"/>
      </svg>
    )
  },
  {
    name: 'Priya Devi',
    role: '// Zumba & Yoga Coach',
    bio: 'Certified dance fitness instructor and yoga practitioner. 7 years helping women transform their bodies and minds.',
    specs: ['Zumba', 'Yoga', 'Flexibility'],
    svg: (
      <svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">
        <circle cx="100" cy="70" r="36" fill="#c8836a"/>
        <path d="M65 60 Q68 38 100 36 Q132 38 135 60 Q120 50 100 52 Q80 50 65 60Z" fill="#1a1a1a"/>
        <circle cx="90" cy="68" r="3.5" fill="#2c1810"/>
        <circle cx="110" cy="68" r="3.5" fill="#2c1810"/>
        <path d="M89 81 Q100 88 111 81" stroke="#2c1810" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M55 175 Q55 148 100 143 Q145 148 145 175 L148 228 Q148 240 100 242 Q52 240 52 228Z" fill="#1a1a1a"/>
        <ellipse cx="76" cy="158" rx="16" ry="26" fill="#2a2a2a" transform="rotate(-12,76,158)"/>
        <ellipse cx="124" cy="158" rx="16" ry="26" fill="#2a2a2a" transform="rotate(12,124,158)"/>
      </svg>
    )
  },
  {
    name: 'Roshan Meitei',
    role: '// Boxing & HIIT Coach',
    bio: 'State-level boxing medallist turned coach. Combines combat technique with explosive conditioning for unreal results.',
    specs: ['Boxing', 'HIIT', 'Conditioning'],
    svg: (
      <svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">
        <circle cx="100" cy="70" r="37" fill="#b87a50"/>
        <path d="M63 63 Q66 41 100 38 Q134 41 137 63 Q122 53 100 55 Q78 53 63 63Z" fill="#0a0a0a"/>
        <circle cx="89" cy="68" r="4" fill="#1a0808"/>
        <circle cx="111" cy="68" r="4" fill="#1a0808"/>
        <path d="M88 82 Q100 89 112 82" stroke="#1a0808" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M50 178 Q50 146 100 141 Q150 146 150 178 L154 232 Q154 244 100 246 Q46 244 46 232Z" fill="#1e1e1e"/>
        <ellipse cx="72" cy="156" rx="20" ry="30" fill="#2e2e2e" transform="rotate(-18,72,156)"/>
        <ellipse cx="128" cy="156" rx="20" ry="30" fill="#2e2e2e" transform="rotate(18,128,156)"/>
      </svg>
    )
  }
];

export default function Trainers() {
  return (
    <section id="trainers" className="py-28 px-8 md:px-20 bg-gym-black relative">
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-mono text-[10px] tracking-[0.26em] uppercase text-gym-red mb-3.5 flex items-center gap-3 before:content-[''] before:block before:w-10 before:h-px before:bg-gym-red"
      >
        The Team
      </motion.p>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="font-condensed text-[clamp(2.4rem,4.5vw,4rem)] font-black uppercase leading-[0.95] tracking-tighter"
      >
        Our Coaches
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
        {trainers.map((trainer, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="bg-gym-dark2 border border-gym-steel overflow-hidden transition-transform duration-300 hover:-translate-y-1.5"
          >
            <div className="h-[280px] bg-gym-dark3 flex items-center justify-center relative overflow-hidden before:content-[''] before:absolute before:bottom-0 before:left-0 before:right-0 before:h-[60%] before:bg-gradient-to-t before:from-gym-dark2 before:to-transparent before:z-[1]">
              <div className="absolute top-0 left-0 w-1 h-full bg-gym-red" />
              <div className="relative z-0 w-[55%]">
                {trainer.svg}
              </div>
            </div>
            
            <div className="p-6">
              <div className="font-condensed font-extrabold text-[1.4rem] uppercase tracking-wider text-gym-white mb-1">
                {trainer.name}
              </div>
              <div className="font-mono text-[9.5px] tracking-[0.18em] uppercase text-gym-red mb-3">
                {trainer.role}
              </div>
              <p className="text-[13.5px] text-gym-off-white leading-relaxed mb-5">
                {trainer.bio}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {trainer.specs.map((spec, j) => (
                  <span key={j} className="font-mono text-[9px] tracking-[0.1em] uppercase py-1 px-2.5 border border-gym-steel text-gym-steel-light">
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
