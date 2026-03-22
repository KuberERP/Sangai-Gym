import React, { useState } from 'react';
import { motion } from 'motion/react';

export default function Contact() {
  const [formData, setFormData] = useState({
    fname: '',
    lname: '',
    phone: '',
    email: '',
    plan: 'Pro – ₹1,399/mo',
    goal: 'Muscle Gain',
    notes: ''
  });
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fname || !formData.phone) {
      alert('Please enter your name and phone number.');
      return;
    }
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3500);
    setFormData({
      fname: '',
      lname: '',
      phone: '',
      email: '',
      plan: 'Pro – ₹1,399/mo',
      goal: 'Muscle Gain',
      notes: ''
    });
  };

  return (
    <section id="contact" className="py-28 px-8 md:px-20 bg-gym-dark grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
      {showToast && (
        <div className="fixed bottom-8 right-8 bg-gym-red text-gym-white py-4 px-7 font-mono text-[11px] tracking-[0.12em] uppercase clip-parallelogram z-[9000]">
          ✓ Membership Request Sent!
        </div>
      )}

      <motion.div 
        initial={{ opacity: 0, x: -28 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-gym-red mb-3.5 flex items-center gap-3 before:content-[''] before:block before:w-10 before:h-px before:bg-gym-red">
          Find Us
        </p>
        <h2 className="font-condensed text-[clamp(2.4rem,4.5vw,4rem)] font-black uppercase leading-[0.95] tracking-tighter mb-5">
          Visit or<br/>Join Today
        </h2>
        <p className="text-base font-light text-gym-off-white leading-relaxed mb-10">
          Come see us in Kakching or fill the membership form and we'll reach out to get you started within 24 hours.
        </p>

        <div className="flex flex-col gap-5">
          {[
            { icon: '📍', label: 'Address', val: 'Kakching Town, Kakching District, Manipur – 795103' },
            { icon: '📞', label: 'Phone', val: '+91 70052 13426' },
            { icon: '✉️', label: 'Email', val: 'info@kakchingsangaigym.com' },
            { icon: '📲', label: 'WhatsApp', val: '+91 70052 13426' }
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="w-10 h-10 bg-gym-dark2 border border-gym-steel flex items-center justify-center text-base flex-shrink-0 border-t-2 border-t-gym-red">
                {item.icon}
              </div>
              <div>
                <div className="font-mono text-[9.5px] tracking-[0.16em] uppercase text-gym-red mb-1">{item.label}</div>
                <div className="text-[14.5px] text-gym-off-white">{item.val}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 border border-gym-steel border-t-2 border-t-gym-red">
          <div className="p-3 px-5 bg-gym-dark2 font-mono text-[10px] tracking-[0.2em] uppercase text-gym-red border-b border-gym-steel">
            // Opening Hours
          </div>
          {[
            { day: 'Monday – Friday', hours: '5:00 AM – 11:00 PM' },
            { day: 'Saturday', hours: '5:00 AM – 10:00 PM' },
            { day: 'Sunday', hours: '6:00 AM – 8:00 PM' },
            { day: 'Public Holidays', hours: '7:00 AM – 5:00 PM' }
          ].map((row, i) => (
            <div key={i} className="flex justify-between p-3 px-5 border-b border-gym-steel/40 last:border-none text-[14px] text-gym-off-white">
              <span>{row.day}</span>
              <span className="text-gym-white font-medium">{row.hours}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: 28 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="bg-gym-dark2 border border-gym-steel border-t-[3px] border-t-gym-red p-10"
      >
        <div className="font-condensed font-black text-[2rem] uppercase tracking-wider text-gym-white mb-1.5">Join Sangai Gym</div>
        <div className="text-[14px] text-gym-steel-light mb-8">Fill out the form below and we'll get in touch within 24 hours.</div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4.5">
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[9.5px] tracking-[0.16em] uppercase text-gym-steel-light">First Name</label>
              <input 
                type="text" 
                placeholder="Tomba"
                value={formData.fname}
                onChange={e => setFormData({...formData, fname: e.target.value})}
                className="w-full bg-gym-dark3 border border-gym-steel border-b-gym-steel-light p-3 font-sans text-[15px] text-gym-white outline-none transition-colors focus:border-gym-red"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[9.5px] tracking-[0.16em] uppercase text-gym-steel-light">Last Name</label>
              <input 
                type="text" 
                placeholder="Singh"
                value={formData.lname}
                onChange={e => setFormData({...formData, lname: e.target.value})}
                className="w-full bg-gym-dark3 border border-gym-steel border-b-gym-steel-light p-3 font-sans text-[15px] text-gym-white outline-none transition-colors focus:border-gym-red"
              />
            </div>
          </div>
          <div className="flex flex-col gap-1.5 mb-4.5">
            <label className="font-mono text-[9.5px] tracking-[0.16em] uppercase text-gym-steel-light">Phone Number</label>
            <input 
              type="tel" 
              placeholder="+91 98765 43210"
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value})}
              className="w-full bg-gym-dark3 border border-gym-steel border-b-gym-steel-light p-3 font-sans text-[15px] text-gym-white outline-none transition-colors focus:border-gym-red"
            />
          </div>
          <div className="flex flex-col gap-1.5 mb-4.5">
            <label className="font-mono text-[9.5px] tracking-[0.16em] uppercase text-gym-steel-light">Email</label>
            <input 
              type="email" 
              placeholder="you@email.com"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
              className="w-full bg-gym-dark3 border border-gym-steel border-b-gym-steel-light p-3 font-sans text-[15px] text-gym-white outline-none transition-colors focus:border-gym-red"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4.5">
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[9.5px] tracking-[0.16em] uppercase text-gym-steel-light">Membership Plan</label>
              <select 
                value={formData.plan}
                onChange={e => setFormData({...formData, plan: e.target.value})}
                className="w-full bg-gym-dark3 border border-gym-steel border-b-gym-steel-light p-3 font-sans text-[15px] text-gym-white outline-none transition-colors focus:border-gym-red appearance-none"
              >
                <option>Starter – ₹799/mo</option>
                <option>Pro – ₹1,399/mo</option>
                <option>Elite – ₹2,199/mo</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[9.5px] tracking-[0.16em] uppercase text-gym-steel-light">Primary Goal</label>
              <select 
                value={formData.goal}
                onChange={e => setFormData({...formData, goal: e.target.value})}
                className="w-full bg-gym-dark3 border border-gym-steel border-b-gym-steel-light p-3 font-sans text-[15px] text-gym-white outline-none transition-colors focus:border-gym-red appearance-none"
              >
                <option>Weight Loss</option>
                <option>Muscle Gain</option>
                <option>General Fitness</option>
                <option>Sports Performance</option>
                <option>Flexibility & Wellness</option>
              </select>
            </div>
          </div>
          <div className="flex flex-col gap-1.5 mb-6">
            <label className="font-mono text-[9.5px] tracking-[0.16em] uppercase text-gym-steel-light">Any Questions or Notes?</label>
            <textarea 
              placeholder="Tell us about any injuries, schedule preferences, or questions…"
              value={formData.notes}
              onChange={e => setFormData({...formData, notes: e.target.value})}
              className="w-full bg-gym-dark3 border border-gym-steel border-b-gym-steel-light p-3 font-sans text-[15px] text-gym-white outline-none transition-colors focus:border-gym-red min-h-[80px] resize-vertical"
            />
          </div>
          <button 
            type="submit"
            className="w-full font-condensed font-black text-base tracking-[0.18em] uppercase bg-gym-red text-gym-white border-none py-4 clip-parallelogram cursor-pointer transition-all hover:bg-gym-red-hot hover:scale-[1.02]"
          >
            SECURE MY SPOT →
          </button>
        </form>
      </motion.div>
    </section>
  );
}
