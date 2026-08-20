import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSettings } from '../context/SettingsContext';
import { useTranslation } from '../context/LanguageContext';
import RippleButton from './RippleButton';
import { ShieldAlert, Info, RefreshCw, AlertTriangle, Leaf, Award, Compass, Heart } from 'lucide-react';

const Fertilizer = () => {
  const { apiKeyGemini } = useSettings();
  const { t } = useTranslation();

  // Inputs
  const [crop, setCrop] = useState('');
  const [soilDetails, setSoilDetails] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState(null);
  const [error, setError] = useState('');
  const [isDemo, setIsDemo] = useState(false);

  const getMockRecommendation = (cropName, soilHealth) => {
    const cropLower = cropName.toLowerCase();
    const soilLower = soilHealth.toLowerCase();

    if (cropLower.includes('wheat') || cropLower.includes('ਕਣਕ') || cropLower.includes('गेहूं')) {
      return {
        fertilizerType: 'DAP (Di-Ammonium Phosphate) & Urea',
        dosage: 'DAP: 50 kg/acre, Urea: 90 kg/acre',
        schedule: 'Apply full dose of DAP at sowing. Apply Urea in two equal splits: after 1st irrigation (21-25 days) and 2nd irrigation (40-45 days).',
        applicationMethod: 'Broadcasting (spreading uniformly) in damp soil.',
        organicAlternatives: 'Well-rotted Farmyard Manure (FYM) or Vermicompost (2 tons/acre) applied 3 weeks before sowing.'
      };
    }

    if (cropLower.includes('rice') || cropLower.includes('paddy') || cropLower.includes('ਝੋਨਾ') || cropLower.includes('धान')) {
      return {
        fertilizerType: 'NPK 12-32-16, Urea & Zinc Sulphate',
        dosage: 'NPK: 60 kg/acre, Urea: 75 kg/acre, Zinc Sulphate: 10 kg/acre',
        schedule: 'Apply NPK and Zinc Sulphate at transplanting. Apply Urea in 3 equal splits (at 15, 30, and 45 days after transplanting).',
        applicationMethod: 'Root zone placement at transplanting; broadcasting for top-dressing.',
        organicAlternatives: 'Green manuring with Dhaincha (Sesbania) prior to paddy transplanting; Neem Cake (150 kg/acre).'
      };
    }

    if (cropLower.includes('cotton') || cropLower.includes('ਨਰਮਾ') || cropLower.includes('कपास')) {
      return {
        fertilizerType: 'NPK 15-15-15 & Urea',
        dosage: 'NPK: 80 kg/acre, Urea: 60 kg/acre',
        schedule: 'Apply NPK as basal dose during sowing. Apply Urea in 2 splits: square formation (45 days) and peak flowering (70 days).',
        applicationMethod: 'Band placement near root zones.',
        organicAlternatives: 'Bio-fertilizers like Azotobacter and Phosphatika seed treatment; Compost (3 tons/acre).'
      };
    }

    // Default recommendation if input is generic
    return {
      fertilizerType: 'Balanced NPK (19-19-19) & Urea',
      dosage: 'NPK: 50 kg/acre, Urea: 45 kg/acre',
      schedule: 'Basal application of NPK during sowing. Apply Urea top-dressing at active vegetative growth stage.',
      applicationMethod: 'Broadcasting during evening hours in moist soil.',
      organicAlternatives: 'Composted manure, poultry litter, or vermicompost (1-2 tons/acre) to improve organic matter.'
    };
  };

  const handleRecommend = async (e) => {
    e.preventDefault();
    if (!crop.trim()) return;

    setLoading(true);
    setError('');
    setIsDemo(false);

    if (!apiKeyGemini) {
      setTimeout(() => {
        const mockResult = getMockRecommendation(crop, soilDetails);
        setRecommendation(mockResult);
        setIsDemo(true);
        setLoading(false);
      }, 1500);
      return;
    }

    try {
      const prompt = `You are a crop soil nutrition scientist. Recommend fertilizer guidance for growing "${crop}" in soil conditions: "${soilDetails}".
      
Format the response strictly as a JSON object (no markdown, no wrap blocks) with the following keys:
"fertilizerType" (recommended chemical/NPK fertilizer name)
"dosage" (recommended dosage per acre or hectare)
"schedule" (detailed calendar schedule when to apply)
"applicationMethod" (broadcasting, foliar spray, fertigation etc.)
"organicAlternatives" (organic manures, compost, green manure options)

Ensure the language corresponds nicely to standard agricultural terms.`;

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
        throw new Error('AI API error. Falling back to offline advice.');
      }

      const data = await response.json();
      const rawText = data.candidates[0].content.parts[0].text;
      
      const cleanJson = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsedData = JSON.parse(cleanJson);
      
      if (parsedData.fertilizerType) {
        setRecommendation(parsedData);
      } else {
        throw new Error('Incorrect JSON format.');
      }
    } catch (err) {
      console.warn('Gemini error:', err);
      const mockResult = getMockRecommendation(crop, soilDetails);
      setRecommendation(mockResult);
      setIsDemo(true);
      setError('Could not connect to Gemini AI. Displaying stable local recommendations.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="fertilizer" className="py-24 bg-gradient-to-b from-white to-farm-green/10 dark:from-zinc-950 dark:to-zinc-900/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white"
          >
            {t('fertTitle')}
          </motion.h2>
          <p className="text-zinc-500 dark:text-zinc-400 mt-3 font-semibold">
            {t('fertSubtitle')}
          </p>
          <div className="w-16 h-1 bg-farm-green mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          
          {/* Inputs Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 p-6 sm:p-8 rounded-3xl glassmorphism border border-zinc-200 dark:border-zinc-800 shadow-2xl"
          >
            <form onSubmit={handleRecommend} className="space-y-6">
              
              {/* Crop Name */}
              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">
                  {t('cropName')}
                </label>
                <input
                  type="text"
                  required
                  value={crop}
                  onChange={(e) => setCrop(e.target.value)}
                  placeholder={t('enterCrop')}
                  className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/40 text-zinc-850 dark:text-white focus:outline-none focus:ring-2 focus:ring-farm-green focus:border-transparent transition-all shadow-sm"
                />
              </div>

              {/* Soil Details */}
              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">
                  {t('soilHealth')}
                </label>
                <textarea
                  value={soilDetails}
                  onChange={(e) => setSoilDetails(e.target.value)}
                  placeholder={t('enterSoilHealth')}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/40 text-zinc-855 dark:text-white focus:outline-none focus:ring-2 focus:ring-farm-green focus:border-transparent transition-all shadow-sm resize-none"
                />
              </div>

              <RippleButton
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-farm-green hover:bg-emerald-600 text-white font-bold transition-all shadow-lg shadow-emerald-700/25 flex items-center justify-center gap-2 btn-glow"
              >
                {loading ? <RefreshCw className="animate-spin" size={18} /> : t('recommendFertBtn')}
              </RippleButton>
            </form>
          </motion.div>

          {/* Results Output Section */}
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
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="text-farm-green mb-4"
                  >
                    <Leaf size={48} className="animate-bounce" />
                  </motion.div>
                  <p className="text-zinc-600 dark:text-zinc-300 font-bold text-lg animate-pulse">
                    Analyzing crop nutrients & soil profile...
                  </p>
                </motion.div>
              ) : recommendation ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                      <Award className="text-farm-green" /> {t('fertResult')}
                    </h3>
                    {isDemo && (
                      <span className="text-xs bg-amber-500/15 text-amber-600 border border-amber-500/20 px-2 py-1 rounded font-bold">
                        Demo Mode
                      </span>
                    )}
                  </div>

                  {error && (
                    <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-400 rounded-xl text-xs font-semibold flex items-center gap-1.5 animate-pulse">
                      <AlertTriangle size={14} />
                      <span>{error}</span>
                    </div>
                  )}

                  {/* Glassmorphic Recommendation Report */}
                  <div className="glassmorphism p-6 sm:p-8 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 shadow-xl space-y-6">
                    
                    {/* Fertilizer Type & Dosage */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-white/40 dark:bg-zinc-950/20 p-4 rounded-2xl border border-zinc-200/30 dark:border-zinc-800/30">
                        <span className="text-xs text-zinc-500 font-bold uppercase block mb-1">Recommended Fertilizer</span>
                        <span className="text-lg font-extrabold text-zinc-900 dark:text-white block">{recommendation.fertilizerType}</span>
                      </div>
                      <div className="bg-white/40 dark:bg-zinc-950/20 p-4 rounded-2xl border border-zinc-200/30 dark:border-zinc-800/30">
                        <span className="text-xs text-zinc-500 font-bold uppercase block mb-1">Recommended Dosage</span>
                        <span className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400 block">{recommendation.dosage}</span>
                      </div>
                    </div>

                    {/* Schedule */}
                    <div className="space-y-2">
                      <h4 className="text-sm font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                        <Compass size={16} className="text-farm-green" /> Application Schedule
                      </h4>
                      <p className="text-sm text-zinc-600 dark:text-zinc-350 leading-relaxed font-semibold">
                        {recommendation.schedule}
                      </p>
                    </div>

                    {/* Method */}
                    <div className="space-y-2">
                      <h4 className="text-sm font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                        <ShieldAlert size={16} className="text-farm-green" /> Application Method
                      </h4>
                      <p className="text-sm text-zinc-600 dark:text-zinc-350 leading-relaxed font-semibold">
                        {recommendation.applicationMethod}
                      </p>
                    </div>

                    {/* Organic Alternatives */}
                    <div className="space-y-2 pt-4 border-t border-zinc-200/50 dark:border-zinc-800/50">
                      <h4 className="text-sm font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                        <Heart size={16} className="text-emerald-500 dark:text-emerald-400 animate-pulse" /> Organic & Eco-Friendly Alternatives
                      </h4>
                      <p className="text-sm text-emerald-700 dark:text-emerald-400/90 leading-relaxed font-semibold">
                        {recommendation.organicAlternatives}
                      </p>
                    </div>

                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  className="flex flex-col items-center justify-center min-h-[350px] border border-dashed border-zinc-300 dark:border-zinc-800 rounded-3xl p-6 text-center"
                >
                  <Info size={40} className="text-zinc-400 dark:text-zinc-600 mb-3" />
                  <h4 className="text-lg font-bold text-zinc-700 dark:text-zinc-300">
                    No fertilizer analysis requested yet
                  </h4>
                  <p className="text-sm text-zinc-500 dark:text-zinc-500 max-w-sm mt-1">
                    Enter the crop name and any details you have about the soil health on the left to receive a custom plan.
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

export default Fertilizer;
