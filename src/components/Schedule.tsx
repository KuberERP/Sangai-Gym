import React from 'react';
import { motion } from 'motion/react';

const schedule = [
  { class: 'Strength Training', mon: '6:00 AM', wed: '6:00 AM', fri: '6:00 AM', sat: '7:00 AM', level: 'All Levels', coach: 'Tomba', badge: 'b' },
  { class: 'HIIT Blast', mon: '7:00 AM', wed: '7:00 AM', fri: '7:00 AM', sat: '8:00 AM', level: 'Intermediate', coach: 'Roshan', badge: 'b' },
  { class: 'Zumba', mon: '—', wed: '5:30 PM', fri: '5:30 PM', sat: '10:00 AM', level: 'Beginner', coach: 'Priya', badge: 'c' },
  { class: 'Boxing', mon: '5:00 PM', wed: '—', fri: '5:00 PM', sat: '9:00 AM', level: 'All Levels', coach: 'Roshan', badge: 'b' },
  { class: 'Yoga & Stretch', mon: '—', wed: '6:30 PM', fri: '—', sat: '7:00 AM', level: 'All Levels', coach: 'Priya', badge: 'c' }
];

export default function Schedule() {
  return (
    <section id="schedule" className="py-28 px-8 md:px-20 bg-gym-black">
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-mono text-[10px] tracking-[0.26em] uppercase text-gym-red mb-3.5 flex items-center gap-3 before:content-[''] before:block before:w-10 before:h-px before:bg-gym-red"
      >
        Weekly Timetable
      </motion.p>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="font-condensed text-[clamp(2.4rem,4.5vw,4rem)] font-black uppercase leading-[0.95] tracking-tighter"
      >
        Class Schedule
      </motion.h2>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="overflow-x-auto mt-12"
      >
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="font-mono text-[10px] tracking-[0.18em] uppercase text-gym-red p-4 md:p-6 text-left border-b border-gym-steel bg-gym-dark">Class</th>
              <th className="font-mono text-[10px] tracking-[0.18em] uppercase text-gym-red p-4 md:p-6 text-left border-b border-gym-steel bg-gym-dark">Monday</th>
              <th className="font-mono text-[10px] tracking-[0.18em] uppercase text-gym-red p-4 md:p-6 text-left border-b border-gym-steel bg-gym-dark">Wednesday</th>
              <th className="font-mono text-[10px] tracking-[0.18em] uppercase text-gym-red p-4 md:p-6 text-left border-b border-gym-steel bg-gym-dark">Friday</th>
              <th className="font-mono text-[10px] tracking-[0.18em] uppercase text-gym-red p-4 md:p-6 text-left border-b border-gym-steel bg-gym-dark">Saturday</th>
              <th className="font-mono text-[10px] tracking-[0.18em] uppercase text-gym-red p-4 md:p-6 text-left border-b border-gym-steel bg-gym-dark">Level</th>
              <th className="font-mono text-[10px] tracking-[0.18em] uppercase text-gym-red p-4 md:p-6 text-left border-b border-gym-steel bg-gym-dark">Coach</th>
            </tr>
          </thead>
          <tbody>
            {schedule.map((row, i) => (
              <tr key={i} className="group">
                <td className="p-4 md:p-6 text-base font-condensed font-bold uppercase text-gym-white border-b border-gym-steel/50 bg-gym-dark2 group-hover:bg-gym-dark3 transition-colors">{row.class}</td>
                <td className="p-4 md:p-6 text-[14.5px] text-gym-off-white border-b border-gym-steel/50 bg-gym-dark2 group-hover:bg-gym-dark3 transition-colors">{row.mon}</td>
                <td className="p-4 md:p-6 text-[14.5px] text-gym-off-white border-b border-gym-steel/50 bg-gym-dark2 group-hover:bg-gym-dark3 transition-colors">{row.wed}</td>
                <td className="p-4 md:p-6 text-[14.5px] text-gym-off-white border-b border-gym-steel/50 bg-gym-dark2 group-hover:bg-gym-dark3 transition-colors">{row.fri}</td>
                <td className="p-4 md:p-6 text-[14.5px] text-gym-off-white border-b border-gym-steel/50 bg-gym-dark2 group-hover:bg-gym-dark3 transition-colors">{row.sat}</td>
                <td className="p-4 md:p-6 text-[14.5px] text-gym-off-white border-b border-gym-steel/50 bg-gym-dark2 group-hover:bg-gym-dark3 transition-colors">
                  <span className={`inline-block font-mono text-[8.5px] tracking-[0.12em] uppercase py-1 px-2.5 border ${row.badge === 'b' ? 'border-gym-red-dim text-gym-red' : 'border-[#1a5a2a] text-[#3dba6c]'}`}>
                    {row.level}
                  </span>
                </td>
                <td className="p-4 md:p-6 text-[14.5px] text-gym-off-white border-b border-gym-steel/50 bg-gym-dark2 group-hover:bg-gym-dark3 transition-colors">{row.coach}</td>
              </tr>
            ))}
            <tr className="group">
              <td className="p-4 md:p-6 text-base font-condensed font-bold uppercase text-gym-white border-b border-gym-steel/50 bg-gym-dark2 group-hover:bg-gym-dark3 transition-colors">Personal Training</td>
              <td colSpan={4} className="p-4 md:p-6 text-[14.5px] text-gym-steel-light border-b border-gym-steel/50 bg-gym-dark2 group-hover:bg-gym-dark3 transition-colors">By Appointment Only — Contact Us to Book</td>
              <td className="p-4 md:p-6 text-[14.5px] text-gym-off-white border-b border-gym-steel/50 bg-gym-dark2 group-hover:bg-gym-dark3 transition-colors">
                <span className="inline-block font-mono text-[8.5px] tracking-[0.12em] uppercase py-1 px-2.5 border border-[#1a3a7a] text-[#5a9aff]">
                  Custom
                </span>
              </td>
              <td className="p-4 md:p-6 text-[14.5px] text-gym-off-white border-b border-gym-steel/50 bg-gym-dark2 group-hover:bg-gym-dark3 transition-colors">Any</td>
            </tr>
          </tbody>
        </table>
      </motion.div>
    </section>
  );
}
