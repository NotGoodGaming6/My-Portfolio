import React, { createContext, useState, useContext } from 'react';
import { translations } from '../locales/translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(() => {
    const saved = localStorage.getItem('portfolio_lang');
    return ['AZ', 'EN', 'RU'].includes(saved) ? saved : 'AZ';
  });

  const setLanguage = (lang) => {
    const validLang = ['AZ', 'EN', 'RU'].includes(lang) ? lang : 'AZ';
    setLanguageState(validLang);
    localStorage.setItem('portfolio_lang', validLang);
  };

  const t = (path) => {
    const keys = path.split('.');
    let current = translations[language];

    for (const key of keys) {
      if (current[key] !== undefined) {
        current = current[key];
      } else {
        return path;
      }
    }

    return current;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
