// Validates src/data/reels.json before every build. Run: npm run check:data
import { readFileSync, existsSync } from 'node:fs';

const errors = [];
let data;
try { data = JSON.parse(readFileSync('src/data/reels.json', 'utf8')); }
catch (e) { console.error(`✖ reels.json is not valid JSON: ${e.message}`); process.exit(1); }

const cats = new Set(data.categories.map((c) => c.id));
const ids = new Set();
for (const r of data.reels) {
  const where = `reel "${r.id ?? '?'}"`;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(r.id ?? '')) errors.push(`${where}: id must be lowercase-with-dashes`);
  if (ids.has(r.id)) errors.push(`${where}: duplicate id`);
  ids.add(r.id);
  if (!r.title) errors.push(`${where}: missing "title"`);
  if (!cats.has(r.category)) errors.push(`${where}: category must be one of ${[...cats].join(', ')}`);
  if ([r.instagram, r.youtube, r.file].filter(Boolean).length !== 1) errors.push(`${where}: give exactly one of "file", "instagram" or "youtube"`);
  if (r.file && !existsSync('public' + r.file)) errors.push(`${where}: video not found: public${r.file}`);
  const code = r.instagram ?? r.youtube;
  if (code && !/^[\w-]+$/.test(code)) errors.push(`${where}: use only the video code, not the whole link`);
}

for (const v of data.bilingual?.versions ?? []) {
  if (!existsSync('public' + v.file)) errors.push(`bilingual "${v.id}": video not found: public${v.file}`);
}

if (errors.length) {
  console.error(`\n✖ Data check failed (${errors.length}):\n  - ` + errors.join('\n  - ') + '\n');
  process.exit(1);
}
console.log(`✔ Data OK: ${data.reels.length} videos`);
