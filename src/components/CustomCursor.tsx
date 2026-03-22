import React, { useState, useEffect } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [ringPos, setRingPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    let frameId: number;
    const animateRing = () => {
      setRingPos(prev => ({
        x: prev.x + (pos.x - prev.x) * 0.15,
        y: prev.y + (pos.y - prev.y) * 0.15
      }));
      frameId = requestAnimationFrame(animateRing);
    };
    frameId = requestAnimationFrame(animateRing);
    return () => cancelAnimationFrame(frameId);
  }, [pos]);

  useEffect(() => {
    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    const interactiveElements = document.querySelectorAll('a, button, select, input, textarea');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      <div 
        className="fixed w-2.5 h-2.5 bg-gym-red rounded-full pointer-events-none z-[99999] -translate-x-1/2 -translate-y-1/2 transition-[width,height,background] duration-200 hidden md:block"
        style={{ 
          left: pos.x, 
          top: pos.y,
          width: isHovering ? '16px' : '10px',
          height: isHovering ? '16px' : '10px'
        }}
      />
      <div 
        className="fixed w-[38px] h-[38px] border-1.5 border-gym-red rounded-full pointer-events-none z-[99998] -translate-x-1/2 -translate-y-1/2 opacity-50 transition-[width,height,opacity] duration-200 hidden md:block"
        style={{ 
          left: ringPos.x, 
          top: ringPos.y,
          width: isHovering ? '56px' : '38px',
          height: isHovering ? '56px' : '38px'
        }}
      />
    </>
  );
}
