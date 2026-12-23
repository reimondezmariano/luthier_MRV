import es from '../i18n/es.json';
import en from '../i18n/en.json';
import inicioEs from '../data/inicio-es.json';
import inicioEn from '../data/inicio-en.json';

export type Lang = 'es' | 'en';
export const langs: Lang[] = ['es', 'en'];
// Los textos de inicio están aparte para poder cambiarlos desde Pages CMS.
const dict: Record<Lang, Record<string, string>> = {
  es: { ...es, 'home.tagline': inicioEs.titulo, 'home.intro': inicioEs.parrafo },
  en: { ...en, 'home.tagline': inicioEn.titulo, 'home.intro': inicioEn.parrafo },
};

export function t(lang: Lang, key: string): string {
  return dict[lang][key] ?? dict.es[key] ?? key;
}

/** Ruta con BASE_URL y prefijo de idioma. localePath('en', 'proyectos/') → /base/en/proyectos/ */
export function localePath(lang: Lang, path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return `${base}/${lang}/${clean}`;
}

export function otherLang(lang: Lang): Lang {
  return lang === 'es' ? 'en' : 'es';
}

export function formatDate(lang: Lang, d: Date): string {
  return d.toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-US', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  });
}
