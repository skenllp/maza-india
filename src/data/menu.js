// MENU – item names are based on the photo shoot; check names and add real prices.
// price: a number (₹) to show it, or null to hide the price.
// image: a file in public/images (optional – cards without one show text only).
// tag: optional small badge such as 'Signature' or 'New'.

export const menu = [
  {
    category: 'Chicken',
    items: [
      { name: 'Crispy Chicken Box', desc: 'Golden and crunchy outside, juicy inside. Our signature.', price: null, tag: 'Signature', image: 'images/chicken-box.jpg' },
      { name: 'Cool Wings', desc: 'Bite-size crispy wings, perfect for snacking and sharing.', price: null, image: 'images/cool-wings.jpg' },
      { name: 'Chicken Wings', desc: 'Crispy fried wings served hot in the MAZA box.', price: null, image: 'images/wings-box.jpg' },
    ],
  },
  {
    category: 'Burgers',
    items: [
      { name: 'Crispy Chicken Burger', desc: 'Crispy fried chicken, melted cheese, fresh lettuce and creamy sauce in a soft toasted bun.', price: null, tag: 'New', image: 'images/burger.jpg' },
    ],
  },
  {
    category: 'Buckets & Boxes',
    items: [
      { name: 'Family Bucket', desc: 'A full bucket of crispy chicken, made for sharing.', price: null, tag: 'Best for groups', image: 'images/bucket.jpg' },
      { name: 'Family Box', desc: 'A full box of crispy chicken for the whole table.', price: null, image: 'images/family-box.jpg' },
      { name: 'Meal Combo', desc: 'Chicken, a side and a drink in one easy order.', price: null, image: 'images/box-front.jpg' },
    ],
  },
  {
    category: 'Sides & Snacks',
    items: [
      { name: 'Crispy Bites & Fries', desc: 'Golden breaded bites with fries and MAZA dips.', price: null, image: 'images/nuggets-fries.jpg' },
      { name: 'Fries', desc: 'Hot, salted and crisp.', price: null },
      { name: 'Cold Drinks', desc: 'The perfect partner for fried chicken.', price: null },
    ],
  },
];
