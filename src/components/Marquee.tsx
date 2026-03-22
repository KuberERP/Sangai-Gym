import React from 'react';

export default function Marquee() {
  const items = [
    "Strength Training", "Cardio", "Boxing", "Yoga", "Zumba", 
    "Personal Training", "Nutrition Coaching", "Weight Loss", 
    "Muscle Building", "Kakching · Manipur"
  ];

  return (
    <div className="bg-gym-red py-3.5 overflow-hidden relative z-10">
      <div className="inline-block whitespace-nowrap animate-ticker">
        {[...items, ...items].map((item, i) => (
          <React.Fragment key={i}>
            <span className="font-condensed font-bold text-[13px] tracking-[0.22em] uppercase text-gym-white mx-8">
              {item}
            </span>
            {i < (items.length * 2 - 1) && <span className="text-white/40 mx-0 font-condensed font-bold text-[13px] tracking-[0.22em] uppercase">//</span>}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
