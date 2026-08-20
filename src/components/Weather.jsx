import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSettings } from '../context/SettingsContext';
import { useTranslation } from '../context/LanguageContext';
import { Search, Thermometer, Droplets, Wind, CloudRain, Sun, Cloud, AlertCircle, RefreshCw } from 'lucide-react';
import RippleButton from './RippleButton';

const Weather = () => {
  const { apiKeyWeather } = useSettings();
  const { t, language } = useTranslation();
  const [city, setCity] = useState('Ludhiana');
  const [searchVal, setSearchVal] = useState('Ludhiana');
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isDemo, setIsDemo] = useState(false);

  const fetchWeather = async (targetCity) => {
    setLoading(true);
    setError('');
    setIsDemo(false);

    if (!apiKeyWeather) {
      // Mock Weather Generator based on City name hash
      setTimeout(() => {
        const hash = targetCity.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        const temp = 25 + (hash % 15); // 25C to 40C
        const humidity = 50 + (hash % 30); // 50% to 80%
        const wind = 5 + (hash % 15); // 5 to 20 km/h
        const rainProb = hash % 100; // 0% to 99%
        
        setWeatherData({
          name: targetCity.charAt(0).toUpperCase() + targetCity.slice(1),
          temp: temp.toFixed(1),
          humidity,
          windSpeed: wind.toFixed(1),
          rainProb,
          condition: rainProb > 60 ? 'Rainy' : rainProb > 30 ? 'Cloudy' : 'Sunny'
        });

        const forecast = Array.from({ length: 5 }).map((_, idx) => {
          const date = new Date();
          date.setDate(date.getDate() + idx + 1);
          const fTemp = temp - idx + (hash % 4) - 2;
          const fRain = (rainProb + (idx * 7)) % 100;
          return {
            date: date.toLocaleDateString(language === 'pb' ? 'pa-IN' : language === 'hi' ? 'hi-IN' : 'en-US', { weekday: 'short' }),
            temp: fTemp.toFixed(1),
            rainProb: fRain,
            condition: fRain > 60 ? 'Rainy' : fRain > 30 ? 'Cloudy' : 'Sunny'
          };
        });

        setForecastData(forecast);
        setIsDemo(true);
        setLoading(false);
      }, 1000);
      return;
    }

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${targetCity}&units=metric&appid=${apiKeyWeather}`
      );
      if (!response.ok) {
        throw new Error('City not found. Please try again.');
      }
      const data = await response.json();

      const forecastResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${targetCity}&units=metric&appid=${apiKeyWeather}`
      );
      const forecastDataRaw = await forecastResponse.json();

      // Parse 5-day forecast (getting one forecast per day, e.g., at 12:00)
      const dailyForecasts = forecastDataRaw.list
        .filter((item) => item.dt_txt.includes('12:00:00'))
        .slice(0, 5)
        .map((item) => {
          const date = new Date(item.dt * 1000);
          return {
            date: date.toLocaleDateString(language === 'pb' ? 'pa-IN' : language === 'hi' ? 'hi-IN' : 'en-US', { weekday: 'short' }),
            temp: item.main.temp.toFixed(1),
            rainProb: Math.round(item.pop * 100),
            condition: item.weather[0].main.includes('Rain') ? 'Rainy' : item.weather[0].main.includes('Cloud') ? 'Cloudy' : 'Sunny'
          };
        });

      setWeatherData({
        name: data.name,
        temp: data.main.temp.toFixed(1),
        humidity: data.main.humidity,
        windSpeed: (data.wind.speed * 3.6).toFixed(1), // Convert m/s to km/h
        rainProb: data.clouds ? data.clouds.all : 0, // Fallback rain probability based on clouds
        condition: data.weather[0].main.includes('Rain') ? 'Rainy' : data.weather[0].main.includes('Cloud') ? 'Cloudy' : 'Sunny'
      });

      setForecastData(dailyForecasts);
    } catch (err) {
      setError(err.message || 'Error fetching weather data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(city);
  }, [city, apiKeyWeather, language]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      setCity(searchVal);
    }
  };

  const getWeatherIcon = (condition, size = 48) => {
    switch (condition) {
      case 'Rainy':
        return <CloudRain size={size} className="text-blue-400 dark:text-blue-300 animate-bounce" />;
      case 'Cloudy':
        return <Cloud size={size} className="text-zinc-400 dark:text-zinc-300 animate-pulse" />;
      default:
        return <Sun size={size} className="text-amber-500 dark:text-amber-400 animate-spin-slow" />;
    }
  };

  return (
    <section id="weather" className="py-24 bg-gradient-to-b from-farm-dark to-farm-green/20 dark:from-zinc-950 dark:to-zinc-900/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white"
          >
            {t('weatherTitle')}
          </motion.h2>
          <div className="w-16 h-1 bg-farm-green mx-auto mt-4 rounded-full" />
        </div>

        {/* Search & Mode Info */}
        <div className="max-w-md mx-auto mb-10">
          <form onSubmit={handleSearchSubmit} className="flex gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                placeholder={t('searchCity')}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-950/40 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-farm-green focus:border-transparent transition-all text-zinc-900 dark:text-white shadow-sm"
              />
              <Search className="absolute left-3 top-3.5 text-zinc-400" size={18} />
            </div>
            <RippleButton
              type="submit"
              className="px-6 py-3 rounded-xl bg-farm-green hover:bg-emerald-600 text-white font-semibold transition-all shadow-md shadow-emerald-700/25 flex items-center justify-center gap-2"
            >
              {loading ? <RefreshCw className="animate-spin" size={18} /> : t('navWeather').split(' ')[0]}
            </RippleButton>
          </form>

          {isDemo && (
            <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-amber-600 dark:text-amber-400 font-semibold bg-amber-500/10 border border-amber-500/20 py-1.5 px-3 rounded-lg backdrop-blur-sm">
              <AlertCircle size={14} />
              <span>{t('usingDemo')}</span>
            </div>
          )}
        </div>

        {/* Weather Display */}
        {loading ? (
          <div className="flex flex-col items-center justify-center h-64">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="w-12 h-12 border-4 border-farm-green border-t-transparent rounded-full mb-4"
            />
            <p className="text-zinc-500 dark:text-zinc-400 font-semibold animate-pulse">Loading weather reports...</p>
          </div>
        ) : error ? (
          <div className="max-w-md mx-auto p-6 rounded-2xl bg-red-500/10 border border-red-500/20 text-center text-red-600 dark:text-red-400 font-semibold flex flex-col items-center gap-3">
            <AlertCircle size={32} />
            <p>{error}</p>
          </div>
        ) : weatherData ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Current Weather Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1 glassmorphism p-6 sm:p-8 rounded-3xl border border-white/20 dark:border-white/10 shadow-2xl flex flex-col justify-between"
            >
              <div>
                <span className="text-zinc-500 dark:text-zinc-400 text-sm font-semibold uppercase tracking-wider">Current Conditions</span>
                <h3 className="text-3xl font-bold text-zinc-900 dark:text-white mt-1">{weatherData.name}</h3>
                <div className="flex items-center gap-4 mt-6">
                  {getWeatherIcon(weatherData.condition, 64)}
                  <div>
                    <span className="text-5xl sm:text-6xl font-black text-zinc-900 dark:text-white leading-none">
                      {weatherData.temp}°C
                    </span>
                    <span className="block text-zinc-500 dark:text-zinc-400 font-semibold mt-1.5">{weatherData.condition}</span>
                  </div>
                </div>
              </div>

              {/* Quick Metrics */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-zinc-200/50 dark:border-zinc-800/50">
                <div className="text-center">
                  <div className="flex justify-center text-farm-green dark:text-emerald-400 mb-1">
                    <Droplets size={20} />
                  </div>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400 font-semibold block">{t('humidity')}</span>
                  <span className="text-sm font-bold text-zinc-800 dark:text-zinc-100">{weatherData.humidity}%</span>
                </div>
                
                <div className="text-center">
                  <div className="flex justify-center text-farm-green dark:text-emerald-400 mb-1">
                    <Wind size={20} className="animate-pulse" />
                  </div>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400 font-semibold block">{t('windSpeed')}</span>
                  <span className="text-sm font-bold text-zinc-800 dark:text-zinc-100">{weatherData.windSpeed} km/h</span>
                </div>

                <div className="text-center">
                  <div className="flex justify-center text-farm-green dark:text-emerald-400 mb-1">
                    <CloudRain size={20} />
                  </div>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400 font-semibold block">Rain Prob.</span>
                  <span className="text-sm font-bold text-zinc-800 dark:text-zinc-100">{weatherData.rainProb}%</span>
                </div>
              </div>
            </motion.div>

            {/* 5-Day Forecast Grid */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 glassmorphism p-6 sm:p-8 rounded-3xl border border-white/20 dark:border-white/10 shadow-2xl flex flex-col justify-between"
            >
              <div>
                <h4 className="text-xl font-extrabold text-zinc-900 dark:text-white mb-6 flex items-center gap-2">
                  <RefreshCw size={18} className="text-farm-green animate-spin-slow" /> {t('forecast5day')}
                </h4>
                
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                  {forecastData.map((day, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1, duration: 0.4 }}
                      className="bg-white/40 dark:bg-zinc-950/30 border border-zinc-200/50 dark:border-zinc-800/50 rounded-2xl p-4 text-center flex flex-col items-center justify-between hover:border-farm-green/50 dark:hover:border-emerald-500/50 hover:scale-102 transition-all duration-300 shadow-sm"
                    >
                      <span className="text-xs text-zinc-500 dark:text-zinc-400 font-bold uppercase">{day.date}</span>
                      <div className="my-4">
                        {getWeatherIcon(day.condition, 32)}
                      </div>
                      <span className="text-lg font-extrabold text-zinc-800 dark:text-white">{day.temp}°C</span>
                      <div className="mt-2 text-[10px] font-semibold text-zinc-500 dark:text-zinc-400 flex items-center gap-0.5">
                        <CloudRain size={10} /> {day.rainProb}%
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {!apiKeyWeather && (
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-6 pt-4 border-t border-zinc-200/50 dark:border-zinc-800/50 italic text-center">
                  {t('enterApiKey')}
                </p>
              )}
            </motion.div>
          </div>
        ) : null}
      </div>
    </section>
  );
};

export default Weather;

