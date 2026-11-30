// Responsive image helper: phones get the lighter "-800" version.
const big = { 'images/burger.jpg': 1800, 'images/owners.jpg': 1800, 'images/hero.jpg': 1800 };

export const srcSet = (src) =>
  src.endsWith('.jpg') ? `${src.replace(/\.jpg$/, '-800.jpg')} 800w, ${src} ${big[src] ?? 1200}w` : undefined;
