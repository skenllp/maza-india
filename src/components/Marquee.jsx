const words = ['Crispy', 'Golden', 'Juicy', 'Made fresh', 'Shared best', 'Taste the MAZA'];

export default function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[...row, ...row].map((w, i) => (
          <span key={i}>
            {w} <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}
