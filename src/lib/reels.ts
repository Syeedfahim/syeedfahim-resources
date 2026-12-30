import { existsSync } from 'node:fs';
import data from '../data/reels.json';

export type Reel = { id: string; category: string; title: string; note?: string; instagram?: string; youtube?: string; file?: string; wide?: boolean; hidden?: boolean };

/** Optional cover: drop public/reels/<id>.webp (9:16) and it is used automatically. */
const coverOf = (r: Reel) => {
  if (existsSync(`public/reels/${r.id}.webp`)) return `/reels/${r.id}.webp`;
  return r.youtube ? `https://i.ytimg.com/vi/${r.youtube}/hqdefault.jpg` : undefined;
};

export const REELS = (data.reels as Reel[]).filter((r) => !r.hidden).map((r) => ({
  ...r,
  cover: coverOf(r),
  wide: r.wide ?? !!r.youtube,
  href: r.file ?? (r.youtube ? `https://www.youtube.com/watch?v=${r.youtube}` : `https://www.instagram.com/reel/${r.instagram}/`),
  embed: r.file ?? (r.youtube
    ? `https://www.youtube-nocookie.com/embed/${r.youtube}?autoplay=1&rel=0`
    : `https://www.instagram.com/reel/${r.instagram}/embed/`),
}));

// A category appears only once it has a video in it.
export const CATEGORIES = data.categories
  .map((c) => ({ ...c, reels: REELS.filter((r) => r.category === c.id) }))
  .filter((c) => c.reels.length > 0);
