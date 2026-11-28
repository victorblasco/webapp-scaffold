'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import i18n from '../i18n';
import { apiService } from 'services/api';
import { useAuth } from './AuthContext';
import { LANGUAGE_STORAGE_KEY } from 'constants/app';

type Language = 'en' | 'es';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);


export function LanguageProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [language, setLanguage] = useState<Language>('en');

  // On mount: prefer the user's server-stored locale (synced across devices),
  // fall back to localStorage, then default to 'en'.
  useEffect(() => {
    const serverLocale = user?.locale;
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY) as Language | null;
    const initial: Language =
      (serverLocale === 'en' || serverLocale === 'es') ? serverLocale :
      (saved === 'en' || saved === 'es') ? saved : 'en';

    setLanguage(initial);
    i18n.changeLanguage(initial);
    localStorage.setItem(LANGUAGE_STORAGE_KEY, initial);
  }, [user?.id]); // re-run when the logged-in user changes

  const toggleLanguage = () => {
    const next: Language = language === 'en' ? 'es' : 'en';
    setLanguage(next);
    i18n.changeLanguage(next);
    localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    // Persist to backend silently — if it fails the UI still works via localStorage.
    // Signed out (login optional) there's no one to save it for.
    if (user) apiService.updateLocale(next).catch(() => {});
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
