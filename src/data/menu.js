// MENU – items and prices taken from the online ordering site
// (mazaindia.jakacloud.com) on 30 Nov 2026. Sold-out items are left out.
// Update prices here when they change.
// price: a number (₹), or null to hide it.
// image: a file in public/images (optional).
// tag: optional small badge.

export const menu = [
  {
    category: 'Broasted',
    items: [
      { name: 'Broast Regular · 2 pcs', desc: 'Crispy, golden broasted chicken. Juicy inside.', price: 179, image: 'images/wings-box.jpg', tag: 'Signature' },
      { name: 'Broast Regular · 4 pcs', desc: 'Our classic broast, perfect for two.', price: 349, image: 'images/chicken-box.jpg' },
      { name: 'Broast Spicy · 2 pcs', desc: 'The same crunch with an extra kick of spice.', price: 179, image: 'images/box-front.jpg' },
      { name: 'Broast Spicy · 4 pcs', desc: 'Spicy broasted chicken to share.', price: 349 },
      { name: 'Chicken Pop', desc: 'Bite-size crispy chicken pieces.', price: 111, image: 'images/cool-wings.jpg' },
      { name: 'Chicken Strips · 6 pcs', desc: 'Boneless, crispy and made for dipping.', price: 199 },
      { name: 'Chicken Lollipop', desc: 'Crispy fried chicken lollipops.', price: 249 },
    ],
  },
  {
    category: 'Buckets & Combos',
    items: [
      { name: 'Combo Bucket · 8 broasted + 6 strips', desc: 'Eight pieces of broasted chicken and six strips in one bucket.', price: 998, image: 'images/bucket.jpg', tag: 'Best value' },
      { name: 'Combo Bucket · 12 broasted + 12 strips', desc: 'The big one for parties and family gatherings.', price: 1698, tag: 'For groups' },
      { name: 'Broast Regular · 8 pcs', desc: 'A full box of broasted chicken for the table.', price: 679, image: 'images/family-box.jpg' },
      { name: 'Broast Regular · 16 pcs', desc: 'Sixteen pieces for the whole family.', price: 1329 },
      { name: 'Broast Spicy · 8 pcs', desc: 'Eight pieces of spicy broast.', price: 679 },
      { name: 'Broast Spicy · 16 pcs', desc: 'Sixteen pieces of spicy broast.', price: 1329 },
    ],
  },
  {
    category: 'Burgers & Sandwiches',
    items: [
      { name: 'Maza Maple Burger', desc: 'Our house burger with crispy chicken.', price: 149, image: 'images/burger.jpg', tag: 'House special' },
      { name: 'Crispy Burger Honey Mustard', desc: 'Crispy chicken with honey mustard.', price: 149 },
      { name: 'Zinger Burger', desc: 'A crispy, spicy chicken fillet burger.', price: 99 },
      { name: 'Veg Burger', desc: 'A vegetarian option for everyone at the table.', price: 79 },
      { name: 'Chicken Strips Sandwich', desc: 'Crispy chicken strips in a sandwich.', price: 129 },
      { name: 'Sandwich Nuggets · Regular', desc: 'Nuggets in a soft sandwich.', price: 69 },
      { name: 'Sandwich Nuggets · Spicy', desc: 'Spicy nuggets in a soft sandwich.', price: 69 },
    ],
  },
  {
    category: 'Sides',
    items: [
      { name: 'Chicky Fries', desc: 'Fries loaded with crispy chicken.', price: 249, image: 'images/nuggets-fries.jpg' },
      { name: 'Cheesy Fries', desc: 'Fries with melted cheese.', price: 249 },
      { name: 'Waffle Fries', desc: 'Crunchy waffle-cut fries.', price: 249 },
      { name: 'Onion Rings', desc: 'Golden, crispy onion rings.', price: 179 },
      { name: 'French Fries · Spicy', desc: 'Fries with a spicy seasoning.', price: 99 },
      { name: 'French Fries · Small', desc: 'Hot, salted and crisp.', price: 49 },
      { name: 'Khubz (Arabic bread)', desc: 'One piece of soft Arabic bread.', price: 10 },
    ],
  },
  {
    category: 'Drinks',
    items: [
      { name: 'Mojito Green Apple', desc: 'Fresh and fizzy green apple mojito.', price: 90 },
      { name: 'Mojito Chilly Guava', desc: 'Sweet guava with a chilli kick.', price: 90 },
      { name: 'Green Mango Soda', desc: 'Tangy green mango soda.', price: 50 },
      { name: 'Chilly Soda', desc: 'A spicy Kerala-style soda.', price: 50 },
      { name: 'Mint Lime Soda', desc: 'Lime soda with fresh mint.', price: 40 },
      { name: 'Lime Soda', desc: 'Classic fresh lime soda.', price: 30 },
    ],
  },
];
