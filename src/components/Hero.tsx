import React from 'react';

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen grid grid-cols-1 lg:grid-cols-2 relative overflow-hidden">
      {/* Diagonal split for desktop */}
      <div className="hidden lg:block absolute top-0 bottom-0 left-[48%] w-[120px] bg-gym-black -skew-x-4 z-[2]" />
      
      <div className="bg-gym-dark relative z-[3] flex flex-col justify-center px-8 md:px-20 py-36 lg:py-20 lg:clip-path-[polygon(0_0,100%_0,92%_100%,0_100%)]">
        {/* Animated grid lines bg */}
        <div className="absolute inset-0 animate-grid-move opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'repeating-linear-gradient(90deg, var(--color-gym-red) 0px, var(--color-gym-red) 1px, transparent 1px, transparent 80px), repeating-linear-gradient(0deg, var(--color-gym-red) 0px, var(--color-gym-red) 1px, transparent 1px, transparent 80px)' }} 
        />
        
        <div className="relative z-10">
          <p className="font-mono text-[10.5px] tracking-[0.28em] uppercase text-gym-red mb-6 flex items-center gap-4 before:content-[''] before:block before:w-12 before:h-px before:bg-gym-red">
            Kakching · Manipur · Est. 2015
          </p>
          
          <h1 className="font-condensed text-[clamp(4rem,8vw,7.5rem)] font-black leading-[0.9] uppercase tracking-tighter text-gym-white mb-6">
            <span className="text-outline">FORGE</span><br/>
            YOUR<br/>
            <span className="text-gym-red italic">LIMITS.</span>
          </h1>
          
          <p className="text-[17px] font-light text-gym-off-white leading-relaxed max-w-[400px] mb-10">
            Kakching's most powerful fitness destination. State-of-the-art equipment, elite coaches, and a community that pushes you beyond what you thought possible.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-14">
            <a href="#pricing" className="font-condensed font-bold text-[14.5px] tracking-[0.14em] uppercase bg-gym-red text-gym-white py-4 px-10 clip-parallelogram no-underline transition-all hover:bg-gym-red-hot hover:-translate-y-1">
              Start Training
            </a>
            <a href="#programs" className="font-condensed font-bold text-[14.5px] tracking-[0.14em] uppercase bg-transparent text-gym-white border-1.5 border-gym-steel py-4 px-10 clip-parallelogram no-underline transition-all hover:border-gym-red hover:text-gym-red hover:-translate-y-1">
              View Programs
            </a>
          </div>
          
          <div className="flex flex-wrap gap-8 lg:gap-0">
            {[
              { n: '800+', l: 'Active Members' },
              { n: '12', l: 'Expert Trainers' },
              { n: '9+', l: 'Years Strong' }
            ].map((stat, i) => (
              <div key={i} className="pr-8 border-r border-gym-steel last:border-none mr-8 last:mr-0">
                <div className="font-condensed text-[2.6rem] font-black text-gym-red leading-none">{stat.n}</div>
                <div className="font-mono text-[9.5px] tracking-[0.18em] uppercase text-gym-steel-light mt-1">{stat.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="hidden lg:flex relative z-[1] items-center justify-center bg-gym-black overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(224,26,26,0.08)_0%,transparent_70%)]" />
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="absolute w-[300px] h-[300px] rounded-full border border-gym-red/15 animate-puls-ring" />
          <div className="absolute w-[440px] h-[440px] rounded-full border border-gym-red/8 animate-puls-ring [animation-delay:0.7s]" />
          <div className="absolute w-[580px] h-[580px] rounded-full border border-gym-red/4 animate-puls-ring [animation-delay:1.4s]" />
        </div>
        
        <svg className="relative z-[2] w-[72%] max-w-[380px] animate-hero-float" viewBox="0 0 320 420" xmlns="http://www.w3.org/2000/svg">
          {/* Barbell */}
          <rect x="20" y="160" width="280" height="14" rx="7" fill="#3a3a3a"/>
          {/* Left plates */}
          <rect x="30" y="138" width="22" height="58" rx="3" fill="#e01a1a"/>
          <rect x="55" y="148" width="14" height="38" rx="2" fill="#c01414"/>
          {/* Right plates */}
          <rect x="268" y="138" width="22" height="58" rx="3" fill="#e01a1a"/>
          <rect x="251" y="148" width="14" height="38" rx="2" fill="#c01414"/>
          {/* Plate shine */}
          <rect x="31" y="140" width="4" height="50" rx="2" fill="rgba(255,255,255,0.15)"/>
          <rect x="269" y="140" width="4" height="50" rx="2" fill="rgba(255,255,255,0.15)"/>
          {/* Center bar grip */}
          <rect x="110" y="162" width="100" height="10" rx="5" fill="#5a5a5a"/>
          {/* Body */}
          <ellipse cx="160" cy="290" rx="52" ry="72" fill="#2a2a2a"/>
          {/* Abs lines */}
          <line x1="140" y1="270" x2="180" y2="270" stroke="rgba(224,26,26,0.3)" strokeWidth="1.5"/>
          <line x1="138" y1="285" x2="182" y2="285" stroke="rgba(224,26,26,0.3)" strokeWidth="1.5"/>
          <line x1="140" y1="300" x2="180" y2="300" stroke="rgba(224,26,26,0.3)" strokeWidth="1.5"/>
          <line x1="160" y1="258" x2="160" y2="315" stroke="rgba(224,26,26,0.2)" strokeWidth="1.5"/>
          {/* Arms */}
          <ellipse cx="100" cy="188" rx="18" ry="32" fill="#333" transform="rotate(-20,100,188)"/>
          <ellipse cx="220" cy="188" rx="18" ry="32" fill="#333" transform="rotate(20,220,188)"/>
          {/* Bicep highlights */}
          <ellipse cx="97" cy="183" rx="8" ry="14" fill="rgba(255,255,255,0.06)" transform="rotate(-20,97,183)"/>
          <ellipse cx="223" cy="183" rx="8" ry="14" fill="rgba(255,255,255,0.06)" transform="rotate(20,223,183)"/>
          {/* Hands on bar */}
          <ellipse cx="108" cy="167" rx="14" ry="10" fill="#4a3a30"/>
          <ellipse cx="212" cy="167" rx="14" ry="10" fill="#4a3a30"/>
          {/* Head */}
          <circle cx="160" cy="230" r="35" fill="#d4956a"/>
          {/* Hair */}
          <path d="M125 220 Q128 200 160 198 Q192 200 195 220 Q180 210 160 212 Q140 210 125 220 Z" fill="#1a1a1a"/>
          {/* Face features */}
          <circle cx="150" cy="228" r="3.5" fill="#2c1810"/>
          <circle cx="170" cy="228" r="3.5" fill="#2c1810"/>
          <path d="M148 240 Q160 247 172 240" stroke="#2c1810" strokeWidth="2" fill="none" strokeLinecap="round"/>
          {/* Headband */}
          <rect x="127" y="213" width="66" height="8" rx="4" fill="#e01a1a"/>
          {/* Shorts */}
          <path d="M108 340 Q108 360 130 362 L160 364 L190 362 Q212 360 212 340 L200 330 L160 332 L120 330 Z" fill="#e01a1a"/>
          {/* Shoes */}
          <ellipse cx="138" cy="390" rx="26" ry="12" fill="#222"/>
          <ellipse cx="182" cy="390" rx="26" ry="12" fill="#222"/>
          <rect x="115" y="378" width="46" height="14" rx="5" fill="#1a1a1a"/>
          <rect x="159" y="378" width="46" height="14" rx="5" fill="#1a1a1a"/>
          {/* Shoe stripe */}
          <rect x="117" y="384" width="40" height="3" rx="1.5" fill="#e01a1a"/>
          <rect x="161" y="384" width="40" height="3" rx="1.5" fill="#e01a1a"/>
        </svg>
      </div>
    </section>
  );
}
