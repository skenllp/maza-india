import Reveal from './Reveal.jsx';

const photos = [
  { src: 'images/menu/combo-bucket-8.webp', alt: 'MAZA combo bucket with fries, coleslaw and Pepsi', wide: true },
  { src: 'images/menu/chicken-lollipop.webp', alt: 'A box of chicken lollipops' },
  { src: 'images/menu/kids-meal.webp', alt: 'MAZA kids meal box with fries and chicken pop' },
  { src: 'images/menu/chicky-fries.webp', alt: 'Fries loaded with crispy chicken and sauces' },
  { src: 'images/menu/mojito-chilly-guava.webp', alt: 'A glass of chilly guava mojito' },
  { src: 'images/menu/maple-burger.webp', alt: 'Maza Maple Burger', wide: true },
];

export default function Gallery() {
  return (
    <section className="section section--tight section--soft">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">Fresh from the fryer</p>
          <h2 className="h2">Made to be shared</h2>
        </Reveal>
        <div className="gallery">
          {photos.map((p, i) => (
            <Reveal key={p.src} delay={i * 0.06} className={`gallery__item ${p.wide ? 'gallery__item--wide' : ''}`}>
              <img src={p.src} width="800" height="800" alt={p.alt} loading="lazy" decoding="async" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
