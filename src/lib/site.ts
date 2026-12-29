import { getCollection, type CollectionEntry } from 'astro:content';

export type Lang = 'el' | 'en';
export type Article = CollectionEntry<'articles'>;

export const EMAIL = 'minoikigrafi2@gmail.com';
export const FACEBOOK = 'https://www.facebook.com/groups/2076254366239377';
export const YOUTUBE = 'https://www.youtube.com/@MinoikosPolitismosKaiGrafes';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const asset = (p: string) => `${base}/${p}`;
export const url = (lang: Lang, path = '') =>
  `${base}/${lang === 'en' ? 'en/' : ''}${path ? path + '/' : ''}`;

export const pick = (lang: Lang) => (el: string, en: string) => (lang === 'en' ? en : el);

export const slugOf = (a: Article) => a.id.split('/').pop()!;
export const when = (a: Article) => a.data.eventDate ?? a.data.date;
export const articleUrl = (a: Article) => url(a.data.lang, `arthra/${slugOf(a)}`);

export async function articles(lang: Lang) {
  const all = await getCollection('articles', (a) => a.data.lang === lang);
  return all.sort((a, b) => +when(b) - +when(a));
}

export const fmt = (d: Date, lang: Lang) =>
  d.toLocaleDateString(lang === 'en' ? 'en-GB' : 'el-GR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const kinds: Record<string, [string, string]> = {
  seminar: ['Σεμινάριο', 'Seminar'],
  workshop: ['Εργαστήριο', 'Workshop'],
  talk: ['Ομιλία', 'Talk'],
  excursion: ['Ξενάγηση', 'Tour'],
  exhibition: ['Έκθεση', 'Exhibition'],
  video: ['Βίντεο', 'Video'],
  news: ['Νέα του σωματείου', 'Association news'],
  article: ['Άρθρο', 'Article'],
  page: ['Σελίδα', 'Page'],
};

export function excerpt(a: Article, max = 170) {
  const t = (a.body ?? '')
    .replace(/<https?:[^>]*>/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s*(-|\d+\.)\s+/gm, '')
    .replace(/[*_\\#>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (t.length <= max) return t;
  return t.slice(0, t.lastIndexOf(' ', max)) + '…';
}

export const nav: [string, string, string][] = [
  ['grafes', 'Γραφές', 'Scripts'],
  ['grammiki-v', 'Γραμμική Β', 'Linear B'],
  ['diskos', 'Δίσκος Φαιστού', 'Phaistos Disc'],
  ['xartis', 'Χάρτης', 'Map'],
  ['nea', 'Νέα', 'News'],
  ['seminaria', 'Σεμινάρια', 'Seminars'],
  ['polymesa', 'Βίντεο & φωτογραφίες', 'Videos & photos'],
  ['somateio', 'Το σωματείο', 'Association'],
];
