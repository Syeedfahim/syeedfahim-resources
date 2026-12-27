# Adding a video

**Own file (best, uses the site's player):** put `public/reels/<id>.mp4` (720x1280, keep it under about 25 MB) and `public/reels/<id>.webp` (cover), then use `"file": "/reels/<id>.mp4"`.

Or link a video:

1. Upload it to Instagram (reel) or YouTube.
2. Add one entry to `src/data/reels.json` under `reels`:

```json
{ "id": "my-new-edit", "category": "talk-edits", "title": "Title", "note": "Short note", "instagram": "REEL_CODE" }
```

For YouTube use `"youtube": "VIDEO_ID"` instead of `"instagram"`.
`REEL_CODE` is the part after `/reel/` in the link.

Categories: `talking-head`, `talk-edits`, `motion-graphics`, `story`, `ads`, `long`.
A new category is one more line under `categories`; it shows once it has a video.

3. Optional cover: `public/reels/<id>.webp` (9:16, about 540x960). Without it an Instagram video gets a colour cover.
4. `npm run build`, then commit and push `main` (Netlify deploys it).

Set `"hidden": true` on an entry to keep it off the site.

Rules: real work only; no female faces in covers.

## Two-language sample

The "Two languages" section reads `bilingual` in `src/data/reels.json`. To swap the sample, replace `public/reels/<id>.mp4` and `<id>.webp` for each version and update `title` there.
