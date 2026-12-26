// Stills from the edited videos, alternated so neighbours come from different edits.
const videos = [
  ['g', 'Some things cannot be replaced'],
  ['r', 'নতুন বছর ২০২৭'],
  ['m', 'ব্লকারের কার্যকর ফিচার'],
  ['t', 'এই ভিডিওটা তোমার জন্য'],
];
export const FRAMES = [1, 2, 3].flatMap((n) => videos.map(([id, title]) => ({ src: `/reels/frames/${id}${n}.webp`, title })));
