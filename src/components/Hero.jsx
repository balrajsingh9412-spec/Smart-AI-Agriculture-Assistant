import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import CountUpRaw from 'react-countup';
const CountUp = typeof CountUpRaw === 'object' && CountUpRaw.default ? CountUpRaw.default : CountUpRaw;

import { useTranslation } from '../context/LanguageContext';
import RippleButton from './RippleButton';
import heroBg from '../assets/hero-bg.png';
import { Cloud, Leaf, Tractor, Sun, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

const Hero = () => {
  const { t } = useTranslation();
  const heroRef = useRef(null);
  const { scrollY } = useScroll();

  // Create parallax scroll effect on the background image
  const bgY = useTransform(scrollY, [0, 800], [0, 320]);
  const contentY = useTransform(scrollY, [0, 800], [0, -100]);
  const contentOpacity = useTransform(scrollY, [0, 600], [1, 0]);

  const handleExplore = () => {
    const element = document.getElementById('weather');
    if (element) {
      const y = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div 
      ref={heroRef}
      className="dark relative min-h-screen flex items-center justify-center overflow-hidden bg-farm-dark text-white pt-20"
    >
      {/* Parallax Background Image */}
      <motion.div 
        style={{ y: bgY }}
        className="absolute inset-0 z-0 bg-cover bg-center pointer-events-none scale-105"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1.05 }}
        transition={{ duration: 1.5 }}
      >
        <img 
          src={heroBg} 
          alt="Modern Farm Landscape" 
          className="w-full h-full object-cover filter brightness-[0.4] dark:brightness-[0.25]"
        />
        {/* Overlay Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-farm-dark/50 to-farm-dark dark:to-zinc-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-farm-dark/70 via-transparent to-transparent" />
      </motion.div>

      {/* Floating Animated Clouds */}
      <motion.div
        animate={{ x: [-40, 40, -40], y: [-10, 10, -10] }}
        transition={{ repeat: Infinity, duration: 25, ease: 'easeInOut' }}
        className="absolute top-1/4 left-10 text-white/10 dark:text-white/5 pointer-events-none hidden md:block"
      >
        <Cloud size={100} />
      </motion.div>

      <motion.div
        animate={{ x: [30, -30, 30], y: [15, -15, 15] }}
        transition={{ repeat: Infinity, duration: 30, ease: 'easeInOut' }}
        className="absolute top-1/3 right-12 text-white/10 dark:text-white/5 pointer-events-none hidden md:block"
      >
        <Cloud size={140} />
      </motion.div>

      {/* Floating Leaves */}
      <motion.div
        animate={{ y: [0, -15, 0], rotate: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
        className="absolute top-1/2 left-[15%] text-emerald-400/20 pointer-events-none hidden lg:block"
      >
        <Leaf size={40} className="transform -rotate-12" />
      </motion.div>

      <motion.div
        animate={{ y: [0, 20, 0], rotate: [0, -30, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
        className="absolute top-[60%] right-[20%] text-emerald-300/20 pointer-events-none hidden lg:block"
      >
        <Leaf size={48} className="transform rotate-45" />
      </motion.div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, cubicBezier: [0.16, 1, 0.3, 1] }}
          className="space-y-6 max-w-4xl mx-auto"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 backdrop-blur-md mb-2">
            <Sun size={14} className="animate-spin-slow" /> Next-Gen Smart Farming
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-none">
            <span className="block text-white mb-2">{t('heroTitle').split('AI')[0]}</span>
            <span className="bg-gradient-to-r from-emerald-400 to-green-300 bg-clip-text text-transparent text-glow font-black">
              AI {t('heroTitle').split('AI')[1]}
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-zinc-300/90 leading-relaxed max-w-2xl mx-auto">
            {t('heroSubtitle')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <RippleButton
              onClick={handleExplore}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-farm-green text-white font-bold hover:scale-105 hover:bg-emerald-600 transition-all btn-glow flex items-center justify-center gap-2"
            >
              {t('getStarted')} <ArrowRight size={18} />
            </RippleButton>
            <RippleButton
              onClick={handleExplore}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/10 text-white border border-white/20 hover:scale-105 hover:bg-white/25 transition-all backdrop-blur-md flex items-center justify-center gap-2 font-bold"
            >
              {t('exploreFeatures')}
            </RippleButton>
          </div>
        </motion.div>

        {/* Stats Grid with Animated CountUp */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          {/* Stat 1 */}
          <div className="glassmorphism p-5 rounded-2xl border border-white/10 text-center relative overflow-hidden group hover:border-emerald-500/50 transition-all duration-300">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-bl-full pointer-events-none" />
            <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400 text-glow">
              <CountUp end={50000} duration={3} separator="," enableScrollSpy scrollSpyOnce />+
            </div>
            <div className="text-xs sm:text-sm font-semibold text-zinc-300 mt-2">
              {t('statFarmers')}
            </div>
          </div>

          {/* Stat 2 */}
          <div className="glassmorphism p-5 rounded-2xl border border-white/10 text-center relative overflow-hidden group hover:border-emerald-500/50 transition-all duration-300">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-bl-full pointer-events-none" />
            <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400 text-glow">
              <CountUp end={120} duration={3} enableScrollSpy scrollSpyOnce />+
            </div>
            <div className="text-xs sm:text-sm font-semibold text-zinc-300 mt-2">
              {t('statCrops')}
            </div>
          </div>

          {/* Stat 3 */}
          <div className="glassmorphism p-5 rounded-2xl border border-white/10 text-center relative overflow-hidden group hover:border-emerald-500/50 transition-all duration-300">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-bl-full pointer-events-none" />
            <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400 text-glow">
              <CountUp end={98} duration={3} enableScrollSpy scrollSpyOnce />%
            </div>
            <div className="text-xs sm:text-sm font-semibold text-zinc-300 mt-2">
              {t('statAccuracy')}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tractor Movement Animation at section divider */}
      <div className="absolute bottom-0 left-0 right-0 h-10 overflow-hidden pointer-events-none z-10">
        <motion.div
          animate={{ x: ['-10%', '110%'] }}
          transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
          className="absolute bottom-1 text-emerald-400/40"
        >
          <Tractor size={36} className="transform flip-horizontal" />
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
