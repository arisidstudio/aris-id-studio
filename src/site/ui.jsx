import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

/* Apparition douce quand l'élément entre à l'écran */
export function useInView(options = { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') { setInView(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, options);
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView];
}

export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'is-in' : ''} ${className}`} style={{ '--d': `${delay}ms`, ...rest.style }} {...rest}>
      {children}
    </Tag>
  );
}

/* Bouton / lien en pilule */
export function Btn({ to, href, children, tone = 'violet', className = '', ...rest }) {
  const tones = {
    violet: 'bg-aris-violet text-white',
    encre: 'bg-aris-encre text-white',
    blanc: 'bg-white text-aris-encre',
    rouge: 'bg-ldj-rouge text-ldj-creme',
    creme: 'bg-ldj-creme text-ldj-fond',
    jaune: 'bg-aris-jaune text-aris-encre',
    contour: 'border border-current',
  };
  const cls = `btn ${tones[tone] ?? ''} ${className}`;
  const inner = <>{children} <span className="fl" aria-hidden="true">→</span></>;
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{inner}</a>;
  return <button className={cls} {...rest}>{inner}</button>;
}

/* Ruban qui défile tout seul, en boucle. Se met en pause au toucher et se fait glisser. */
export function Marquee({ children, speed = 40, gap = 16, className = '', reverse = false }) {
  const wrap = useRef(null);
  const track = useRef(null);
  const st = useRef({ x: 0, drag: false, startX: 0, startOffset: 0, last: 0, paused: 0, half: 0 });
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf;
    const measure = () => { st.current.half = track.current ? track.current.scrollWidth / 2 : 0; };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track.current);
    const tick = (t) => {
      const s = st.current;
      const dt = s.last ? Math.min(64, t - s.last) : 16;
      s.last = t;
      if (!s.drag && t > s.paused && !reduce) s.x -= (reverse ? -1 : 1) * speed * dt / 1000;
      if (s.half) { if (s.x <= -s.half) s.x += s.half; if (s.x > 0) s.x -= s.half; }
      if (track.current) track.current.style.transform = `translate3d(${s.x}px,0,0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [speed, reverse]);
  const down = (e) => { const s = st.current; s.drag = true; s.moved = false; s.startX = e.clientX; s.startOffset = s.x; };
  const move = (e) => { const s = st.current; if (!s.drag) return; const dx = e.clientX - s.startX; if (Math.abs(dx) > 4) s.moved = true; s.x = s.startOffset + dx; };
  const up = () => { const s = st.current; s.drag = false; s.paused = performance.now() + 1500; };
  const click = (e) => { if (st.current.moved) { e.preventDefault(); e.stopPropagation(); } };
  return (
    <div ref={wrap} className={`marquee ${className}`} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up} onPointerCancel={up} onClickCapture={click}
      onMouseEnter={() => { st.current.paused = Infinity; }} onMouseLeave={() => { st.current.paused = performance.now() + 300; }}>
      <div ref={track} className="marquee-track" style={{ gap }}>
        {children}
        <div aria-hidden="true" style={{ display: 'contents' }}>{children}</div>
      </div>
    </div>
  );
}

export const Fleche = () => <span aria-hidden="true">→</span>;
