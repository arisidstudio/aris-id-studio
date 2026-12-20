import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../../components/Seo';
import { Reveal, Btn, Arc } from '../../ui';
import { SERIES, SERIES_RUBAN } from '../../data';
import { AppelLdj, BlocOffre } from './commun';

const reduit = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Progression (0 → 1) d'une section dans l'écran */
function useProgression(ref) {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf;
    const calc = () => {
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      setP(total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0);
    };
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(calc); };
    calc(); window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
  return p;
}

function Hero() {
  const [y, setY] = useState(0);
  useEffect(() => {
    if (reduit()) return;
    const on = () => setY(Math.min(window.scrollY, 900));
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const pos = 'object-cover object-[70%_top] lg:object-center';
  const calque = 'absolute left-0 right-0 bottom-0 top-[22%] lg:top-0 w-full h-[78%] lg:h-full';
  return (
    <section className="relative">
      <div className="relative h-[80svh] min-h-[520px] lg:h-[calc(100svh-84px)] overflow-hidden bg-[#A21410]">
        <img src="/images/site/ldj-hero-fond.webp" alt="" aria-hidden="true" className={`${calque} ${pos} anim-fondu`} style={{ transform: `translateY(${y * 0.15}px)` }} fetchPriority="high" />
        <div className="absolute inset-x-0 top-0 h-[30%] lg:hidden bg-gradient-to-b from-[#A21410] to-transparent" style={{ top: '20%' }} aria-hidden="true" />
        {/* Le titre passe derrière la silhouette */}
        <h1 className="absolute left-[var(--pad)] top-[5%] lg:top-[10%] n-xxl text-ldj-creme !text-[clamp(84px,16vw,260px)] select-none anim-monte" style={{ '--d': '200ms', transform: `translateY(${y * 0.35}px)` }}>
          Être<br className="hidden lg:block" /> vu.
        </h1>
        <img src="/images/site/ldj-hero-silhouette.webp" alt="Lutécia Rustico, photographe, appareil photo à la main" className={`${calque} ${pos} anim-monte`} style={{ '--d': '350ms', transform: `translateY(${y * 0.15}px)` }} />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ldj-fond to-transparent" aria-hidden="true" />
      </div>
      <div className="wrap relative -mt-28 lg:-mt-48 pb-16 lg:pb-24 grid lg:grid-cols-2 gap-8">
        <div className="lg:max-w-[460px]">
          <p className="label text-ldj-creme/70 anim-monte" style={{ '--d': '500ms' }}>Photographie, un studio ARIS ID</p>
          <p className="lead mt-5 anim-monte" style={{ '--d': '600ms' }}>Je photographie des personnes, des rues et des soirées. Des images vraies, avec de l'attitude.</p>
          <div className="mt-8 flex flex-wrap gap-3 anim-monte" style={{ '--d': '700ms' }}>
            <Btn to="/photo/reserver" tone="rouge">Réserver une séance</Btn>
            <Btn to="/photo/series" tone="contour">Voir les séries</Btn>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Obturateur lié au scroll : le diaphragme s'ouvre sur un défilé de photos */
const DEFILE = ['epiphanie-1', 'tchacksy-1', 'ilona-1', 'ahmed-1', 'ellyn-1', 'noel-a-nice-1', 'lilian-1', 'lutecia-1', 'repas-de-noel-1'].map((n) => `/images/ldj/${n}.webp`);
function Capsule() {
  const ref = useRef(null);
  const p = useProgression(ref);
  const o = reduit() ? 1 : Math.min(1, p * 1.6);          // ouverture
  const r = 6 + o * 94;                                     // rayon du trou (sur 100)
  const rot = o * 120;
  const pts = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i + (rot * Math.PI) / 180;
    return [50 + Math.cos(a) * r * 0.5, 50 + Math.sin(a) * r * 0.5];
  });
  const texteVisible = p > 0.45;
  const [img, setImg] = useState(0);
  const ouvert = o > 0.15;
  useEffect(() => {
    if (!ouvert || reduit()) return;
    const t = setInterval(() => setImg((v) => (v + 1) % DEFILE.length), 1300);
    return () => clearInterval(t);
  }, [ouvert]);
  return (
    <section ref={ref} className="relative h-[220vh]">
      <div className="sticky top-[72px] lg:top-[84px] h-[calc(100svh-72px)] lg:h-[calc(100svh-84px)] overflow-hidden flex items-center">
        <div className="wrap grid lg:grid-cols-2 gap-10 lg:gap-16 items-center w-full">
          <div className="relative aspect-square w-full max-w-[min(520px,52svh)] mx-auto">
            <div className="absolute inset-0 rounded-full overflow-hidden" role="img" aria-label="Défilé de photos des séries LDJ Capsule">
              {DEFILE.map((src, i) => (
                <img key={src} src={src} alt="" className={`absolute inset-0 w-full h-full object-cover transition-[opacity,transform] duration-700 ${i === img ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}`} />
              ))}
            </div>
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" aria-hidden="true">
              <defs>
                <mask id="trou">
                  <rect width="100" height="100" fill="white" />
                  <polygon points={pts.map((q) => q.join(',')).join(' ')} fill="black" />
                </mask>
              </defs>
              <circle cx="50" cy="50" r="50" fill="#1A1717" mask="url(#trou)" />
              {pts.map(([x, yy], i) => {
                const a = Math.atan2(yy - 50, x - 50) + Math.PI / 2.4;
                return <line key={i} x1={x} y1={yy} x2={x + Math.cos(a) * 60} y2={yy + Math.sin(a) * 60} stroke="#0B0B0B" strokeWidth=".6" clipPath="url(#cercle)" />;
              })}
              <clipPath id="cercle"><circle cx="50" cy="50" r="50" /></clipPath>
              <circle cx="50" cy="50" r="49.5" fill="none" stroke="#2a2626" strokeWidth="1" />
            </svg>
            <span className={`absolute top-[6%] right-[6%] w-3 h-3 rounded-full bg-ldj-rouge ${o >= 1 ? 'rec' : 'opacity-30'}`} aria-hidden="true" />
          </div>
          <div className={`transition-[opacity,transform] duration-700 ${texteVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <p className="n-l !text-[clamp(32px,4.2vw,64px)] !leading-[1]">Une capsule garde un instant intact.</p>
            <p className="lead mt-6 text-ldj-creme/80 max-w-[40ch]">Chaque séance en est une : un moment, une lumière, une attitude, gardés pour longtemps.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Le viseur : suit la souris sur ordinateur, tourne tout seul sur mobile */
const MODES = [
  { id: 'portrait', nom: 'Portrait', src: '/images/ldj/ahmed-1.webp' },
  { id: 'street', nom: 'Street', src: '/images/ldj/ellyn-1.webp' },
  { id: 'evenement', nom: 'Événement', src: '/images/ldj/noel-a-nice-1.webp' },
];
function Viseur() {
  const zone = useRef(null);
  const [m, setM] = useState(0);
  const [pt, setPt] = useState({ x: 50, y: 50 });
  const [souris, setSouris] = useState(false);
  useEffect(() => {
    if (souris) return;
    const t = setInterval(() => setM((v) => (v + 1) % MODES.length), 2600);
    return () => clearInterval(t);
  }, [souris]);
  useEffect(() => {
    if (souris) return;
    const cibles = [{ x: 30, y: 40 }, { x: 62, y: 55 }, { x: 45, y: 35 }];
    setPt(cibles[m]);
  }, [m, souris]);
  const move = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = zone.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    setSouris(true); setPt({ x, y }); setM(Math.min(2, Math.floor(x / 33.34)));
  };
  const masque = `radial-gradient(circle clamp(90px, 16vw, 200px) at ${pt.x}% ${pt.y}%, #000 98%, transparent 100%)`;
  return (
    <section className="py-24 lg:py-32">
      <div className="wrap">
        <div className="flex gap-2 mb-6" role="tablist" aria-label="Types de séance">
          {MODES.map((x, i) => (
            <button key={x.id} type="button" role="tab" aria-selected={m === i} onClick={() => { setSouris(true); setM(i); setPt({ x: 50, y: 45 }); }}
              className={`label px-4 py-2 rounded-full border transition-colors ${m === i ? 'bg-ldj-rouge border-ldj-rouge' : 'border-ldj-surface text-ldj-gris hover:text-ldj-creme'}`}>{x.nom}</button>
          ))}
        </div>
        <div ref={zone} onPointerMove={move} onPointerLeave={() => setSouris(false)} className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/8] overflow-hidden rounded-[6px] bg-ldj-surface cursor-crosshair">
          {MODES.map((x, i) => (
            <div key={x.id} className={`absolute inset-0 transition-opacity duration-700 ${m === i ? 'opacity-100' : 'opacity-0'}`} aria-hidden={m !== i}>
              <img src={x.src} alt="" className="absolute inset-0 w-full h-full object-cover grayscale brightness-[.35] blur-[2px] scale-105" />
              <img src={x.src} alt={`Exemple de séance ${x.nom.toLowerCase()}`} className="absolute inset-0 w-full h-full object-cover transition-[mask-position] duration-300"
                style={{ WebkitMaskImage: masque, maskImage: masque }} />
            </div>
          ))}
          {/* Repères du viseur */}
          <div className="absolute inset-4 sm:inset-6 pointer-events-none" aria-hidden="true">
            {['top-0 left-0 border-t-2 border-l-2', 'top-0 right-0 border-t-2 border-r-2', 'bottom-0 left-0 border-b-2 border-l-2', 'bottom-0 right-0 border-b-2 border-r-2'].map((c) => <span key={c} className={`absolute w-8 h-8 border-ldj-creme/80 ${c}`} />)}
            <span className="absolute top-3 left-1/2 -translate-x-1/2 label text-[11px] text-ldj-creme/80 whitespace-nowrap">
              F/2.8 &nbsp; 1/250 &nbsp; ISO 400 &nbsp; <span className="text-ldj-rouge"><span className="rec">●</span>REC</span>
            </span>
            <span className="absolute bottom-3 left-1/2 -translate-x-1/2 n-l !text-[clamp(36px,6vw,88px)] text-ldj-creme">{MODES[m].nom}</span>
          </div>
          <span className="hidden lg:block absolute bottom-8 right-16 label text-[11px] text-ldj-creme/60 pointer-events-none">◦ Passez la souris pour révéler</span>
        </div>
      </div>
    </section>
  );
}

function Dernieres() {
  const liste = SERIES_RUBAN.map((slug) => SERIES.find((s) => s.slug === slug));
  return (
    <section className="bg-ldj-surface pt-20 lg:pt-28 overflow-hidden">
      <div className="wrap flex items-end justify-between gap-6 mb-6 lg:mb-10">
        <Reveal as="h2" className="n-l">Dernières séries</Reveal>
      </div>
      <Arc items={liste} carte={{ w: 250, h: 330 }} carteMobile={{ w: 150, h: 200 }}
        bas={<Link to="/photo/series" className="btn bg-ldj-rouge text-ldj-creme !py-3 !px-6 text-[15px] shadow-[0_10px_30px_-10px_rgba(0,0,0,.8)]">Toutes les séries <span className="fl" aria-hidden="true">→</span></Link>}
        renderCarte={(s, dup) => (
        <Link to={`/photo/series/${s.slug}`} tabIndex={dup ? -1 : undefined} draggable="false" className="arc-cadre relative block w-full h-full rounded-[4px] overflow-hidden bg-ldj-fond">
          <img src={s.couverture} alt={dup ? '' : `${s.nom} — série ${s.type.toLowerCase()}`} draggable="false" className="w-full h-full object-cover pointer-events-none" />
          <span className="arc-nom absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/75 to-transparent">
            <span className="block n-l !text-[clamp(20px,2.2vw,30px)]">{s.nom}</span>
            <span className="block label !text-[10px] text-ldj-creme/75 mt-1">{s.lieu} · {s.annee} · {s.type}</span>
          </span>
        </Link>
      )} />
    </section>
  );
}

function Passerelle() {
  return (
    <section className="bg-white text-aris-encre">
      <Link to="/design" className="group wrap py-20 lg:py-24 grid md:grid-cols-[1fr_auto] items-center gap-8">
        <div>
          <p className="label text-aris-violet">ARIS ID, le design du studio</p>
          <p className="h-l mt-4">Vos images sont prêtes. Et votre marque ?</p>
        </div>
        <span className="btn bg-aris-violet text-white w-fit">Découvrir ARIS ID <span className="fl" aria-hidden="true">→</span></span>
      </Link>
    </section>
  );
}

export default function AccueilLdj() {
  return (
    <>
      <Seo title="LDJ Capsule — Photographe portrait, mode street et événement à Nice" description="LDJ Capsule, le studio photo d’ARIS ID à Nice : séances portrait, mode street et événement. Des images vraies, avec de l’attitude." path="/photo" image="/og/ldj.jpg" />
      <Hero />
      <BlocOffre compact />
      <Capsule />
      <Viseur />
      <Dernieres />
      <Passerelle />
      <AppelLdj />
    </>
  );
}
