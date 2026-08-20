import React from 'react';
import { useTranslation } from '../context/LanguageContext';
import { Sprout, Phone, Mail, MapPin, ArrowUp } from 'lucide-react';
import RippleButton from './RippleButton';

const Footer = () => {
  const { t } = useTranslation();

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="dark bg-farm-dark text-white border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          
          {/* Logo & About */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-farm-green text-white shadow-md">
                <Sprout size={20} />
              </div>
              <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-emerald-400 to-green-300 bg-clip-text text-transparent text-glow">
                {t('title')}
              </span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed font-semibold">
              Empowering farmers with smart AI solutions, real-time climate telemetry, fertilizer guides, and machinery comparisons.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-emerald-400 tracking-wider uppercase">Navigation</h4>
            <ul className="space-y-2 text-xs font-semibold text-zinc-400">
              <li>
                <a href="#weather" className="hover:text-white transition-colors">{t('navWeather')}</a>
              </li>
              <li>
                <a href="#crops" className="hover:text-white transition-colors">{t('navCrops')}</a>
              </li>
              <li>
                <a href="#fertilizer" className="hover:text-white transition-colors">{t('navFertilizer')}</a>
              </li>
              <li>
                <a href="#tractors" className="hover:text-white transition-colors">{t('navTractors')}</a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-emerald-400 tracking-wider uppercase">Contact Support</h4>
            <ul className="space-y-3 text-xs font-semibold text-zinc-400">
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-farm-green" />
                <span>+91 161 2401960 (PAU Office)</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-farm-green" />
                <span>support@aiagriassistant.org</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={14} className="text-farm-green shrink-0 mt-0.5" />
                <span>Punjab Agricultural University, Ludhiana, Punjab, India</span>
              </li>
            </ul>
          </div>

          {/* Social Links & Back to Top */}
          <div className="space-y-4 flex flex-col justify-between">
            <div>
              <h4 className="text-sm font-bold text-emerald-400 tracking-wider uppercase mb-3">Connect With Us</h4>
              <div className="flex gap-3">
                <RippleButton className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-all flex items-center justify-center">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8H7v3h2v9h3v-9h3l.5-3H12V6.5c0-.83.67-1.5 1.5-1.5h1.5V2h-3C9.7 2 9 4.2 9 6.5V8z"/></svg>
                </RippleButton>
                <RippleButton className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-all flex items-center justify-center">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.2 2.4h3.3L14.3 11l8.5 11.3H16.2L11 15.6l-5.9 6.7H1.8l7.6-8.7L1.2 2.4h6.8l4.7 6.2 5.5-6.2zm-1.2 17.6h1.8L7.1 4.3H5.2L17 20z"/></svg>
                </RippleButton>
                <RippleButton className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-all flex items-center justify-center">
                  <svg className="w-4 h-4" stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </RippleButton>
              </div>
            </div>

            <RippleButton
              onClick={handleScrollTop}
              className="w-fit px-4 py-2 rounded-xl bg-white/5 hover:bg-white/15 text-xs text-zinc-300 hover:text-white transition-all flex items-center gap-1.5 font-bold"
            >
              Back to Top <ArrowUp size={14} />
            </RippleButton>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/5 text-center text-[10px] sm:text-xs text-zinc-500 font-semibold flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {currentYear} {t('title')}. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
