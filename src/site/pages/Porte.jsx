import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/Seo';

/* Fond rayé horizontal, comme sur la maquette */
const RAYURES = 'repeating-linear-gradient(180deg, rgba(255,255,255,.05) 0 1px, transparent 1px 20px)';

function Bande({ to, univers, className = '', delai = 0 }) {
  const aris = univers === 'aris';
  return (
    <Link to={to} className={`porte-bande group absolute flex flex-col justify-center ${aris ? 'items-end text-right' : 'items-start text-left'} ${className}`}
      style={{ animationDelay: `${delai}ms` }}
      aria-label={aris ? 'Entrer dans l’univers design — ARIS ID Studio' : 'Entrer dans l’univers photo — LDJ Capsule'}>
      <span className="absolute inset-0 transition-opacity duration-500" aria-hidden="true"
        style={{ background: aris
          ? 'linear-gradient(90deg, rgba(161,65,175,0) 0%, rgba(161,65,175,.35) 35%, #A141AF 75%)'
          : 'linear-gradient(270deg, rgba(224,37,27,0) 0%, rgba(224,37,27,.35) 40%, #D4271D 80%)' }} />
      <span className="absolute inset-0 opacity-70" style={{ background: RAYURES }} aria-hidden="true" />
      <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true"
        style={{ background: aris ? 'linear-gradient(90deg, transparent 20%, rgba(255,255,255,.08))' : 'linear-gradient(270deg, transparent 20%, rgba(255,255,255,.08))' }} />
      <span className={`relative flex flex-col px-6 sm:px-8 lg:px-12 py-6 lg:py-10 ${aris ? 'items-end' : 'items-start'}`}>
        <span className="label text-white/90 text-[11px]">{aris ? 'Design' : 'Photographie'}</span>
        {aris
          ? <img src="/images/brand/aris-logo-blanc.svg" alt="ARIS ID Studio" className="mt-3 h-12 sm:h-14 lg:h-[68px] w-auto" />
          : <img src="/images/brand/ldj-logo-creme.svg" alt="LDJ Capsule" className="mt-3 h-12 sm:h-14 lg:h-[84px] w-auto" />}
        <span className="mt-3 text-lg lg:text-xl text-white">{aris ? 'Être reconnu.' : 'Être vu.'}</span>
        <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-ldj-creme text-aris-encre px-5 py-2.5 text-[15px] font-medium transition-transform duration-300 group-hover:-translate-y-0.5">
          Entrer <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
        </span>
      </span>
    </Link>
  );
}

export default function PortePage() {
  // 1. Rideau (logo + ligne), puis 2. Deux portes
  const [etape, setEtape] = useState(1);
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(() => setEtape(2), reduce ? 0 : 2300);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative h-[100svh] min-h-[600px] bg-[#262626] text-white overflow-hidden">
      <Seo title="ARIS ID Studio — Design et photographie à Nice" description="Studio créatif à Nice : identités de marque et maquettes d’interface avec ARIS ID, séances photo portrait, mode street et événement avec LDJ Capsule." path="/" />
      <h1 className="sr-only">ARIS ID Studio — choisissez votre univers : design ou photographie</h1>

      {/* 1. Rideau */}
      <button type="button" onClick={() => setEtape(2)} aria-label="Passer l’introduction"
        className={`absolute inset-0 z-30 bg-[#262626] flex items-center justify-center transition-[opacity,visibility] duration-700 ${etape === 1 ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <span className="rideau-ligne-haut absolute left-1/2 -translate-x-1/2 bottom-1/2 mb-[72px] w-px h-[38vh]" style={{ background: 'linear-gradient(to top, #A141AF, rgba(161,65,175,0))' }} aria-hidden="true" />
        <span className="rideau-ligne-bas absolute left-1/2 -translate-x-1/2 top-1/2 mt-[72px] w-px h-[38vh]" style={{ background: 'linear-gradient(to bottom, #E0251B, rgba(224,37,27,0))' }} aria-hidden="true" />
        <span className="flex flex-col items-center">
          <img src="/images/brand/aris-logo-blanc-violet.svg" alt="" className="h-16 sm:h-24 w-auto anim-monte" style={{ '--d': '500ms' }} />
          <span className="label text-white/60 mt-5 text-[11px] anim-fondu" style={{ '--d': '900ms' }}>Design &amp; photographie, Nice</span>
        </span>
      </button>

      {/* 2. Deux portes */}
      <div className={`absolute inset-0 flex flex-col ${etape === 2 ? 'porte-on' : ''}`}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: RAYURES }} aria-hidden="true" />
        <header className="relative z-10 wrap flex items-center justify-between h-20 lg:h-24 shrink-0 porte-fade" style={{ animationDelay: '200ms' }}>
          <img src="/images/brand/aris-logo-blanc-violet.svg" alt="ARIS ID Studio" className="h-9 lg:h-10 w-auto" />
          <nav className="flex gap-6 lg:gap-8 text-[15px]" aria-label="Liens">
            <Link to="/a-propos" className="link-u">À propos</Link>
            <Link to="/design/contact" className="link-u">Contact</Link>
          </nav>
        </header>

        <div className="relative flex-1 min-h-0">
          {/* Desktop : bandes décalées, comme la maquette */}
          <Bande to="/design" univers="aris" delai={250}
            className="left-0 right-0 top-[3%] h-[46%] lg:left-[6%] lg:right-[4.5%] lg:top-[3%] lg:h-[42%]" />
          <Bande to="/photo" univers="ldj" delai={450}
            className="left-0 right-0 top-[51%] h-[46%] lg:left-[4.5%] lg:right-[4.5%] lg:top-[50%] lg:h-[44%]" />
        </div>

        <footer className="relative z-10 wrap shrink-0 pb-5 lg:pb-6 porte-fade" style={{ animationDelay: '600ms' }}>
          <div className="border-t border-white/40 pt-4 flex justify-between gap-4 label text-[10px] sm:text-[11px] text-white/60">
            <span>Studio créatif, photographie</span><span>Choisissez votre univers</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
