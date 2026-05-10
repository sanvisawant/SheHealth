import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import the files created by your scripts
import en from './locales/en.json';
import marathi from './locales/marathi.json';
import hindi from './locales/hindi.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      mr: { translation: marathi },
      hi: { translation: hindi }
    },
    fallbackLng: 'en',
    interpolation: { escapeValue: false }
  });

export default i18n;