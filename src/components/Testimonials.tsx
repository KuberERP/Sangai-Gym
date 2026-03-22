import React from 'react';
import { motion } from 'motion/react';

const testimonials = [
  {
    stars: '★★★★★',
    text: '"Joined Sangai Gym 8 months ago at 94 kg. I\'m now 74 kg and deadlifting 120. Tomba\'s programming is no joke — this place changes lives."',
    avatar: 'L',
    name: 'Lamyanba Khuman',
    detail: 'Pro Member · Lost 20kg'
  },
  {
    stars: '★★★★★',
    text: '"Priya\'s Zumba class is the highlight of my week. I\'ve lost 12 kg, my posture is better, and I actually look forward to working out now. Never thought I\'d say that!"',
    avatar: 'S',
    name: 'Sanahanbi Wangkhem',
    detail: 'Starter Member · 6 Months'
  },
  {
    stars: '★★★★★',
    text: '"Best gym in Kakching, no contest. Equipment is top notch, trainers are serious, and the atmosphere pushes you to work harder every session."',
    avatar: 'R',
    name: 'Romen Leishangthem',
    detail: 'Elite Member · 2 Years'
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-28 px-8 md:px-20 bg-gym-dark relative overflow-hidden before:content-['\22'] before:absolute before:top-12 before:right-12 before:font-condensed before:text-[20rem] before:font-black before:text-gym-red/5 before:leading-none before:pointer-events-none">
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-mono text-[10px] tracking-[0.26em] uppercase text-gym-red mb-3.5 flex items-center gap-3 before:content-[''] before:block before:w-10 before:h-px before:bg-gym-red"
      >
        Real Results
      </motion.p>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="font-condensed text-[clamp(2.4rem,4.5vw,4rem)] font-black uppercase leading-[0.95] tracking-tighter"
      >
        Members Speak
      </motion.h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-14">
        {testimonials.map((testi, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="bg-gym-dark2 border border-gym-steel p-8 relative transition-colors duration-200 hover:border-gym-red-dim"
          >
            <div className="text-gym-yellow text-[12px] tracking-[3px] mb-5">{testi.stars}</div>
            <div className="text-[15px] italic text-gym-off-white leading-relaxed mb-6">{testi.text}</div>
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 bg-gym-red clip-hexagon flex items-center justify-center font-condensed font-black text-base text-gym-white flex-shrink-0">
                {testi.avatar}
              </div>
              <div>
                <div className="font-condensed font-bold text-base uppercase tracking-wider text-gym-white">{testi.name}</div>
                <div className="font-mono text-[9px] tracking-[0.12em] uppercase text-gym-steel-light">{testi.detail}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
