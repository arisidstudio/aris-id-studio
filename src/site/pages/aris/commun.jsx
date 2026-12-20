import { Link } from 'react-router-dom';
import { Reveal, Btn } from '../../ui';

/* Visuel de projet : image, ou aplat de couleur avec le nom en attendant les images */
export function Visuel({ v, alt = '', className = '', fit = 'cover', sizes, eager = false }) {
  if (v.texte) {
    return (
      <div className={`flex items-center justify-center ${className}`} style={{ background: v.fond, color: v.encre }} role="img" aria-label={alt || v.texte}>
        <span className="font-display italic font-medium text-[clamp(28px,4vw,56px)] tracking-tight text-center px-6 leading-none">{v.texte}</span>
      </div>
    );
  }
  return (
    <div className={`overflow-hidden ${className}`} style={{ background: v.fond }}>
      <img src={v.src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" sizes={sizes} draggable="false"
        className={`w-full h-full ${v.fit === 'contain' || fit === 'contain' ? 'object-contain p-[8%]' : 'object-cover'}`} />
    </div>
  );
}

export function CarteProjet({ p, className = '' }) {
  return (
    <Link to={`/design/projets/${p.slug}`} className={`group block ${className}`} draggable="false">
      <div className="rounded-[20px] overflow-hidden aspect-[4/5] relative">
        <Visuel v={p.couverture} alt={`${p.nom} — ${p.etiquette}`} fit={p.couverture.fond === '#FFFFFF' ? 'contain' : 'cover'}
          className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.04]" />
        <span className="absolute top-4 left-4 label bg-white/90 text-aris-encre px-2.5 py-1 rounded-full text-[11px]">{p.etiquette}</span>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="font-display font-semibold text-2xl tracking-tight">{p.nom}</h3>
        <span className="text-aris-violet transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
      </div>
      <p className="text-aris-gris text-[15px] mt-1">{p.sousTitre}</p>
    </Link>
  );
}

export function AppelFinal({ titre = <>Votre marque mérite <br className="hidden sm:block" />d'être reconnue.</>, bouton = 'Démarrer un projet', to = '/design/contact' }) {
  return (
    <section className="relative overflow-hidden bg-aris-violet text-white">
      <img src="/images/brand/motif-id-blanc.svg" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-[.08] pointer-events-none" />
      <div className="wrap relative py-24 lg:py-36 flex flex-col items-start gap-10">
        <Reveal as="h2" className="h-xl max-w-[14ch]">{titre}</Reveal>
        <Reveal delay={120}><Btn to={to} tone="jaune">{bouton}</Btn></Reveal>
      </div>
    </section>
  );
}

export function Kicker({ children, className = '' }) {
  return <p className={`label text-aris-violet ${className}`}>{children}</p>;
}

/* Ordinateur portable dessiné en CSS, avec une capture à l'écran */
export function Portable({ src, alt, className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <div className="relative mx-auto w-[86%] rounded-t-[14px] bg-[#1b1b1d] p-[2.2%] pb-[2.6%] shadow-[0_20px_40px_-20px_rgba(0,0,0,.5)]">
        <div className="absolute top-[1%] left-1/2 -translate-x-1/2 w-[1.2%] aspect-square rounded-full bg-[#333]" aria-hidden="true" />
        <div className="aspect-[16/10] overflow-hidden rounded-[3px] bg-white">
          <img src={src} alt={alt} loading="lazy" className="w-full h-full object-cover object-top" />
        </div>
      </div>
      <div className="relative h-[clamp(8px,1.6vw,16px)] rounded-b-[18px] bg-gradient-to-b from-[#d9d9dc] to-[#9d9da2]" aria-hidden="true">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[14%] h-[45%] rounded-b-[8px] bg-[#b9b9bd]" />
      </div>
      <div className="ombre-sol absolute -bottom-[7%] left-[4%] right-[4%] h-[12%]" aria-hidden="true" />
    </div>
  );
}
