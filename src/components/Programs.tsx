import React from 'react';
import { motion } from 'motion/react';

const programs = [
  {
    num: '01',
    icon: '🏋️',
    name: 'Strength & Powerlifting',
    desc: 'Build raw strength through compound movements — squat, bench, deadlift. Progressive overload programming for serious gains.',
    badges: [{ text: 'Beginner to Pro', hot: true }, { text: '5 Days/Week', hot: false }]
  },
  {
    num: '02',
    icon: '🥊',
    name: 'Boxing & Combat',
    desc: 'Learn the sweet science. Technique, footwork, sparring, and the conditioning that makes fighters unstoppable.',
    badges: [{ text: 'All Levels', hot: true }, { text: '3 Days/Week', hot: false }]
  },
  {
    num: '03',
    icon: '🏃',
    name: 'HIIT & Cardio Blast',
    desc: 'High-intensity interval training that torches fat and spikes your metabolism. No equipment needed — just willpower.',
    badges: [{ text: 'Fat Loss', hot: false }, { text: '45 Min', hot: false }]
  },
  {
    num: '04',
    icon: '🧘',
    name: 'Yoga & Flexibility',
    desc: 'Restore, recover, and build the functional mobility that keeps your body performing at its peak every single day.',
    badges: [{ text: 'Recovery', hot: false }, { text: '60 Min', hot: false }]
  },
  {
    num: '05',
    icon: '💃',
    name: 'Zumba & Dance Fitness',
    desc: 'Burn calories while having the time of your life. High-energy dance-based cardio that doesn\'t feel like a workout.',
    badges: [{ text: 'Most Popular', hot: true }, { text: '4 Days/Week', hot: false }]
  },
  {
    num: '06',
    icon: '🧑‍💼',
    name: 'Personal Training',
    desc: '1-on-1 sessions tailored entirely to your goals. Your schedule, your pace, your results — guided by our best coaches.',
    badges: [{ text: 'Custom Plan', hot: true }, { text: 'Flexible', hot: false }]
  }
];

export default function Programs() {
  return (
    <section id="programs" className="py-28 px-8 md:px-20 bg-gym-black relative overflow-hidden after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-px after:bg-gradient-to-r after:from-transparent after:via-gym-steel after:to-transparent">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-gym-red mb-3.5 flex items-center gap-3 before:content-[''] before:block before:w-10 before:h-px before:bg-gym-red">
            What We Offer
          </p>
          <h2 className="font-condensed text-[clamp(2.4rem,4.5vw,4rem)] font-black uppercase leading-[0.95] tracking-tighter">
            Training Programs
          </h2>
        </motion.div>
        <motion.a 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          href="#contact" 
          className="font-condensed font-bold text-[14.5px] tracking-[0.14em] uppercase bg-transparent text-gym-white border-1.5 border-gym-steel py-4 px-10 clip-parallelogram no-underline transition-all hover:border-gym-red hover:text-gym-red hover:-translate-y-1 mt-6 md:mt-0"
        >
          View Full Schedule →
        </motion.a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gym-steel border border-gym-steel">
        {programs.map((prog, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="bg-gym-dark p-10 relative overflow-hidden group transition-colors hover:bg-gym-dark2 before:content-[''] before:absolute before:top-0 before:left-0 before:right-0 before:h-[3px] before:bg-gym-red before:scale-x-0 before:origin-left before:transition-transform before:duration-350 hover:before:scale-x-100"
          >
            <div className="font-condensed text-[4rem] font-black text-gym-red/12 leading-none mb-2 transition-colors group-hover:text-gym-red/25">
              {prog.num}
            </div>
            <div className="text-3xl mb-4">{prog.icon}</div>
            <div className="font-condensed font-extrabold text-2xl uppercase tracking-wider text-gym-white mb-3">
              {prog.name}
            </div>
            <p className="text-[14.5px] font-light text-gym-off-white leading-relaxed mb-6">
              {prog.desc}
            </p>
            <div className="flex flex-wrap gap-4">
              {prog.badges.map((badge, j) => (
                <span 
                  key={j} 
                  className={`font-mono text-[9.5px] tracking-[0.14em] uppercase py-1 px-3 border border-gym-steel ${badge.hot ? 'border-gym-red-dim text-gym-red' : 'text-gym-steel-light'}`}
                >
                  {badge.text}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
