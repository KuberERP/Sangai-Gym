import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gym-black border-t border-gym-steel">
      <div className="pt-16 px-8 md:px-20 pb-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 border-b border-gym-steel">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gym-red clip-hexagon flex items-center justify-center text-xl">💪</div>
            <div className="font-condensed font-black text-[1.3rem] uppercase tracking-wider text-gym-white">
              Sangai <span className="text-gym-red">Gym</span>
            </div>
          </div>
          <p className="text-[14px] font-light text-gym-steel-light leading-relaxed mb-6">
            Kakching's premier fitness destination. We exist to help every person in Manipur discover their strongest self — through discipline, community, and relentless effort.
          </p>
          <div className="flex gap-2.5">
            {['f', '📷', '▶', '💬'].map((icon, i) => (
              <a key={i} href="#" className="w-9 h-9 border border-gym-steel flex items-center justify-center text-[13.5px] text-gym-off-white no-underline transition-all hover:border-gym-red hover:bg-gym-red/10">
                {icon}
              </a>
            ))}
          </div>
        </div>
        
        <div>
          <div className="font-mono text-[9.5px] tracking-[0.2em] uppercase text-gym-red mb-5">// Navigate</div>
          <ul className="list-none flex flex-col gap-2.5">
            {['Home', 'About', 'Programs', 'Pricing', 'Coaches', 'Schedule'].map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`} className="text-[14px] font-light text-gym-steel-light no-underline transition-colors hover:text-gym-white">{link}</a>
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <div className="font-mono text-[9.5px] tracking-[0.2em] uppercase text-gym-red mb-5">// Programs</div>
          <ul className="list-none flex flex-col gap-2.5">
            {['Strength Training', 'Boxing', 'HIIT', 'Yoga', 'Zumba', 'Personal Training'].map((link) => (
              <li key={link}>
                <a href="#programs" className="text-[14px] font-light text-gym-steel-light no-underline transition-colors hover:text-gym-white">{link}</a>
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <div className="font-mono text-[9.5px] tracking-[0.2em] uppercase text-gym-yellow mb-5">// Sangai Nutrition</div>
          <ul className="list-none flex flex-col gap-2.5">
            {['Whey Protein', 'Isolate Protein', 'Mass Gainers', 'Pre-Workout', 'Creatine & Wellness'].map((link) => (
              <li key={link}>
                <a href="#nutrition" className="text-[14px] font-light text-gym-steel-light no-underline transition-colors hover:text-gym-white">{link}</a>
              </li>
            ))}
            <li>
              <a href="#nutrition" className="text-[14px] font-light text-gym-yellow no-underline transition-colors hover:brightness-125">🛒 Shop Now</a>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="py-6 px-8 md:px-20 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="font-mono text-[9px] tracking-[0.14em] uppercase text-gym-steel">
          © 2024 Kakching Sangai Gym & Sangai Nutrition · All Rights Reserved
        </div>
        <div className="text-[13px] text-gym-steel italic">
          No Days Off. No Excuses.
        </div>
      </div>
    </footer>
  );
}
