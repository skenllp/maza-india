// ─────────────────────────────────────────────────────────────
// Edit this file to update the restaurant's details everywhere.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'MAZA India',
  tagline: 'Where great taste meets unforgettable moments.',
  legalName: 'MAZA Restaurant Private Limited',
  address: 'Calicut Road, Parappanangadi, Malappuram, Kerala',
  email: 'mazakerala@gmail.com',

  orderLink: 'https://mazaindia.jakacloud.com/en/', // online ordering

  phone: '+919072202029',
  phoneDisplay: '90722 02029',
  whatsapp: '919072202029', // country code + number, no "+"
  whatsappMessage: "Hi MAZA! I'd like to place an order.",

  instagram: 'maza_india',
  mapsLink: 'https://share.google/vvQRukdSRWtvvbsfD',
  mapEmbedQuery: 'MAZA India, Parappanangadi, Kerala',

  // Opening hours (24h format). Set to null to hide the hours and the "Open now" badge.
  // Example: { open: '11:00', close: '23:30', label: 'Every day · 11 AM – 11:30 PM' }
  hours: null,

  // Optional looping hero video, e.g. '/videos/hero.mp4' (put the file in public/videos).
  // When set, it replaces the hero image.
  heroVideo: null,
};

export const waLink = () =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`;
export const orderLink = () => site.orderLink;
export const telLink = () => `tel:${site.phone}`;
export const igLink = () => `https://www.instagram.com/${site.instagram}/`;

export function isOpenNow(hours, now = new Date()) {
  if (!hours) return null;
  const toMin = (s) => {
    const [h, m] = s.split(':').map(Number);
    return h * 60 + m;
  };
  const cur = now.getHours() * 60 + now.getMinutes();
  const o = toMin(hours.open);
  const c = toMin(hours.close);
  return c > o ? cur >= o && cur < c : cur >= o || cur < c; // handles past-midnight closing
}
