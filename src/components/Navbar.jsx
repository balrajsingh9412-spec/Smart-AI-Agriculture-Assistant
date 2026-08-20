import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '../context/LanguageContext';
import { useSettings } from '../context/SettingsContext';
import { Menu, X, Sun, Moon, Globe, Settings, Sprout } from 'lucide-react';
import RippleButton from './RippleButton';

const Navbar = ({ onOpenSettings }) => {
  const { language, setLanguage, t } = useTranslation();
  const { darkMode, setDarkMode } = useSettings();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'weather', label: t('navWeather') },
    { id: 'crops', label: t('navCrops') },
    { id: 'fertilizer', label: t('navFertilizer') },
    { id: 'tractors', label: t('navTractors') },
  ];

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80; // height of fixed navbar
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'pb', label: 'ਪੰਜਾਬੀ' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, type: 'spring', stiffness: 80 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'py-3 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-md shadow-lg border-b border-white/20 dark:border-white/5'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
              className="p-2 rounded-xl bg-farm-green text-white shadow-md shadow-emerald-600/30"
            >
              <Sprout size={24} />
            </motion.div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-farm-green to-emerald-700 bg-clip-text text-transparent dark:from-emerald-400 dark:to-emerald-200">
              {t('title')}
            </span>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="text-sm font-semibold text-zinc-700 hover:text-farm-green dark:text-zinc-200 dark:hover:text-emerald-400 transition-colors relative group py-2"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-farm-green dark:bg-emerald-400 transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* Right Action Icons */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language dropdown */}
            <div className="relative">
              <RippleButton
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="p-2 rounded-xl bg-white/40 dark:bg-zinc-900/40 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 text-zinc-700 dark:text-zinc-200 border border-zinc-200/50 dark:border-zinc-800"
              >
                <Globe size={18} />
              </RippleButton>

              <AnimatePresence>
                {langDropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setLangDropdownOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-32 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 shadow-xl overflow-hidden z-20"
                    >
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => {
                            setLanguage(lang.code);
                            setLangDropdownOpen(false);
                          }}
                          className={`w-full px-4 py-2 text-left text-sm hover:bg-farm-green/10 dark:hover:bg-emerald-500/10 transition-colors ${
                            language === lang.code
                              ? 'text-farm-green dark:text-emerald-400 font-bold bg-farm-green/5 dark:bg-emerald-500/5'
                              : 'text-zinc-700 dark:text-zinc-300'
                          }`}
                        >
                          {lang.label}
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Dark mode */}
            <RippleButton
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl bg-white/40 dark:bg-zinc-900/40 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 text-zinc-700 dark:text-zinc-200 border border-zinc-200/50 dark:border-zinc-800"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </RippleButton>

            {/* Settings */}
            <RippleButton
              onClick={onOpenSettings}
              className="p-2 rounded-xl bg-white/40 dark:bg-zinc-900/40 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 text-zinc-700 dark:text-zinc-200 border border-zinc-200/50 dark:border-zinc-800"
            >
              <Settings size={18} />
            </RippleButton>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex md:hidden items-center gap-2">
            <RippleButton
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl bg-white/40 dark:bg-zinc-900/40 text-zinc-700 dark:text-zinc-200"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </RippleButton>
            <RippleButton
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white/40 dark:bg-zinc-900/40 text-zinc-700 dark:text-zinc-200"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </RippleButton>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 px-4 pt-2 pb-4 space-y-2 shadow-xl"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="block w-full text-left py-2 px-3 rounded-lg text-base font-semibold text-zinc-700 hover:text-farm-green hover:bg-zinc-100 dark:text-zinc-200 dark:hover:text-emerald-400 dark:hover:bg-zinc-900 transition-all"
              >
                {item.label}
              </button>
            ))}
            
            <div className="h-px bg-zinc-200 dark:bg-zinc-800 my-2" />

            <div className="flex justify-between items-center py-2 px-3">
              <span className="text-sm font-semibold text-zinc-500">{t('settings')}</span>
              <RippleButton
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSettings();
                }}
                className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 flex items-center gap-2"
              >
                <Settings size={18} /> Settings
              </RippleButton>
            </div>

            <div className="py-2 px-3">
              <span className="text-sm font-semibold text-zinc-500 block mb-2">Language / ਭਾਸ਼ਾ</span>
              <div className="grid grid-cols-3 gap-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setMobileMenuOpen(false);
                    }}
                    className={`py-1.5 px-2 rounded-lg text-xs font-semibold text-center border transition-all ${
                      language === lang.code
                        ? 'border-farm-green bg-farm-green/10 text-farm-green font-bold dark:border-emerald-500 dark:bg-emerald-500/10 dark:text-emerald-400'
                        : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
