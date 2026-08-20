import React, { createContext, useContext, useState, useEffect } from 'react';

const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {
  const [apiKeyGemini, setApiKeyGemini] = useState(() => {
    return localStorage.getItem('agri_gemini_key') || '';
  });
  
  const [apiKeyWeather, setApiKeyWeather] = useState(() => {
    return localStorage.getItem('agri_weather_key') || '';
  });

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('agri_dark_mode') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('agri_gemini_key', apiKeyGemini);
  }, [apiKeyGemini]);

  useEffect(() => {
    localStorage.setItem('agri_weather_key', apiKeyWeather);
  }, [apiKeyWeather]);

  useEffect(() => {
    localStorage.setItem('agri_dark_mode', darkMode);
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const saveKeys = (geminiKey, weatherKey) => {
    setApiKeyGemini(geminiKey);
    setApiKeyWeather(weatherKey);
  };

  return (
    <SettingsContext.Provider value={{
      apiKeyGemini,
      apiKeyWeather,
      darkMode,
      setDarkMode,
      saveKeys
    }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};
