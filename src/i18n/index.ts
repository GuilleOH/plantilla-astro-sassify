import en from './en.json';
import es from './es.json';

export const languages = {
  es: 'Español',
  en: 'English',
};

export const defaultLang = 'es';

export const ui = {
  es,
  en,
} as const;

// Helper para getStaticPaths en rutas dinámicas
export function getStaticPathsForLocales() {
  return [
    { params: { locale: undefined } }, // español sin prefijo
    { params: { locale: 'en' } }       // inglés con prefijo
  ];
}

// Obtener idioma desde params de ruta dinámica
export function getLangFromParams(locale: string | undefined): 'es' | 'en' {
  return (locale || 'es') as 'es' | 'en';
}

// Backward compatibility: obtener idioma desde URL
export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: string) {
    const keys = key.split('.');
    let value: any = ui[lang];
    
    for (const k of keys) {
      value = value?.[k];
    }
    
    return value || key;
  };
}

export function getRouteFromUrl(url: URL): string {
  const pathname = url.pathname;
  const parts = pathname.split('/');
  const path = parts.pop() || parts.pop();

  return path || '/';
}
