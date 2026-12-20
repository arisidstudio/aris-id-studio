import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { CONTACT, RESEAUX } from './data';

export function useUnivers() {
  const { pathname } = useLocation();
  if (pathname.startsWith('/photo')) return 'ldj';
  if (pathname === '/') return 'porte';
  return 'aris';
}

/* Remonte en haut à chaque changement de page */
function ScrollTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

const NAV_ARIS = [
  ['Projets', '/design/projets'],
  ['Services', '/design/services'],
  ['Méthode', '/design/services#methode'],
  ['À propos', '/a-propos'],
  ['Contact', '/design/contact'],
];
const NAV_LDJ = [
  ['Séries', '/photo/series'],
  ['Séances', '/photo/seances'],
  ['À propos', '/a-propos'],
];

function Switch({ univers }) {
  const base = 'px-3 py-1.5 rounded-full text-sm transition-colors';
  const ldj = univers === 'ldj';
  return (
    <div className={`flex items-center gap-1 rounded-full p-1 ${ldj ? 'bg-ldj-surface' : 'bg-aris-perle/70'}`} aria-label="Changer d'univers">
      <Link to="/design" className={`${base} ${!ldj ? 'bg-aris-encre text-white' : 'text-ldj-gris hover:text-ldj-creme'}`} aria-current={!ldj ? 'true' : undefined}>Design</Link>
      <Link to="/photo" className={`${base} ${ldj ? 'bg-ldj-rouge text-ldj-creme' : 'text-aris-gris hover:text-aris-encre'}`} aria-current={ldj ? 'true' : undefined}>Photo</Link>
    </div>
  );
}

function Burger({ open, onClick, light }) {
  return (
    <button type="button" onClick={onClick} aria-expanded={open} aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
      className={`lg:hidden relative w-11 h-11 flex items-center justify-center rounded-full ${light ? 'text-ldj-creme' : 'text-aris-encre'}`}>
      <span className={`absolute h-[2px] w-6 bg-current transition-transform duration-300 ${open ? 'rotate-45' : '-translate-y-[5px]'}`} />
      <span className={`absolute h-[2px] w-6 bg-current transition-transform duration-300 ${open ? '-rotate-45' : 'translate-y-[5px]'}`} />
    </button>
  );
}

function Header({ univers }) {
  const ldj = univers === 'ldj';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [open]);
  const nav = ldj ? NAV_LDJ : NAV_ARIS;
  const bg = ldj ? 'bg-ldj-fond text-ldj-creme' : `text-aris-encre ${scrolled || open ? 'bg-white/90 backdrop-blur-md' : 'bg-white'}`;
  const linkCls = ldj
    ? ({ isActive }) => `label link-u ${isActive ? 'text-ldj-rouge' : 'text-ldj-creme/80 hover:text-ldj-creme'}`
    : ({ isActive }) => `text-[15px] link-u ${isActive ? 'text-aris-violet' : 'text-aris-encre/80 hover:text-aris-encre'}`;
  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${bg} ${scrolled && !ldj ? 'shadow-[0_1px_0_rgba(0,0,0,.06)]' : ''}`}>
        <div className="wrap h-[72px] lg:h-[84px] flex items-center justify-between gap-6">
          <Link to={ldj ? '/photo' : '/design'} className="shrink-0" aria-label={ldj ? 'LDJ Capsule — accueil photo' : 'ARIS ID Studio — accueil design'}>
            {ldj
              ? <img src="/images/brand/ldj-logo-creme.svg" alt="LDJ Capsule" className="h-7 lg:h-8 w-auto" />
              : <img src="/images/brand/aris-logo.svg" alt="ARIS ID Studio" className="h-9 lg:h-10 w-auto" />}
          </Link>
          <nav className="hidden lg:flex items-center gap-8" aria-label="Navigation principale">
            {nav.map(([t, to]) => <NavLink key={to} to={to} end={to.includes('#')} className={linkCls}>{t}</NavLink>)}
          </nav>
          <div className="hidden lg:flex items-center gap-4">
            <Switch univers={univers} />
            <Link to={ldj ? '/photo/reserver' : '/design/contact'} className={`btn !py-3 !px-5 text-[15px] ${ldj ? 'bg-ldj-rouge text-ldj-creme' : 'bg-aris-violet text-white'}`}>
              {ldj ? 'Réserver une séance' : 'Démarrer un projet'} <span className="fl" aria-hidden="true">→</span>
            </Link>
          </div>
          <Burger open={open} onClick={() => setOpen((o) => !o)} light={ldj} />
        </div>
      </header>

      {/* Menu mobile */}
      <div className={`lg:hidden fixed inset-0 z-40 pt-[72px] transition-[opacity,visibility] duration-300 ${open ? 'opacity-100 visible' : 'opacity-0 invisible'} ${ldj ? 'bg-ldj-fond text-ldj-creme' : 'bg-white text-aris-encre'}`} aria-hidden={!open}>
        <div className="wrap h-full flex flex-col pb-8 pt-6 overflow-y-auto">
          <nav className="flex flex-col" aria-label="Menu mobile">
            {nav.map(([t, to], i) => (
              <Link key={to} to={to} tabIndex={open ? 0 : -1}
                className={`py-3 border-b ${ldj ? 'n-l border-ldj-surface' : 'h-l border-aris-perle'} transition-[transform,opacity] duration-500`}
                style={{ transitionDelay: open ? `${80 + i * 50}ms` : '0ms', transform: open ? 'none' : 'translateY(16px)', opacity: open ? 1 : 0 }}>
                {t}
              </Link>
            ))}
          </nav>
          <div className="mt-auto pt-10 flex flex-col gap-5">
            <Switch univers={univers} />
            <Link to={ldj ? '/photo/reserver' : '/design/contact'} tabIndex={open ? 0 : -1} className={`btn justify-center ${ldj ? 'bg-ldj-rouge text-ldj-creme' : 'bg-aris-violet text-white'}`}>
              {ldj ? 'Réserver une séance' : 'Démarrer un projet'} <span className="fl" aria-hidden="true">→</span>
            </Link>
            <a href={`mailto:${CONTACT.email}`} tabIndex={open ? 0 : -1} className={`text-sm ${ldj ? 'text-ldj-gris' : 'text-aris-gris'}`}>{CONTACT.email}</a>
          </div>
        </div>
      </div>
    </>
  );
}

export function Footer({ univers }) {
  const ldj = univers === 'ldj';
  const col = 'flex flex-col gap-3';
  const h = `label ${ldj ? 'text-ldj-gris' : 'text-aris-lilas/60'}`;
  const a = 'link-u w-fit';
  return (
    <footer className={ldj ? 'bg-black text-ldj-creme border-t border-ldj-surface' : 'bg-aris-prune text-white'}>
      <div className="wrap py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16 items-start">
          <div>
            <p className={ldj ? 'n-l' : 'h-l'}>
              Être vu.<br />Être reconnu.<br /><span className={ldj ? 'text-ldj-rouge' : 'text-aris-jaune'}>Être vous.</span>
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-[1fr_1fr_1.6fr] gap-10 text-[15px]">
            <div className={col}>
              <p className={h}>Design</p>
              <Link className={a} to="/design/projets">Projets</Link>
              <Link className={a} to="/design/services">Services</Link>
              <Link className={a} to="/design/contact">Contact</Link>
            </div>
            <div className={col}>
              <p className={h}>Photo</p>
              <Link className={a} to="/photo/series">Séries</Link>
              <Link className={a} to="/photo/seances">Séances</Link>
              <Link className={a} to="/photo/reserver">Réserver</Link>
            </div>
            <div className={`${col} col-span-2 sm:col-span-1`}>
              <p className={h}>Studio</p>
              <Link className={a} to="/a-propos">À propos</Link>
              <a className={`${a} break-all`} href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <span className="opacity-70">{CONTACT.ville}</span>
            </div>
            <div className="col-span-2 sm:col-span-3 flex flex-col sm:flex-row sm:flex-wrap gap-x-8 gap-y-3 pt-2">
              {RESEAUX.map(([t, href]) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" className={`${a} inline-flex items-center gap-1.5`}>{t} <span aria-hidden="true">↗</span><span className="sr-only">(nouvel onglet)</span></a>
              ))}
            </div>
          </div>
        </div>
        <div className={`mt-16 pt-6 border-t flex flex-col sm:flex-row gap-3 justify-between text-sm ${ldj ? 'border-ldj-surface text-ldj-gris' : 'border-white/15 text-white/60'}`}>
          <p>© {new Date().getFullYear()} ARIS ID Studio · LDJ Capsule</p>
          <Link to="/mentions-legales" className="link-u w-fit">Mentions légales & CGV</Link>
        </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  const univers = useUnivers();
  const ldj = univers === 'ldj';
  useEffect(() => {
    document.documentElement.style.background = ldj ? '#0B0B0B' : '#FFFFFF';
  }, [ldj]);
  if (univers === 'porte') return (<><ScrollTop /><Outlet /></>);
  return (
    <div className={ldj ? 'ldj bg-ldj-fond text-ldj-creme min-h-screen' : 'bg-white text-aris-encre min-h-screen'}>
      <ScrollTop />
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] btn bg-aris-jaune text-aris-encre">Aller au contenu</a>
      <Header univers={univers} />
      <main id="contenu" className="pt-[72px] lg:pt-[84px]">
        <Outlet />
      </main>
      <Footer univers={univers} />
    </div>
  );
}
