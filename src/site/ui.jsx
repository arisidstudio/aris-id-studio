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

/* Carrousel courbe (inspiré de fourstripes.com.au) : les cartes sont posées sur
   l'intérieur d'un cylindre. Défile tout seul, pause au survol, glisser au doigt,
   boutons Précédent / Suivant et tirets de progression. */
export function Carrousel({ items, renderCarte, ton = 'aris', autoplay = 4500, bas = null }) {
  const N = items.length;
  const zone = useRef(null);
  const refs = useRef([]);
  const st = useRef({ pos: 0, cible: 0, drag: false, x0: 0, p0: 0, moved: false, hover: false, last: 0 });
  const [actif, setActif] = useState(0);
  const [dim, setDim] = useState({ w: 420, gap: 32 });

  useEffect(() => {
    const calc = () => {
      const vw = zone.current ? zone.current.clientWidth : window.innerWidth;
      const k = ton === 'aris' ? 0.3 : 0.24;
      setDim(vw < 768 ? { w: Math.round(vw * (ton === 'aris' ? 0.74 : 0.62)), gap: 16 } : { w: Math.round(Math.min(ton === 'aris' ? 560 : 420, vw * k)), gap: 36 });
    };
    calc(); window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, [ton]);

  useEffect(() => {
    let raf;
    const tick = () => {
      const s = st.current;
      if (!s.drag) s.pos += (s.cible - s.pos) * 0.09;
      const pas = dim.w + dim.gap;
      refs.current.forEach((el, i) => {
        if (!el) return;
        let d = ((i - s.pos) % N + N) % N;
        if (d > N / 2) d -= N;
        const a = Math.max(-2.6, Math.min(2.6, d));
        const x = a * pas * 0.98 + (d - a) * pas;
        const z = Math.abs(a) * Math.abs(a) * 38;
        const rot = -a * 16;
        el.style.transform = `translateX(${x}px) translateZ(${z}px) rotateY(${rot}deg)`;
        el.style.opacity = Math.abs(d) > 2.6 ? '0' : '1';
        el.style.zIndex = String(100 - Math.round(Math.abs(d) * 10));
        el.style.pointerEvents = Math.abs(d) > 2.4 ? 'none' : 'auto';
      });
      const i = ((Math.round(s.pos) % N) + N) % N;
      setActif((v) => (v === i ? v : i));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [dim, N]);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !autoplay) return;
    const t = setInterval(() => { const s = st.current; if (!s.hover && !s.drag) s.cible = Math.round(s.cible) + 1; }, autoplay);
    return () => clearInterval(t);
  }, [autoplay]);

  const aller = (k) => { const s = st.current; s.cible = Math.round(s.cible) + k; };
  const versIndex = (i) => { const s = st.current; const c = ((Math.round(s.cible) % N) + N) % N; let d = i - c; if (d > N / 2) d -= N; if (d < -N / 2) d += N; s.cible = Math.round(s.cible) + d; };
  const down = (e) => { const s = st.current; s.drag = true; s.moved = false; s.x0 = e.clientX; s.p0 = s.pos; };
  const move = (e) => { const s = st.current; if (!s.drag) return; const dx = e.clientX - s.x0; if (Math.abs(dx) > 5) s.moved = true; s.pos = s.p0 - dx / (dim.w + dim.gap); };
  const up = () => { const s = st.current; if (!s.drag) return; s.drag = false; s.cible = Math.round(s.pos); };

  const btn = ton === 'aris' ? 'bg-aris-jaune text-aris-encre' : 'bg-ldj-rouge text-ldj-creme';
  const tiret = ton === 'aris' ? 'bg-aris-jaune' : 'bg-ldj-rouge';
  const hMax = ton === 'aris' ? dim.w * 0.62 + 90 : dim.w * 1.25 + 90;
  return (
    <div>
      <div ref={zone} className="carrousel relative select-none touch-pan-y cursor-grab active:cursor-grabbing"
        style={{ height: hMax + 60, perspective: '1400px', perspectiveOrigin: '50% 40%' }}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up} onPointerCancel={up}
        onClickCapture={(e) => { if (st.current.moved) { e.preventDefault(); e.stopPropagation(); } }}
        onMouseEnter={() => { st.current.hover = true; }} onMouseLeave={() => { st.current.hover = false; }}
        role="region" aria-roledescription="carrousel" aria-label={ton === 'aris' ? 'Projets' : 'Séries'}>
        <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
          {items.map((it, i) => (
            <div key={i} ref={(el) => { refs.current[i] = el; }} className="carrousel-carte absolute top-[30px]"
              style={{ width: dim.w, left: `calc(50% - ${dim.w / 2}px)`, transformStyle: 'preserve-3d', willChange: 'transform' }}
              aria-hidden={i !== actif ? undefined : undefined}>
              {renderCarte(it, i === actif)}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center gap-3 sm:gap-7 mt-2 px-4">
        <button type="button" onClick={() => aller(-1)} className={`btn !py-2.5 !px-4 sm:!py-3 sm:!px-6 shrink-0 ${btn}`} aria-label="Précédent">Préc.</button>
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0" role="tablist" aria-label="Choisir une carte">
          {items.map((_, i) => (
            <button key={i} type="button" role="tab" aria-selected={i === actif} aria-label={`Carte ${i + 1}`} onClick={() => versIndex(i)}
              className={`h-[3px] rounded-full transition-all duration-500 ${i === actif ? `w-6 sm:w-10 ${tiret}` : `w-3 sm:w-6 ${ton === 'aris' ? 'bg-white/25' : 'bg-ldj-creme/25'} hover:bg-white/50`}`} />
          ))}
        </div>
        <button type="button" onClick={() => aller(1)} className={`btn !py-2.5 !px-4 sm:!py-3 sm:!px-6 shrink-0 ${btn}`} aria-label="Suivant">Suiv.</button>
      </div>
      {bas && <div className="flex justify-center mt-8">{bas}</div>}
    </div>
  );
}
