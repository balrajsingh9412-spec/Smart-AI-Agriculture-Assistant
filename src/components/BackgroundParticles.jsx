import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const BackgroundParticles = () => {
  const particles = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage of screen width
      size: Math.random() * 16 + 10, // size in px
      delay: Math.random() * 10,
      duration: Math.random() * 15 + 15, // speed
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute text-emerald-600/10 dark:text-emerald-500/5 select-none"
          initial={{ 
            top: "-5%", 
            left: `${p.x}%`, 
            rotate: 0,
            opacity: 0
          }}
          animate={{
            top: "105%",
            left: [`${p.x}%`, `${p.x + (Math.random() * 10 - 5)}%`, `${p.x + (Math.random() * 20 - 10)}%`],
            rotate: 360,
            opacity: [0, 0.4, 0.4, 0]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear"
          }}
          style={{ width: p.size, height: p.size }}
        >
          {p.id % 2 === 0 ? (
            // Leaf SVG
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
              <path d="M17 8C8 10 4 19 4 19S13 15 16 8C17.66 8 20.34 9.66 21 11C20.34 7.66 18.66 5.34 17 8Z" />
            </svg>
          ) : (
            // Wheat Seed/Leaf SVG
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
              <path d="M12 2C11.5 4 10 7.5 10 9.5C10 11.5 11.5 13 12 15C12.5 13 14 11.5 14 9.5C14 7.5 12.5 4 12 2Z" />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
};

export default BackgroundParticles;
