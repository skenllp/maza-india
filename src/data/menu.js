// MENU – items taken from the online ordering site (mazaindia.jakacloud.com),
// 30 Nov 2026. Sold-out items are left out.
// price: null hides the price (prices are shown on the ordering site instead).
// image: a file in public/images (optional).
// tag: optional small badge.

export const menu = [
  {
    category: 'Broasted',
    items: [
      { name: 'Broast Regular · 2 pcs', desc: 'Crispy, golden broasted chicken. Juicy inside.', price: null, image: 'images/wings-box.jpg', tag: 'Signature' },
      { name: 'Broast Regular · 4 pcs', desc: 'Our classic broast, perfect for two.', price: null, image: 'images/chicken-box.jpg' },
      { name: 'Broast Spicy · 2 pcs', desc: 'The same crunch with an extra kick of spice.', price: null, image: 'images/box-front.jpg' },
      { name: 'Broast Spicy · 4 pcs', desc: 'Spicy broasted chicken to share.', price: null },
      { name: 'Chicken Pop', desc: 'Bite-size crispy chicken pieces.', price: null, image: 'images/cool-wings.jpg' },
      { name: 'Chicken Strips · 6 pcs', desc: 'Boneless, crispy and made for dipping.', price: null },
      { name: 'Chicken Lollipop', desc: 'Crispy fried chicken lollipops.', price: null },
    ],
  },
  {
    category: 'Buckets & Combos',
    items: [
      { name: 'Combo Bucket · 8 broasted + 6 strips', desc: 'Eight pieces of broasted chicken and six strips in one bucket.', price: null, image: 'images/bucket.jpg', tag: 'Best value' },
      { name: 'Combo Bucket · 12 broasted + 12 strips', desc: 'The big one for parties and family gatherings.', price: null, tag: 'For groups' },
      { name: 'Broast Regular · 8 pcs', desc: 'A full box of broasted chicken for the table.', price: null, image: 'images/family-box.jpg' },
      { name: 'Broast Regular · 16 pcs', desc: 'Sixteen pieces for the whole family.', price: null },
      { name: 'Broast Spicy · 8 pcs', desc: 'Eight pieces of spicy broast.', price: null },
      { name: 'Broast Spicy · 16 pcs', desc: 'Sixteen pieces of spicy broast.', price: null },
    ],
  },
  {
    category: 'Burgers & Sandwiches',
    items: [
      { name: 'Maza Maple Burger', desc: 'Our house burger with crispy chicken.', price: null, image: 'images/burger.jpg', tag: 'House special' },
      { name: 'Crispy Burger Honey Mustard', desc: 'Crispy chicken with honey mustard.', price: null },
      { name: 'Zinger Burger', desc: 'A crispy, spicy chicken fillet burger.', price: null },
      { name: 'Veg Burger', desc: 'A vegetarian option for everyone at the table.', price: null },
      { name: 'Chicken Strips Sandwich', desc: 'Crispy chicken strips in a sandwich.', price: null },
      { name: 'Sandwich Nuggets · Regular', desc: 'Nuggets in a soft sandwich.', price: null },
      { name: 'Sandwich Nuggets · Spicy', desc: 'Spicy nuggets in a soft sandwich.', price: null },
    ],
  },
  {
    category: 'Sides',
    items: [
      { name: 'Chicky Fries', desc: 'Fries loaded with crispy chicken.', price: null, image: 'images/nuggets-fries.jpg' },
      { name: 'Cheesy Fries', desc: 'Fries with melted cheese.', price: null },
      { name: 'Waffle Fries', desc: 'Crunchy waffle-cut fries.', price: null },
      { name: 'Onion Rings', desc: 'Golden, crispy onion rings.', price: null },
      { name: 'French Fries · Spicy', desc: 'Fries with a spicy seasoning.', price: null },
      { name: 'French Fries · Small', desc: 'Hot, salted and crisp.', price: null },
      { name: 'Khubz (Arabic bread)', desc: 'One piece of soft Arabic bread.', price: null },
    ],
  },
  {
    category: 'Drinks',
    items: [
      { name: 'Mojito Green Apple', desc: 'Fresh and fizzy green apple mojito.', price: null },
      { name: 'Mojito Chilly Guava', desc: 'Sweet guava with a chilli kick.', price: null },
      { name: 'Green Mango Soda', desc: 'Tangy green mango soda.', price: null },
      { name: 'Chilly Soda', desc: 'A spicy Kerala-style soda.', price: null },
      { name: 'Mint Lime Soda', desc: 'Lime soda with fresh mint.', price: null },
      { name: 'Lime Soda', desc: 'Classic fresh lime soda.', price: null },
    ],
  },
];
