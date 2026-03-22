import React from 'react';

export default function Navbar() {
  return (
    <nav id="mainNav" className="fixed top-0 left-0 right-0 z-[500] flex justify-between items-center px-8 md:px-14 h-[72px] bg-gym-black/92 backdrop-blur-lg border-b border-gym-red/20">
      <a href="#hero" className="flex items-center gap-3 no-underline group">
        <div className="w-9 h-9 bg-gym-red flex items-center justify-center text-lg clip-hexagon transition-transform group-hover:scale-110">
          💪
        </div>
        <div className="font-condensed font-extrabold text-xl tracking-wider uppercase text-gym-white">
          Sangai <span className="text-gym-red">Gym</span>
        </div>
      </a>
      
      <ul className="hidden lg:flex gap-9 list-none">
        {['About', 'Programs', 'Pricing', 'Trainers', 'Schedule', 'Contact'].map((item) => (
          <li key={item}>
            <a 
              href={`#${item.toLowerCase()}`} 
              className="font-mono text-[11px] tracking-[0.18em] uppercase text-gym-off-white no-underline transition-colors hover:text-gym-white relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:right-full after:h-px after:bg-gym-red after:transition-[right] after:duration-300 hover:after:right-0"
            >
              {item}
            </a>
          </li>
        ))}
        <li>
          <a 
            href="#nutrition" 
            className="font-mono text-[11px] tracking-[0.18em] uppercase text-gym-yellow no-underline transition-colors hover:brightness-125 relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:right-full after:h-px after:bg-gym-yellow after:transition-[right] after:duration-300 hover:after:right-0"
          >
            🧪 Nutrition
          </a>
        </li>
      </ul>
      
      <button 
        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
        className="font-condensed font-bold text-[13.5px] tracking-[0.14em] uppercase bg-gym-red text-gym-white border-none py-2.5 px-7 clip-parallelogram-sm cursor-pointer transition-all hover:bg-gym-red-hot hover:scale-105"
      >
        Join Now
      </button>
    </nav>
  );
}
