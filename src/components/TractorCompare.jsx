import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '../context/LanguageContext';
import RippleButton from './RippleButton';
import { Tractor, ArrowRight, Check, RotateCcw, AlertCircle } from 'lucide-react';

const TractorCompare = () => {
  const { t } = useTranslation();

  // Tractor database
  const tractors = [
    {
      id: 'swaraj',
      name: 'Swaraj 744 FE',
      price: '₹6.90 - 7.40 Lakh*',
      hp: 48,
      fuel: '3.5 - 4.5 L/hr (Highly Efficient)',
      features: ['Multi-Speed Reverse PTO', 'Direction Control Valve', 'Power Steering Option', 'Dual Clutch'],
      usage: 'Cultivation, Sowing, Threshing, Rotavator operations',
      image: 'https://assets.khetigaadi.com/tr:h-350,w-500/new-tractor/Swaraj-744-FE1733121438_bsG5OjFMTE.png', // exact Swaraj 744 FE photo
      color: 'border-blue-500'
    },
    {
      id: 'johndeere',
      name: 'John Deere 5050 D',
      price: '₹7.90 - 8.70 Lakh*',
      hp: 50,
      fuel: '4.0 - 5.0 L/hr (Balanced)',
      features: ['Collarshift Gearbox', 'Oil Immersed Disc Brakes', 'High Lifting Capacity (1600 kg)', 'Turbocharged Engine'],
      usage: 'Heavy duty plowing, puddling, haulage, loaders',
      image: 'https://assets.khetigaadi.com/tr:h-350,w-500/new-tractor/John-Deere-5050D1735727699_DFfWWxgRs.png', // exact John Deere 5050 D photo
      color: 'border-green-600'
    },
    {
      id: 'newholland',
      name: 'New Holland 3630 TX Plus',
      price: '₹7.40 - 8.10 Lakh*',
      hp: 50,
      fuel: '4.2 - 5.2 L/hr (Optimized Power)',
      features: ['Double Clutch with Independent PTO', 'Sensomatic24 Hydraulics', 'Real OIB (Oil Immersed Brakes)', 'ROPS Canopy Option'],
      usage: 'Harvesting, heavy rotavator, straw baler, deep plowing',
      image: 'https://assets.khetigaadi.com/tr:h-350,w-500/new-tractor/New-Holland-3630-TX-Plus-Special-Edition1735625552_9oXsrwW72F.png', // exact New Holland 3630 TX Plus Special Edition photo
      color: 'border-sky-500'
    },
    {
      id: 'massey',
      name: 'Massey Ferguson 241 DI',
      price: '₹6.60 - 7.10 Lakh*',
      hp: 42,
      fuel: '2.8 - 3.8 L/hr (Industry Leading)',
      features: ['Simpson Engine technology', 'Maxx Draft Control Hydraulics', 'Dual Diaphragm Clutch', 'High Backup Torque'],
      usage: 'General farming, seed sowing, land levelling, dry haulage',
      image: 'https://assets.khetigaadi.com/tr:h-350,w-500/new-tractor/Massey-Ferguson-241-DI1734588170_f4zKd9Rf-.png', // exact Massey Ferguson 241 DI photo
      color: 'border-red-600'
    }
  ];

  const fallbackImage = 'https://images.unsplash.com/photo-1592919505780-303950717480?auto=format&fit=crop&q=80&w=400';

  const [selectedIds, setSelectedIds] = useState([]);
  const [loadedImages, setLoadedImages] = useState({});
  const [failedImages, setFailedImages] = useState({});

  const handleToggleSelect = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((item) => item !== id));
    } else {
      if (selectedIds.length < 2) {
        setSelectedIds([...selectedIds, id]);
      } else {
        // Swap first item out to allow selecting another
        setSelectedIds([selectedIds[1], id]);
      }
    }
  };

  const handleClear = () => {
    setSelectedIds([]);
  };

  return (
    <section id="tractors" className="py-24 bg-gradient-to-b from-farm-green/20 to-farm-dark dark:from-zinc-900/60 dark:to-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white"
          >
            {t('tractorTitle')}
          </motion.h2>
          <p className="text-zinc-500 dark:text-zinc-400 mt-3 font-semibold">
            {t('tractorSubtitle')}
          </p>
          <div className="w-16 h-1 bg-farm-green mx-auto mt-4 rounded-full" />
        </div>

        {/* Tractor Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {tractors.map((tItem, index) => {
            const isSelected = selectedIds.includes(tItem.id);
            // Alternate slide direction
            const initialX = index % 2 === 0 ? -50 : 50;

            return (
              <motion.div
                key={tItem.id}
                initial={{ opacity: 0, x: initialX }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`group glassmorphism rounded-3xl border-2 overflow-hidden shadow-lg transition-all duration-300 flex flex-col justify-between hover:scale-102 ${
                  isSelected ? 'border-emerald-500 shadow-emerald-500/20' : 'border-zinc-200/50 dark:border-zinc-800/30'
                }`}
              >
                <div>
                  <div className="relative h-44 overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                    <img 
                      src={failedImages[tItem.id] ? fallbackImage : tItem.image} 
                      alt={tItem.name} 
                      onLoad={() => setLoadedImages(prev => ({ ...prev, [tItem.id]: true }))}
                      onError={() => setFailedImages(prev => ({ ...prev, [tItem.id]: true }))}
                      className={`w-full h-full object-cover filter saturate-75 contrast-125 transition-all duration-700 ease-out group-hover:scale-110 ${
                        loadedImages[tItem.id] ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                      }`}
                    />
                    
                    {!loadedImages[tItem.id] && !failedImages[tItem.id] && (
                      <div className="absolute inset-0 bg-zinc-200 dark:bg-zinc-800 animate-pulse flex items-center justify-center">
                        <Tractor className="text-zinc-400 dark:text-zinc-650 animate-bounce" size={28} />
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
                    <div className="absolute top-3 left-3 bg-zinc-900/80 text-white text-xs px-2.5 py-1 rounded-full font-extrabold backdrop-blur-sm border border-white/10 z-10">
                      {tItem.hp} HP
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">{tItem.name}</h3>
                    <div className="text-emerald-600 dark:text-emerald-400 font-extrabold text-lg mb-4">{tItem.price}</div>
                    
                    <div className="space-y-2 text-xs font-semibold text-zinc-600 dark:text-zinc-400">
                      <div className="flex justify-between border-b border-zinc-200/50 dark:border-zinc-800/50 pb-1.5">
                        <span>Fuel Eff.</span>
                        <span className="text-zinc-900 dark:text-zinc-200 font-extrabold text-right">{tItem.fuel.split(' ')[0]} L/hr</span>
                      </div>
                      <div className="flex justify-between pb-1.5">
                        <span>Best For:</span>
                        <span className="text-zinc-900 dark:text-zinc-200 font-extrabold text-right max-w-[150px] truncate">{tItem.usage.split(',')[0]}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <RippleButton
                    onClick={() => handleToggleSelect(tItem.id)}
                    className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all ${
                      isSelected
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                        : 'bg-white/40 dark:bg-zinc-800/40 border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check size={14} /> Selected
                      </>
                    ) : (
                      t('compareBtn').split(' ')[0]
                    )}
                  </RippleButton>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Side-by-Side Comparison Container */}
        <AnimatePresence>
          {selectedIds.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              className="glassmorphism p-6 sm:p-8 rounded-3xl border border-white/20 dark:border-white/10 shadow-2xl mt-12"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                    <Tractor className="text-farm-green animate-bounce" /> Comparison Dashboard
                  </h3>
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1">
                    {selectedIds.length === 1 
                      ? 'Select another tractor above to see comparison'
                      : 'Comparing selected tractor details side-by-side'}
                  </p>
                </div>
                <RippleButton
                  onClick={handleClear}
                  className="px-4 py-2 rounded-xl bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-700 font-bold text-xs flex items-center gap-1.5"
                >
                  <RotateCcw size={14} /> {t('clearCompare')}
                </RippleButton>
              </div>

              {selectedIds.length === 1 ? (
                <div className="py-10 text-center text-zinc-400 dark:text-zinc-500 font-semibold flex flex-col items-center gap-2">
                  <AlertCircle size={32} className="text-amber-500 animate-pulse" />
                  <span>Please select a second tractor from the grid to enable comparisons.</span>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-4 border-t border-zinc-200/50 dark:border-zinc-800/50">
                  
                  {/* Category labels (hidden on mobile, shown on md up) */}
                  <div className="hidden md:flex flex-col justify-around text-zinc-500 dark:text-zinc-400 text-sm font-bold pr-4 space-y-6">
                    <div className="h-10 flex items-center border-b border-zinc-200/50 dark:border-zinc-800/50 pb-2">Model</div>
                    <div className="h-12 flex items-center border-b border-zinc-200/50 dark:border-zinc-800/50 pb-2">{t('hp')}</div>
                    <div className="h-12 flex items-center border-b border-zinc-200/50 dark:border-zinc-800/50 pb-2">{t('price')}</div>
                    <div className="h-12 flex items-center border-b border-zinc-200/50 dark:border-zinc-800/50 pb-2">{t('fuel')}</div>
                    <div className="h-28 flex items-start border-b border-zinc-200/50 dark:border-zinc-800/50 pb-2">{t('features')}</div>
                    <div className="h-16 flex items-start">{t('usage')}</div>
                  </div>

                  {/* Tractor 1 & 2 info columns */}
                  {selectedIds.map((id) => {
                    const tracObj = tractors.find((tr) => tr.id === id);
                    return (
                      <div key={id} className="space-y-6 text-sm">
                        
                        {/* Model */}
                        <div className="border-b border-zinc-200/50 dark:border-zinc-800/50 pb-2">
                          <span className="text-[10px] font-bold text-zinc-400 uppercase md:hidden block">Model</span>
                          <span className="text-base sm:text-lg font-extrabold text-zinc-900 dark:text-white">{tracObj.name}</span>
                        </div>

                        {/* HP */}
                        <div className="border-b border-zinc-200/50 dark:border-zinc-800/50 pb-2 h-12 flex flex-col justify-center">
                          <span className="text-[10px] font-bold text-zinc-400 uppercase md:hidden block">{t('hp')}</span>
                          <span className="text-zinc-850 dark:text-zinc-200 font-extrabold">{tracObj.hp} HP</span>
                        </div>

                        {/* Price */}
                        <div className="border-b border-zinc-200/50 dark:border-zinc-800/50 pb-2 h-12 flex flex-col justify-center">
                          <span className="text-[10px] font-bold text-zinc-400 uppercase md:hidden block">{t('price')}</span>
                          <span className="text-emerald-600 dark:text-emerald-400 font-black">{tracObj.price}</span>
                        </div>

                        {/* Fuel */}
                        <div className="border-b border-zinc-200/50 dark:border-zinc-800/50 pb-2 h-12 flex flex-col justify-center">
                          <span className="text-[10px] font-bold text-zinc-400 uppercase md:hidden block">{t('fuel')}</span>
                          <span className="text-zinc-850 dark:text-zinc-200 font-bold">{tracObj.fuel}</span>
                        </div>

                        {/* Features */}
                        <div className="border-b border-zinc-200/50 dark:border-zinc-800/50 pb-2 md:h-28 flex flex-col justify-start">
                          <span className="text-[10px] font-bold text-zinc-400 uppercase md:hidden block">{t('features')}</span>
                          <ul className="list-disc pl-4 text-xs font-semibold text-zinc-600 dark:text-zinc-400 space-y-1 mt-1">
                            {tracObj.features.slice(0, 3).map((feat, fIdx) => (
                              <li key={fIdx} className="truncate">{feat}</li>
                            ))}
                          </ul>
                        </div>

                        {/* Usage */}
                        <div className="md:h-16 flex flex-col justify-start">
                          <span className="text-[10px] font-bold text-zinc-400 uppercase md:hidden block">{t('usage')}</span>
                          <p className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">{tracObj.usage}</p>
                        </div>

                      </div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default TractorCompare;
