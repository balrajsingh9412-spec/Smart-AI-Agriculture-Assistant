import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSettings } from '../context/SettingsContext';
import { useTranslation } from '../context/LanguageContext';
import RippleButton from './RippleButton';
import { MessageCircle, X, Send, Bot, User, RefreshCw, Sparkles, HelpCircle } from 'lucide-react';

// Typing simulation component
const TypingMessage = ({ text, onComplete }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let index = 0;
    setDisplayedText('');
    const interval = setInterval(() => {
      setDisplayedText((prev) => prev + text.charAt(index));
      index++;
      if (index >= text.length) {
        clearInterval(interval);
        if (onComplete) onComplete();
      }
    }, 12); // Speed of typing
    return () => clearInterval(interval);
  }, [text]);

  return <span>{displayedText}</span>;
};

const ChatBot = () => {
  const { apiKeyGemini } = useSettings();
  const { t } = useTranslation();

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  // Initialize with welcome message when language changes
  useEffect(() => {
    setMessages([
      {
        id: 'welcome',
        sender: 'bot',
        text: t('chatWelcome'),
        isTyped: true // Already completed typing or skip typing for first welcome
      }
    ]);
  }, [languageChangeFlag()]); // Helper to trigger on translation changes

  // Dummy helper just to track current language changes
  function languageChangeFlag() {
    return t('chatWelcome');
  }

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, isOpen]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input.trim();
    setInput('');
    
    // Add user message
    const userMsg = {
      id: Date.now().toString(),
      sender: 'user',
      text: userText,
      isTyped: true
    };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    if (!apiKeyGemini) {
      // Offline/Demo keyword mapping engine
      setTimeout(() => {
        const textLower = userText.toLowerCase();
        let reply = '';

        if (textLower.includes('weather') || textLower.includes('ਮੌਸਮ') || textLower.includes('मौसम')) {
          reply = "You can view real-time climate forecasts, wind speed, rain probability, and 5-day trends in our Weather section above. Just type a city name and hit search!";
        } else if (textLower.includes('crop') || textLower.includes('ਫਸਲ') || textLower.includes('फसल')) {
          reply = "Our AI Crop Suggestion tool (above) helps you find optimized options. Tell it your soil type, watering conditions, and season for detailed metrics.";
        } else if (textLower.includes('fertilizer') || textLower.includes('ਖਾਦ') || textLower.includes('खाद')) {
          reply = "Check out the Fertilizer Guidance section to get tailored chemical and organic advice. Enter the crop name and any details you know about your soil health.";
        } else if (textLower.includes('tractor') || textLower.includes('ਟਰੈਕਟਰ') || textLower.includes('ट्रैक्टर')) {
          reply = "To find the best machinery, scroll to the Tractor Comparison section! You can select and compare models from John Deere, Swaraj, New Holland, and Massey Ferguson.";
        } else if (textLower.includes('hello') || textLower.includes('hi') || textLower.includes('hey') || textLower.includes('नमस्ते') || textLower.includes('ਸਤਿ')) {
          reply = "Hello! I am your smart farming assistant. Ask me anything about soil, crops, weather, fertilizers, or farm machinery, and I will guide you!";
        } else {
          reply = "That is a great question! For a fully custom AI answer, please set your Gemini API Key in the Settings menu (gear icon on the navbar). Otherwise, you can ask about weather, crops, fertilizers, or tractors, and I will point you to the right widget!";
        }

        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            sender: 'bot',
            text: reply,
            isTyped: false
          }
        ]);
        setLoading(false);
      }, 1200);
      return;
    }

    try {
      // Build conversation history for API
      // Take last 6 messages to stay within prompt limits
      const chatHistory = messages
        .slice(-6)
        .map((msg) => ({
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }],
        }));

      const systemPrompt = "You are a helpful, professional, and friendly agricultural expert AI. Help Indian farmers with their doubts. Use simple terms. Answer in the language of the user's query if possible.";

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
                role: 'user',
                parts: [{ text: systemPrompt }],
              },
              ...chatHistory,
              {
                role: 'user',
                parts: [{ text: userText }],
              },
            ],
          }),
        }
      );

      if (!response.ok) {
        throw new Error('API Request Failed.');
      }

      const data = await response.json();
      const replyText = data.candidates[0].content.parts[0].text;

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'bot',
          text: replyText,
          isTyped: false
        }
      ]);
    } catch (err) {
      console.warn('Gemini Chatbot error:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'bot',
          text: "I experienced an error connecting to the AI server. Please make sure your API key in settings is correct, or try again later.",
          isTyped: true
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const markMessageTyped = (id) => {
    setMessages((prev) =>
      prev.map((msg) => (msg.id === id ? { ...msg, isTyped: true } : msg))
    );
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Chat Window Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="w-[90vw] sm:w-[380px] h-[500px] rounded-3xl glassmorphism border border-white/20 dark:border-white/10 shadow-2xl flex flex-col overflow-hidden mb-4 text-zinc-900 dark:text-zinc-100"
          >
            {/* Header */}
            <div className="bg-farm-green p-4 flex justify-between items-center text-white shadow-md">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-white/25 rounded-lg">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-sm leading-none">{t('chatTitle')}</h3>
                  <span className="text-[10px] text-emerald-100 font-semibold flex items-center gap-1 mt-0.5">
                    <Sparkles size={8} className="animate-pulse" /> AI Assistant Online
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full hover:bg-white/10 transition-colors text-white"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-white/40 dark:bg-zinc-950/20">
              {messages.map((msg) => (
                <div 
                  key={msg.id}
                  className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender === 'bot' && (
                    <div className="w-8 h-8 rounded-full bg-farm-green/10 dark:bg-emerald-500/10 text-farm-green flex items-center justify-center shrink-0 border border-farm-green/20">
                      <Bot size={16} />
                    </div>
                  )}

                  <div 
                    className={`max-w-[75%] p-3 rounded-2xl text-sm font-semibold shadow-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-farm-green text-white rounded-tr-none'
                        : 'bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 rounded-tl-none'
                    }`}
                  >
                    {msg.sender === 'bot' && !msg.isTyped ? (
                      <TypingMessage 
                        text={msg.text} 
                        onComplete={() => markMessageTyped(msg.id)} 
                      />
                    ) : (
                      <span>{msg.text}</span>
                    )}
                  </div>

                  {msg.sender === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 flex items-center justify-center shrink-0 border border-zinc-300/30">
                      <User size={16} />
                    </div>
                  )}
                </div>
              ))}
              
              {loading && (
                <div className="flex gap-2.5 justify-start">
                  <div className="w-8 h-8 rounded-full bg-farm-green/10 dark:bg-emerald-500/10 text-farm-green flex items-center justify-center shrink-0 border border-farm-green/20 animate-spin-slow">
                    <Bot size={16} />
                  </div>
                  <div className="bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 p-3 rounded-2xl rounded-tl-none flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="p-3 bg-white dark:bg-zinc-900 border-t border-zinc-200/50 dark:border-zinc-850 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t('chatPlaceholder')}
                className="flex-1 px-3 py-2 border rounded-xl bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-sm focus:outline-none focus:ring-1 focus:ring-farm-green focus:border-transparent text-zinc-900 dark:text-zinc-100"
              />
              <RippleButton
                type="submit"
                disabled={loading || !input.trim()}
                className="p-2.5 rounded-xl bg-farm-green hover:bg-emerald-600 text-white flex items-center justify-center disabled:opacity-50 disabled:hover:bg-farm-green transition-all"
              >
                <Send size={16} />
              </RippleButton>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Icon */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 bg-farm-green text-white rounded-full flex items-center justify-center shadow-xl hover:bg-emerald-600 transition-colors btn-glow cursor-pointer relative"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={24} />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageCircle size={24} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

    </div>
  );
};

export default ChatBot;
