# MAZA India – Website

A React (Vite) landing page for MAZA India, Parappanangadi, Kerala.

## Run it

```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production build in /dist
```

## Deploy (free)

- **Netlify / Vercel:** import the folder (or a GitHub repo). Build command `npm run build`, output folder `dist`.
- **Any web host:** run `npm run build` and upload the contents of `dist/`.

After deploying, replace `https://YOUR-DOMAIN` in `index.html` with your real domain so WhatsApp link previews show the image.

## Update the content

| What | Where |
|---|---|
| Online order link, phone, WhatsApp, Instagram, map link, opening hours | `src/data/site.js` |
| Interior videos (5 clips, 720p, no sound) | `public/videos/` + `src/components/Inside.jsx` |
| Owners photo and text (add their names here) | `public/images/owners.jpg` + `src/components/Team.jsx` |
| Menu items, categories, prices | `src/data/menu.js` (**currently sample items – replace with the real menu**) |
| Customer reviews (section hidden until you add some) | `src/data/reviews.js` |
| English / Malayalam text | `src/i18n.js` (have a native speaker check the Malayalam) |
| Logo, hero image, link-preview image | `public/images/` |
| Colours, fonts, spacing | `src/styles.css` (top of file) |

### Opening hours

Set `hours` in `src/data/site.js`, e.g. `{ open: '11:00', close: '23:30', label: 'Every day · 11 AM – 11:30 PM' }`. The site then shows the hours and a live "Open now / Closed now" badge.

### Hero video

Put a short muted clip at `public/videos/hero.mp4` and set `heroVideo: '/videos/hero.mp4'`.

## Features

- Animated hero with parallax and word-by-word headline reveal
- Scrolling brand marquee
- "Order online" buttons everywhere, linked to mazaindia.jakacloud.com
- Inside MAZA video section (clips play only when on screen, to save data)
- Owners section
- Menu with photos, animated category tabs and an order button on every item
- English / Malayalam language toggle (remembered per visitor)
- Embedded Google Map, tap-to-call and directions
- Sticky Call / WhatsApp / Directions bar on phones
- Restaurant structured data for Google local search, plus link-preview tags
- Respects "reduce motion" accessibility settings
