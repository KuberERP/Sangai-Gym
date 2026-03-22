import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Programs from './components/Programs';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Trainers from './components/Trainers';
import Testimonials from './components/Testimonials';
import Schedule from './components/Schedule';
import Nutrition from './components/Nutrition';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

export default function App() {
  return (
    <div className="relative min-h-screen bg-gym-black selection:bg-gym-red selection:text-gym-white">
      {/* Noise Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[9998] opacity-[0.035]" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }} 
      />
      
      <CustomCursor />
      <Navbar />
      
      <main>
        <Hero />
        <Marquee />
        <About />
        <Programs />
        <Features />
        <Pricing />
        <Trainers />
        <Testimonials />
        <Schedule />
        <Nutrition />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}
