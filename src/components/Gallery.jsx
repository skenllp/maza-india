import Reveal from './Reveal.jsx';
import { srcSet } from '../img.js';

const photos = [
  { src: 'images/nuggets-fries.jpg', alt: 'Crispy bites with fries and MAZA dips', wide: true },
  { src: 'images/in-store.jpg', alt: 'A MAZA box of fried chicken at the restaurant' },
  { src: 'images/cool-wings.jpg', alt: 'Cool Wings in a MAZA box' },
  { src: 'images/family-box.jpg', alt: 'An open MAZA family box', wide: true },
  { src: 'images/bucket.jpg', alt: 'A MAZA bucket of fried chicken' },
  { src: 'images/box-front.jpg', alt: 'MAZA chicken box' },
];

export default function Gallery() {
  return (
    <section className="section section--tight">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">Fresh from the fryer</p>
          <h2 className="h2">Made to be shared</h2>
        </Reveal>
        <div className="gallery">
          {photos.map((p, i) => (
            <Reveal key={p.src} delay={i * 0.06} className={`gallery__item ${p.wide ? 'gallery__item--wide' : ''}`}>
              <img src={p.src} srcSet={srcSet(p.src)} sizes="(max-width: 720px) 50vw, 600px" alt={p.alt} loading="lazy" decoding="async" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
