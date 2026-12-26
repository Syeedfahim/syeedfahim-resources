# Syeed Hossain Fahim — Portfolio

Video editing, motion and design work. Static [Astro](https://astro.build) site, deployed on Netlify from `main`. No backend.

- Pages: `/`, `/reels/`, `/work/`
- **Add a video:** see [ADDING_A_REEL.md](ADDING_A_REEL.md) (data in `src/data/reels.json`)
- Portfolio content: `src/data/work.ts`
- `public/posts/` holds older carousel images that Pinterest, Instagram and the history posters link to; keep them.
- Share image: `public/og-default.jpg` (1200 × 630)

```bash
npm install
npm run dev
npm run build   # checks reels.json, then builds to dist/
```

Motion is on for everyone; visitors can switch it off with the footer "Motion" toggle.
