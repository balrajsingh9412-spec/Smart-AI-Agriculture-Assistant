import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSettings } from '../context/SettingsContext';
import { useTranslation } from '../context/LanguageContext';
import RippleButton from './RippleButton';
import { X, Key, ShieldCheck } from 'lucide-react';

const SettingsModal = ({ isOpen, onClose }) => {
  const { apiKeyGemini, apiKeyWeather, saveKeys } = useSettings();
  const { t } = useTranslation();
  const [geminiKey, setGeminiKey] = useState(apiKeyGemini);
  const [weatherKey, setWeatherKey] = useState(apiKeyWeather);
  const [showSaved, setShowSaved] = useState(false);

  const handleSave = () => {
    saveKeys(geminiKey, weatherKey);
    setShowSaved(true);
    setTimeout(() => {
      setShowSaved(false);
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal content */}
          <motion.div
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            className="relative w-full max-w-md p-6 rounded-2xl glassmorphism border border-white/20 dark:border-white/10 text-zinc-800 dark:text-zinc-100 shadow-2xl z-10"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Key className="text-farm-green" /> {t('settings')}
              </h3>
              <button 
                onClick={onClose} 
                className="p-1 rounded-full hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1">
                  {t('geminiKey')}
                </label>
                <input
                  type="password"
                  value={geminiKey}
                  onChange={(e) => setGeminiKey(e.target.value)}
                  placeholder="Gemini API Key"
                  className="w-full px-3 py-2 border rounded-lg bg-white/40 dark:bg-zinc-950/40 border-zinc-300 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-farm-green transition-all text-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">
                  {t('weatherKey')}
                </label>
                <input
                  type="password"
                  value={weatherKey}
                  onChange={(e) => setWeatherKey(e.target.value)}
                  placeholder="OpenWeather API Key"
                  className="w-full px-3 py-2 border rounded-lg bg-white/40 dark:bg-zinc-950/40 border-zinc-300 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-farm-green transition-all text-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 leading-relaxed">
                * Keys are saved locally on your browser. If not provided, the app runs in **Demo Mode** using built-in farming databases.
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <RippleButton
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-700 font-semibold"
              >
                {t('close')}
              </RippleButton>
              <RippleButton
                onClick={handleSave}
                className="px-4 py-2 rounded-lg bg-farm-green text-white hover:bg-farm-dark font-semibold btn-glow"
              >
                {t('save')}
              </RippleButton>
            </div>

            <AnimatePresence>
              {showSaved && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute bottom-4 left-4 right-4 bg-emerald-600 text-white p-3 rounded-lg flex items-center justify-center gap-2 font-semibold shadow-lg text-sm"
                >
                  <ShieldCheck size={18} />
                  {t('keysSaved')}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SettingsModal;
