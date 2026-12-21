import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './i18n';

type Coll = 'proyectos' | 'blog';

/** Idioma de una entrada según su carpeta (es/ o en/). */
export const entryLang = (e: { id: string }): Lang => (e.id.startsWith('en/') ? 'en' : 'es');
/** Slug sin el prefijo de idioma. */
export const entrySlug = (e: { id: string }): string => e.id.replace(/^(es|en)\//, '');

export async function getByLang<C extends Coll>(coll: C, lang: Lang): Promise<CollectionEntry<C>[]> {
  const all = await getCollection(coll, (e) => entryLang(e) === lang);
  return all.sort((a, b) => b.data.fecha.valueOf() - a.data.fecha.valueOf());
}

export async function getTranslation<C extends Coll>(coll: C, entry: CollectionEntry<C>, lang: Lang) {
  const all = await getCollection(coll, (e) => entryLang(e) === lang);
  return all.find((e) => e.data.traduccion === entry.data.traduccion);
}
