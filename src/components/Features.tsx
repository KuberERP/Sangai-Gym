import React from 'react';
import { motion } from 'motion/react';

export default function Features() {
  const features = [
    { icon: '⚡', name: 'Open 18 Hrs', desc: '5 AM to 11 PM. Train on your schedule, no excuses.' },
    { icon: '🚿', name: 'Full Facilities', desc: 'Locker rooms, showers, and changing areas — clean and modern.' },
    { icon: '🥗', name: 'Nutrition Plans', desc: 'Diet programs customised by our certified nutrition coaches.' },
    { icon: '📲', name: 'Progress Tracking', desc: 'Track workouts, measurements, and milestones monthly.' }
  ];

  return (
    <section id="features" className="bg-gym-red py-14 px-8 md:px-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
      {features.map((feat, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="px-0 lg:px-10 border-b lg:border-b-0 lg:border-r border-white/20 last:border-none text-center pb-8 lg:pb-0"
        >
          <div className="text-[2rem] mb-3">{feat.icon}</div>
          <div className="font-condensed font-extrabold text-[1.1rem] uppercase tracking-wider text-gym-white mb-1.5">{feat.name}</div>
          <div className="text-[13px] text-white/70 leading-relaxed">{feat.desc}</div>
        </motion.div>
      ))}
    </section>
  );
}
