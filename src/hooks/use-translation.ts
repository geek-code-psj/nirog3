'use client';

import { useLanguage } from '@/context/language-context';
import en from '@/locales/en.json';
import hi from '@/locales/hi.json';
import ta from '@/locales/ta.json';

const translations = { en, hi, ta };

type TranslationKey = keyof typeof en;

export const useTranslation = () => {
  const { language } = useLanguage();

  const t = (key: TranslationKey): string => {
    return translations[language][key] || translations['en'][key] || key;
  };

  return { t, language };
};
