import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { LANGUAGES, TRANSLATIONS } from '../data/translations';

const AppContext = createContext(null);
const STORAGE_KEY = 'prek_math_lang';

function getInitialLanguage() {
  if (typeof window === 'undefined') return 'English';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && LANGUAGES.some((l) => l.id === saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'English';
}

export function AppProvider({ children }) {
  const [statusMessage, setStatusMessage] = useState('React environment ready');
  const [selectedLang, setSelectedLang] = useState(getInitialLanguage);

  const isUrdu = selectedLang === 'Urdu';
  const isRtl = isUrdu;
  const t = useMemo(() => (isUrdu ? TRANSLATIONS.ur : TRANSLATIONS.en), [isUrdu]);

  useEffect(() => {
    const root = document.documentElement;
    root.dir = isRtl ? 'rtl' : 'ltr';
    root.lang = isUrdu ? 'ur' : 'en';
    root.classList.toggle('lang-ur', isUrdu);

    try {
      window.localStorage.setItem(STORAGE_KEY, selectedLang);
    } catch {
      // Ignore storage access errors
    }
  }, [isRtl, isUrdu, selectedLang]);

  return (
    <AppContext.Provider
      value={{
        statusMessage,
        setStatusMessage,
        selectedLang,
        setSelectedLang,
        isUrdu,
        isRtl,
        t,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}