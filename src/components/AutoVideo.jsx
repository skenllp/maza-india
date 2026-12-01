import { useEffect, useRef } from 'react';

// Muted looping video that only plays while it is on screen.
export default function AutoVideo({ src, poster, label, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return;
    // Start downloading shortly before the clip scrolls into view (skipped on data saver).
    const loader = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        loader.disconnect();
        v.preload = 'auto';
        if (v.paused && v.readyState === 0) v.load();
      },
      { rootMargin: '600px 0px' }
    );
    if (!navigator.connection?.saveData) loader.observe(v);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 }
    );
    io.observe(v);
    return () => {
      loader.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    />
  );
}
