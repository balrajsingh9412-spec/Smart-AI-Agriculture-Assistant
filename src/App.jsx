import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Analytics } from '@vercel/analytics/react';

// Context Providers
import { LanguageProvider } from './context/LanguageContext';
import { SettingsProvider } from './context/SettingsContext';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Weather from './components/Weather';
import CropSuggest from './components/CropSuggest';
import Fertilizer from './components/Fertilizer';
import TractorCompare from './components/TractorCompare';
import ChatBot from './components/ChatBot';
import SettingsModal from './components/SettingsModal';
import BackgroundParticles from './components/BackgroundParticles';
import Footer from './components/Footer';

const AppContent = () => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
      offset: 50
    });
  }, []);

  return (
    <div className="relative min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 transition-colors duration-300 overflow-x-hidden">
      {/* Background drifting particles */}
      <BackgroundParticles />

      {/* Navigation bar */}
      <Navbar onOpenSettings={() => setIsSettingsOpen(true)} />

      {/* Main page layout */}
      <main>
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Weather Reports Section */}
        <Weather />

        {/* 3. AI Crop Suggestions Section */}
        <CropSuggest />

        {/* 4. Fertilizer Guidance Section */}
        <Fertilizer />

        {/* 5. Tractor Comparison Section */}
        <TractorCompare />
      </main>

      {/* 6. Floating AI Chatbot */}
      <ChatBot />

      {/* Settings Modal (API Configuration) */}
      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
      />

      {/* 7. Footer */}
      <Footer />
    </div>
  );
};

const App = () => {
  return (
    <SettingsProvider>
      <LanguageProvider>
        <AppContent />
        <Analytics />
      </LanguageProvider>
    </SettingsProvider>
  );
};

export default App;
