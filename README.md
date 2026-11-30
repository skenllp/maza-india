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

Link previews need your site address. Vercel and Netlify fill it in automatically. On any other host, build with it set:

```bash
SITE_URL=https://your-domain.com npm run build
```

## Update the content

| What | Where |
|---|---|
| Online order link, phone, WhatsApp, Instagram, map link, opening hours | `src/data/site.js` |
| Interior videos (5 clips, 720p, no sound) | `public/videos/` + `src/components/Inside.jsx` |
| Owners photo and text (add their names here) | `public/images/owners.jpg` + `src/components/Team.jsx` |
| Menu items, categories, photos | `src/data/menu.js` + `public/images/menu/` |
| Hero products | `src/components/Hero.jsx` + `public/images/hero/` |
| Customer reviews (section hidden until you add some) | `src/data/reviews.js` |
| Logo, link-preview image | `public/images/` |
| Colours, fonts, spacing | `src/styles.css` (top of file) |

### Opening hours

Set `hours` in `src/data/site.js`, e.g. `{ open: '11:00', close: '23:30', label: 'Every day · 11 AM – 11:30 PM' }`. The site then shows the hours and a live "Open now / Closed now" badge.

## Features

- Animated hero with a rotating product showcase and word-by-word headline reveal
- Scrolling brand marquee
- "Order online" buttons everywhere, linked to mazaindia.jakacloud.com
- Inside MAZA video section (clips play only when on screen, to save data)
- Owners section
- Menu with photos, animated category tabs and an order button on every item
- Embedded Google Map, tap-to-call and directions
- Phone menu and a sticky Call / Order / Directions bar
- Restaurant structured data for Google local search, plus link-preview tags
- Respects "reduce motion" accessibility settings
