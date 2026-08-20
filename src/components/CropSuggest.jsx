import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSettings } from '../context/SettingsContext';
import { useTranslation } from '../context/LanguageContext';
import RippleButton from './RippleButton';
import { Sprout, Thermometer, Droplets, Sun, Calendar, Info, RefreshCw, AlertTriangle } from 'lucide-react';

const CropSuggest = () => {
  const { apiKeyGemini } = useSettings();
  const { t } = useTranslation();

  // Form states
  const [soil, setSoil] = useState('Alluvial');
  const [season, setSeason] = useState('Kharif');
  const [temp, setTemp] = useState('Medium');
  const [water, setWater] = useState('Medium');
  
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState(null);
  const [error, setError] = useState('');
  const [isDemo, setIsDemo] = useState(false);

  const getMockSuggestions = (soilType, seasonType, tempLevel, waterLevel) => {
    // Return a rich, detailed mock crop recommendation
    const key = `${soilType}-${seasonType}`;
    
    const db = {
      'Alluvial-Kharif': [
        {
          name: 'Rice (Paddy)',
          description: 'A major staple crop that thrives in waterlogged alluvial clay loam soils.',
          sowing: 'June - July',
          harvest: 'November - December',
          npk: '120:60:40 kg/ha',
          yield: '4.5 - 6.0 tons/ha'
        },
        {
          name: 'Maize (Corn)',
          description: 'High-yielding crop suitable for well-drained loamy soils.',
          sowing: 'June - July',
          harvest: 'September - October',
          npk: '100:50:40 kg/ha',
          yield: '3.5 - 5.0 tons/ha'
        },
        {
          name: 'Cotton',
          description: 'Cash crop requiring moderate rainfall and sunny conditions during maturity.',
          sowing: 'May - June',
          harvest: 'October - November',
          npk: '80:40:40 kg/ha',
          yield: '2.0 - 3.0 tons/ha'
        }
      ],
      'Alluvial-Rabi': [
        {
          name: 'Wheat',
          description: 'The primary winter crop in India, requiring cool weather and clay-loam soils.',
          sowing: 'November - December',
          harvest: 'March - April',
          npk: '120:60:40 kg/ha',
          yield: '4.0 - 5.5 tons/ha'
        },
        {
          name: 'Mustard',
          description: 'Oilseed crop that thrives in cool, dry conditions with low moisture requirements.',
          sowing: 'October - November',
          harvest: 'February - March',
          npk: '80:40:40 kg/ha',
          yield: '1.5 - 2.2 tons/ha'
        },
        {
          name: 'Chickpeas (Bengal Gram)',
          description: 'Legume crop that enriches soil nitrogen and requires minimal watering.',
          sowing: 'October - November',
          harvest: 'February - March',
          npk: '20:60:20 kg/ha',
          yield: '1.2 - 1.8 tons/ha'
        }
      ],
      'Black Soil-Kharif': [
        {
          name: 'Cotton',
          description: 'Excellent moisture retention of black soil makes it ideal for cotton cultivation.',
          sowing: 'June - July',
          harvest: 'November - December',
          npk: '80:40:40 kg/ha',
          yield: '2.5 - 3.5 tons/ha'
        },
        {
          name: 'Soybean',
          description: 'Short-duration oilseed crop with high protein content.',
          sowing: 'June - July',
          harvest: 'September - October',
          npk: '30:60:40 kg/ha',
          yield: '1.8 - 2.5 tons/ha'
        }
      ],
      'Sandy-Zaid': [
        {
          name: 'Watermelon',
          description: 'Summer crop with high water content, thrives in sandy soils under hot sun.',
          sowing: 'February - March',
          harvest: 'May - June',
          npk: '60:40:40 kg/ha',
          yield: '20 - 30 tons/ha'
        },
        {
          name: 'Cucumber',
          description: 'Quick-growing vegetable crop that loves heat and sandy, well-aerated soil.',
          sowing: 'February - March',
          harvest: 'April - May',
          npk: '50:50:50 kg/ha',
          yield: '8 - 12 tons/ha'
        }
      ]
    };

    // Fallback if combination doesn't exist
    return db[key] || [
      {
        name: 'Millet (Bajra)',
        description: 'Hardy crop that grows well under low water, sandy soils, and high temperatures.',
        sowing: 'June - July',
        harvest: 'September - October',
        npk: '40:20:20 kg/ha',
        yield: '1.0 - 1.5 tons/ha'
      },
      {
        name: 'Groundnut',
        description: 'Enriches soil and thrives in sandy loam soils under moderate moisture.',
        sowing: 'June - July',
        harvest: 'October - November',
        npk: '20:50:50 kg/ha',
        yield: '1.5 - 2.0 tons/ha'
      }
    ];
  };

  const handleSuggest = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setIsDemo(false);

    if (!apiKeyGemini) {
      setTimeout(() => {
        const mockResult = getMockSuggestions(soil, season, temp, water);
        setSuggestions(mockResult);
        setIsDemo(true);
        setLoading(false);
      }, 1500);
      return;
    }

    try {
      const prompt = `You are an agronomy AI expert. Suggest 3 best crops to grow in India with these parameters:
- Soil Type: ${soil}
- Season: ${season}
- Temperature Level: ${temp}
- Water Availability: ${water}

Format the response strictly as a JSON array of objects (no markdown, no wrap blocks) with keys:
"name" (crop name)
"description" (1-2 sentences about why it fits)
"sowing" (sowing month range)
"harvest" (harvesting month range)
"npk" (recommended Nitrogen-Phosphorus-Potassium ratio like N:P:K kg/ha)
"yield" (expected average yield per hectare)

Example response:
[
  {
    "name": "Wheat",
    "description": "Thrives in loamy clay soil during winter.",
    "sowing": "Oct-Nov",
    "harvest": "Mar-Apr",
    "npk": "120:60:40 kg/ha",
    "yield": "4.5 tons/ha"
  }
]`;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKeyGemini}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [{ text: prompt }],
              },
            ],
          }),
        }
      );

      if (!response.ok) {
        throw new Error('API request failed. Falling back to Demo Mode.');
      }

      const data = await response.json();
      const rawText = data.candidates[0].content.parts[0].text;
      
      // Clean possible markdown JSON headers
      const cleanJson = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsedData = JSON.parse(cleanJson);
      
      if (Array.isArray(parsedData)) {
        setSuggestions(parsedData);
      } else {
        throw new Error('Invalid formatting from AI.');
      }
    } catch (err) {
      console.warn('Gemini error:', err);
      // Fallback
      const mockResult = getMockSuggestions(soil, season, temp, water);
      setSuggestions(mockResult);
      setIsDemo(true);
      setError('Gemini AI could not complete request. Showing offline recommendations.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="crops" className="py-24 bg-white dark:bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white"
          >
            {t('cropTitle')}
          </motion.h2>
          <p className="text-zinc-500 dark:text-zinc-400 mt-3 font-semibold">
            {t('cropSubtitle')}
          </p>
          <div className="w-16 h-1 bg-farm-green mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          {/* Inputs Panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 p-6 sm:p-8 rounded-3xl glassmorphism border border-zinc-200 dark:border-zinc-800 shadow-2xl"
          >
            <form onSubmit={handleSuggest} className="space-y-6">
              
              {/* Soil Type */}
              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2 flex items-center gap-1.5">
                  <Sprout size={16} className="text-farm-green" /> {t('soilType')}
                </label>
                <select
                  value={soil}
                  onChange={(e) => setSoil(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/40 text-zinc-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-farm-green transition-all"
                >
                  <option value="Alluvial">{t('soilAlluvial')}</option>
                  <option value="Clayey">{t('soilClay')}</option>
                  <option value="Sandy">{t('soilSandy')}</option>
                  <option value="Black Soil">{t('soilBlack')}</option>
                  <option value="Red Soil">{t('soilRed')}</option>
                </select>
              </div>

              {/* Season */}
              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2 flex items-center gap-1.5">
                  <Calendar size={16} className="text-farm-green" /> {t('season')}
                </label>
                <select
                  value={season}
                  onChange={(e) => setSeason(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/40 text-zinc-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-farm-green transition-all"
                >
                  <option value="Kharif">{t('seasonKharif')}</option>
                  <option value="Rabi">{t('seasonRabi')}</option>
                  <option value="Zaid">{t('seasonZaid')}</option>
                </select>
              </div>

              {/* Temperature */}
              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2 flex items-center gap-1.5">
                  <Thermometer size={16} className="text-farm-green" /> {t('temp')}
                </label>
                <select
                  value={temp}
                  onChange={(e) => setTemp(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/40 text-zinc-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-farm-green transition-all"
                >
                  <option value="High">High (&gt; 30°C)</option>
                  <option value="Medium">Medium (20°C - 30°C)</option>
                  <option value="Low">Low (&lt; 20°C)</option>
                </select>
              </div>

              {/* Water Availability */}
              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2 flex items-center gap-1.5">
                  <Droplets size={16} className="text-farm-green" /> {t('waterAvail')}
                </label>
                <select
                  value={water}
                  onChange={(e) => setWater(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/40 text-zinc-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-farm-green transition-all"
                >
                  <option value="High">{t('waterHigh')}</option>
                  <option value="Medium">{t('waterMedium')}</option>
                  <option value="Low">{t('waterLow')}</option>
                </select>
              </div>

              <RippleButton
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-farm-green hover:bg-emerald-600 text-white font-bold transition-all shadow-lg shadow-emerald-700/25 flex items-center justify-center gap-2 btn-glow"
              >
                {loading ? <RefreshCw className="animate-spin" size={18} /> : t('suggestBtn')}
              </RippleButton>
            </form>
          </motion.div>

          {/* Output Suggestions */}
          <div className="lg:col-span-3 flex flex-col justify-start h-full">
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center justify-center min-h-[350px] border border-zinc-200/50 dark:border-zinc-800/50 rounded-3xl bg-zinc-50/50 dark:bg-zinc-950/20 backdrop-blur-md p-6"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                    className="text-farm-green mb-4"
                  >
                    <Sprout size={48} className="animate-pulse" />
                  </motion.div>
                  <p className="text-zinc-600 dark:text-zinc-300 font-bold text-lg animate-pulse">
                    {t('generating')}
                  </p>
                </motion.div>
              ) : suggestions ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                      <Sprout className="text-farm-green" /> {t('suggestionsResult')}
                    </h3>
                    {isDemo && (
                      <span className="text-xs bg-amber-500/15 text-amber-600 border border-amber-500/20 px-2 py-1 rounded font-bold">
                        Demo Mode
                      </span>
                    )}
                  </div>

                  {error && (
                    <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-400 rounded-xl text-xs font-semibold flex items-center gap-1.5">
                      <AlertTriangle size={14} />
                      <span>{error}</span>
                    </div>
                  )}

                  {/* Daily Stagger Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {suggestions.map((crop, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className="glassmorphism p-5 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/30 flex flex-col justify-between hover:border-farm-green/50 dark:hover:border-emerald-500/50 hover:scale-102 transition-all duration-300 shadow-md"
                      >
                        <div>
                          <div className="w-10 h-10 rounded-xl bg-farm-green/10 text-farm-green flex items-center justify-center mb-3">
                            <Sprout size={20} />
                          </div>
                          <h4 className="text-lg font-extrabold text-zinc-900 dark:text-white">
                            {crop.name}
                          </h4>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 leading-relaxed font-semibold">
                            {crop.description}
                          </p>
                        </div>

                        <div className="mt-5 pt-4 border-t border-zinc-200/50 dark:border-zinc-800/50 space-y-2 text-xs">
                          <div className="flex justify-between font-bold">
                            <span className="text-zinc-500">Sowing:</span>
                            <span className="text-zinc-800 dark:text-zinc-300">{crop.sowing}</span>
                          </div>
                          <div className="flex justify-between font-bold">
                            <span className="text-zinc-500">Harvest:</span>
                            <span className="text-zinc-800 dark:text-zinc-300">{crop.harvest}</span>
                          </div>
                          <div className="flex justify-between font-bold">
                            <span className="text-zinc-500">NPK Needs:</span>
                            <span className="text-zinc-800 dark:text-zinc-300">{crop.npk}</span>
                          </div>
                          <div className="flex justify-between font-bold">
                            <span className="text-zinc-500">Est. Yield:</span>
                            <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">{crop.yield}</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  className="flex flex-col items-center justify-center min-h-[350px] border border-dashed border-zinc-300 dark:border-zinc-800 rounded-3xl p-6 text-center"
                >
                  <Info size={40} className="text-zinc-400 dark:text-zinc-600 mb-3" />
                  <h4 className="text-lg font-bold text-zinc-700 dark:text-zinc-300">
                    No suggestions requested yet
                  </h4>
                  <p className="text-sm text-zinc-500 dark:text-zinc-500 max-w-sm mt-1">
                    Fill in your soil and environmental conditions on the left, then click "Suggest Crops" to get started!
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
};

export default CropSuggest;
