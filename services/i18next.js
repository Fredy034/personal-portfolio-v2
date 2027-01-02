import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '../locales/en.json';
import es from '../locales/es.json';
import { readPreference } from '../src/helpers/storage';

const getLanguage = () => {
  const saved = readPreference('lang');

  if (saved) return saved === 'spanish' ? 'es' : 'en';
  return navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en';
};

export const languageResources = {
  en: { translation: en },
  es: { translation: es },
};

const setDocumentLanguage = (language) => {
  document.documentElement.lang = language;
};

i18next.on('languageChanged', setDocumentLanguage);

i18next.use(initReactI18next).init({
  compatibilityJSON: 'v3',
  lng: getLanguage(),
  fallbackLng: 'en',
  resources: languageResources,
  interpolation: {
    escapeValue: false,
  },
});

export default i18next;
