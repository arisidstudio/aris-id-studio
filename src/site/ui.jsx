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

/* Ruban en arc : les cartes tournent sur un grand cercle, en continu.
   Pause au survol ou au toucher, et on peut le faire tourner au doigt. */
export function Arc({ items, renderCarte, carte = { w: 260, h: 340 }, carteMobile = { w: 150, h: 200 }, vitesse = 3.2, className = '', bas = null }) {
  const zone = useRef(null);
  const refs = useRef([]);
  const st = useRef({ off: 0, drag: false, x0: 0, off0: 0, last: 0, pause: 0, moved: false });
  const [dim, setDim] = useState({ ...carte, R: 1400, H: 760 });
  // Répète la liste pour que l'arc soit toujours plein
  const rep = Math.max(1, Math.ceil(14 / items.length));
  const liste = Array.from({ length: rep }, () => items).flat();

  useEffect(() => {
    const calc = () => {
      const vw = zone.current ? zone.current.clientWidth : window.innerWidth;
      const c = vw < 768 ? carteMobile : carte;
      const R = Math.max(vw < 768 ? 620 : 1000, vw * (vw < 768 ? 1.7 : 1.0));
      setDim({ ...c, R, H: c.h + (vw < 768 ? 150 : 300) });
    };
    calc();
    window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pas = (dim.w + 18) / dim.R;                 // angle entre deux cartes
    const total = pas * liste.length;
    let raf;
    const tick = (t) => {
      const s = st.current;
      const dt = s.last ? Math.min(64, t - s.last) : 16;
      s.last = t;
      if (!s.drag && t > s.pause && !reduce) s.off -= (vitesse * Math.PI / 180) * dt / 1000;
      refs.current.forEach((el, i) => {
        if (!el) return;
        let a = ((i * pas + s.off) % total + total) % total;
        if (a > total / 2) a -= total;
        const deg = a * 180 / Math.PI;
        const loin = Math.abs(deg);
        el.style.transform = `translateX(-50%) rotate(${deg}deg)`;
        el.style.opacity = loin > 62 ? '0' : '1';
        el.style.visibility = loin > 70 ? 'hidden' : 'visible';
        el.dataset.centre = loin < (pas * 90 / Math.PI) ? '1' : '0';
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [dim, liste.length, vitesse]);

  const down = (e) => { const s = st.current; s.drag = true; s.moved = false; s.x0 = e.clientX; s.off0 = s.off; };
  const move = (e) => { const s = st.current; if (!s.drag) return; const dx = e.clientX - s.x0; if (Math.abs(dx) > 4) s.moved = true; s.off = s.off0 + dx / dim.R; };
  const up = () => { const s = st.current; s.drag = false; s.pause = performance.now() + 1500; };

  return (
    <div ref={zone} className={`marquee arc-zone relative ${className}`} style={{ height: dim.H }}
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up} onPointerCancel={up}
      onClickCapture={(e) => { if (st.current.moved) { e.preventDefault(); e.stopPropagation(); } }}
      onMouseEnter={() => { st.current.pause = Infinity; }} onMouseLeave={() => { st.current.pause = performance.now() + 300; }}>
      {/* Grand cercle sombre sous l'arc */}
      <div className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/25 pointer-events-none" aria-hidden="true"
        style={{ width: dim.R * 2, height: dim.R * 2, top: dim.h * 0.55 }} />
      {liste.map((it, i) => (
        <div key={i} ref={(el) => { refs.current[i] = el; }} className="arc-carte absolute left-1/2 top-[8%]"
          style={{ width: dim.w, height: dim.h, transformOrigin: `50% ${dim.R}px` }} aria-hidden={i >= items.length ? 'true' : undefined}>
          {renderCarte(it, i >= items.length)}
        </div>
      ))}
      {bas && <div className="absolute left-1/2 -translate-x-1/2 bottom-[9%] z-10">{bas}</div>}
    </div>
  );
}
