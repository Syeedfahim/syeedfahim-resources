import { GALLERY, HISTORY_SERIES } from './work';

// Real work only: design pieces and history posters, alternated.
const posters = HISTORY_SERIES.flatMap((s) => s.posters);
export const STRIP = GALLERY.flatMap((g, i) => [
  { src: g.img, title: g.title },
  { src: posters[i * 2].img, title: posters[i * 2].title },
]).map((c) => ({ ...c, src: c.src.replace(/^\/work\/(history\/)?/, '/work/sm/') }));
