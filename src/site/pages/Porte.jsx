import { Link } from 'react-router-dom';
import { Seo } from '../../components/Seo';

function Lignes({ couleur = 'rgba(255,255,255,.07)' }) {
  // Fond de lignes obliques qui dérive lentement
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <svg className="porte-lignes absolute top-0 left-0 h-full" style={{ width: '200%' }} preserveAspectRatio="none" viewBox="0 0 2000 1000">
        {Array.from({ length: 60 }, (_, i) => (
          <line key={i} x1={i * 40} y1="0" x2={i * 40 - 400} y2="1000" stroke={couleur} strokeWidth="1.5" />
        ))}
      </svg>
    </div>
  );
}

function Porte({ to, univers, cote }) {
  const aris = univers === 'aris';
  return (
    <Link to={to}
      className={`group relative flex flex-col justify-between overflow-hidden ${aris ? 'bg-aris-violet text-white' : 'bg-ldj-rouge text-ldj-creme'}
        p-6 sm:p-8 lg:p-12 lg:rounded-[28px] min-h-0 flex-1 transition-[flex-grow] duration-700 ease-[cubic-bezier(.7,0,.2,1)] lg:hover:flex-[1.25] ${cote}`}
      aria-label={aris ? 'Entrer dans l’univers design — ARIS ID' : 'Entrer dans l’univers photo — LDJ Capsule'}>
      {aris
        ? <img src="/images/brand/motif-bandes-violet.svg" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-soft-light transition-transform duration-1000 group-hover:scale-110" />
        : <img src="/images/brand/ldj-symbole-rouge.svg" alt="" aria-hidden="true" className="absolute -right-16 -bottom-16 w-[55%] max-w-[420px] opacity-25 mix-blend-multiply brightness-50 transition-transform duration-700 group-hover:rotate-12" />}
      <div className="relative flex items-center justify-between">
        <span className="label">{aris ? 'Design' : 'Photographie'}</span>
        {aris
          ? <img src="/images/brand/aris-logo-blanc.svg" alt="" className="h-7 sm:h-9 w-auto opacity-90" />
          : <img src="/images/brand/ldj-logo-creme.svg" alt="" className="h-6 sm:h-7 w-auto opacity-90" />}
      </div>
      <div className="relative">
        <p className={aris ? 'h-xl' : 'n-xl'}>
          {aris ? 'Être reconnu.' : 'Être vu.'}
        </p>
        <span className="mt-4 sm:mt-6 inline-flex items-center gap-2 text-base sm:text-lg font-medium border-b border-current pb-1">
          Entrer <span className="transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}

export default function PortePage() {
  return (
    <div className="relative h-[100svh] min-h-[560px] bg-aris-encre text-white overflow-hidden flex flex-col">
      <Seo title="ARIS ID Studio — Design et photographie à Nice" description="Studio créatif à Nice : identités de marque et maquettes d’interface avec ARIS ID, séances photo portrait, mode street et événement avec LDJ Capsule." path="/" />
      <Lignes />

      {/* En-tête */}
      <header className="relative z-10 wrap flex items-center justify-between h-16 lg:h-20 shrink-0 anim-fondu" style={{ '--d': '1200ms' }}>
        <span className="label text-white/60 hidden sm:block">Studio créatif — Photographie</span>
        <img src="/images/brand/aris-logo-blanc.svg" alt="ARIS ID Studio" className="h-8 lg:h-9 w-auto sm:absolute sm:left-1/2 sm:-translate-x-1/2" />
        <nav className="flex gap-5 text-sm" aria-label="Liens">
          <Link to="/a-propos" className="link-u">À propos</Link>
          <Link to="/design/contact" className="link-u">Contact</Link>
        </nav>
      </header>

      <h1 className="sr-only">ARIS ID Studio — choisissez votre univers : design ou photographie</h1>

      {/* Mobile : deux moitiés plein écran, rideau horizontal */}
      <div className="lg:hidden relative flex-1 flex flex-col min-h-0">
        <Porte to="/design" univers="aris" cote="porte-haut" />
        <Porte to="/photo" univers="ldj" cote="porte-bas" />
        <div className="porte-ligne-h absolute left-0 right-0 top-1/2 h-[2px] -mt-px bg-white z-10" aria-hidden="true" />
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 label bg-white text-aris-encre px-3 py-1.5 rounded-full whitespace-nowrap anim-fondu" style={{ '--d': '1300ms' }}>
          Choisissez votre univers
        </span>
      </div>

      {/* Desktop : deux portes côte à côte */}
      <div className="hidden lg:flex relative z-10 flex-1 min-h-0 wrap pb-10 flex-col">
        <p className="label text-center text-white/60 mb-6 anim-fondu" style={{ '--d': '1300ms' }}>Choisissez votre univers</p>
        <div className="relative flex-1 flex gap-4 min-h-0">
          <Porte to="/design" univers="aris" cote="porte-g" />
          <Porte to="/photo" univers="ldj" cote="porte-d" />
          <div className="porte-ligne-v absolute top-0 bottom-0 left-1/2 w-[2px] -ml-px bg-white pointer-events-none" style={{ animation: 'rideau-y .7s cubic-bezier(.7,0,.2,1) both, fondu .4s ease 1.2s reverse forwards' }} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
