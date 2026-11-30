import { createContext, useContext } from 'react';

// Malayalam strings: please have a native speaker review before launch.
// Any key missing from 'ml' falls back to English.
export const dict = {
  en: {
    navMenu: 'Menu',
    navWhy: 'Why MAZA',
    navVisit: 'Visit',
    eyebrow: 'Fried chicken · Parappanangadi, Kerala',
    heroLine: 'Where great taste meets unforgettable moments. Crispy, golden chicken made to be shared with the people you love.',
    orderWa: 'Order on WhatsApp',
    callUs: 'Call',
    directions: 'Directions',
    menuEyebrow: 'On the menu',
    menuTitle: 'Favourites at MAZA',
    whyEyebrow: 'Why MAZA',
    whyTitle: 'Unforgettable moments, one bite at a time',
    reviewsEyebrow: 'Loved by guests',
    reviewsTitle: 'What people say',
    igEyebrow: 'Follow the fun',
    igTitle: 'New offers and moments, every day',
    igCta: 'Follow on Instagram',
    visitEyebrow: 'Visit us',
    visitTitle: 'Come hungry.',
    where: 'Where',
    hours: 'Hours',
    phone: 'Phone',
    openNow: 'Open now',
    closedNow: 'Closed now',
  },
  ml: {
    navMenu: 'മെനു',
    navWhy: 'എന്തുകൊണ്ട് മാസ',
    navVisit: 'സന്ദർശിക്കൂ',
    eyebrow: 'ഫ്രൈഡ് ചിക്കൻ · പരപ്പനങ്ങാടി, കേരളം',
    heroLine: 'മികച്ച രുചിയും മറക്കാനാവാത്ത നിമിഷങ്ങളും ഒന്നിക്കുന്നിടം. പ്രിയപ്പെട്ടവരോടൊപ്പം പങ്കിടാൻ ക്രിസ്പിയായ ഗോൾഡൻ ചിക്കൻ.',
    orderWa: 'വാട്സ്ആപ്പിൽ ഓർഡർ ചെയ്യൂ',
    callUs: 'വിളിക്കൂ',
    directions: 'വഴി കാണൂ',
    menuEyebrow: 'മെനുവിൽ',
    menuTitle: 'മാസയിലെ ഇഷ്ടവിഭവങ്ങൾ',
    igCta: 'ഇൻസ്റ്റാഗ്രാമിൽ ഫോളോ ചെയ്യൂ',
    visitEyebrow: 'ഞങ്ങളെ സന്ദർശിക്കൂ',
    visitTitle: 'വിശന്നു വരൂ.',
    where: 'സ്ഥലം',
    hours: 'സമയം',
    phone: 'ഫോൺ',
    openNow: 'ഇപ്പോൾ തുറന്നിരിക്കുന്നു',
    closedNow: 'ഇപ്പോൾ അടച്ചിരിക്കുന്നു',
  },
};

export const LangCtx = createContext({ lang: 'en', setLang: () => {}, t: (k) => k });
export const useLang = () => useContext(LangCtx);
