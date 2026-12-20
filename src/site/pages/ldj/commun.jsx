import { Link } from 'react-router-dom';
import { Reveal, Btn } from '../../ui';
import { PRIX_VISIBLES, OFFRE } from '../../data';

export function CarteSerie({ s, className = '', ratio = 'aspect-[3/4]' }) {
  return (
    <Link to={`/photo/series/${s.slug}`} className={`group block ${className}`} draggable="false">
      <div className={`relative overflow-hidden rounded-[6px] bg-ldj-surface ${ratio}`}>
        <img src={s.couverture} alt={`${s.nom} — série ${s.type.toLowerCase()}`} loading="lazy" draggable="false"
          className="w-full h-full object-cover transition-[transform,filter] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.05] grayscale-[35%] group-hover:grayscale-0" />
        <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" aria-hidden="true" />
        <div className="absolute left-4 right-4 bottom-4 flex items-end justify-between gap-3">
          <div>
            <p className="n-l !text-[clamp(28px,3vw,40px)]">{s.nom}</p>
            <p className="label text-[11px] text-ldj-creme/70 mt-1">{s.lieu} · {s.annee} · {s.type}</p>
          </div>
          <span className="w-10 h-10 shrink-0 rounded-full bg-ldj-rouge flex items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-300" aria-hidden="true">→</span>
        </div>
      </div>
    </Link>
  );
}

export function AppelLdj() {
  return (
    <section className="relative overflow-hidden bg-ldj-rouge text-ldj-creme">
      <img src="/images/brand/ldj-symbole-rouge.svg" alt="" aria-hidden="true" className="absolute -right-20 top-1/2 -translate-y-1/2 w-[60vw] max-w-[640px] opacity-30 brightness-50 mix-blend-multiply pointer-events-none" />
      <div className="wrap relative py-24 lg:py-36 flex flex-col items-start gap-10">
        <Reveal as="h2" className="n-xxl">Prêt à<br />être vu ?</Reveal>
        <Reveal delay={120}><Btn to="/photo/reserver" tone="creme">Réserver une séance</Btn></Reveal>
      </div>
    </section>
  );
}

export function Pochette({ s, action }) {
  return (
    <article className="relative rounded-[4px] bg-ldj-kraft text-ldj-fond p-6 lg:p-8 flex flex-col shadow-[0_30px_60px_-30px_rgba(0,0,0,.8)]">
      <span className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-3 rounded-b-full bg-ldj-fond/80" aria-hidden="true" />
      <div className="flex items-center justify-between label text-[11px] text-ldj-fond/70">
        <span>LDJ Capsule, labo</span><span>Réf. {s.ref}</span>
      </div>
      <div className="mt-5 aspect-[4/3] overflow-hidden rounded-[2px] bg-ldj-fond">
        <img src={s.image} alt="" loading="lazy" className="w-full h-full object-cover" />
      </div>
      <h3 className="n-l mt-6 !text-[clamp(40px,4vw,56px)]">{s.nom}</h3>
      <p className="mt-2 italic">« {s.citation} »</p>
      <p className="label text-[11px] mt-4 text-ldj-fond/70">Pour : {s.pour}</p>
      <dl className="mt-6 font-mono text-[13px] uppercase border-t border-dashed border-ldj-fond/40">
        {[['Durée', s.duree], ['Tirages', s.tirages], ['Livraison', s.livraison]].map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 py-2.5 border-b border-dashed border-ldj-fond/40"><dt className="text-ldj-fond/60">{k}</dt><dd className="text-right">{v}</dd></div>
        ))}
        {PRIX_VISIBLES && <div className="flex justify-between gap-4 py-3 text-base"><dt>Total</dt><dd className="font-bold text-ldj-rouge">{s.prix}</dd></div>}
      </dl>
      {action}
    </article>
  );
}

/* Offre en cours : séance street offerte */
export function BlocOffre({ compact = false }) {
  if (!OFFRE.active) return null;
  if (compact) {
    return (
      <Link to="/photo/reserver?formule=offre" className="group block bg-ldj-rouge text-ldj-creme">
        <div className="wrap py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-[15px] sm:text-base"><span className="label mr-3">Offre des fêtes</span>Une séance photo street offerte, {OFFRE.dates.toLowerCase()}. Places limitées.</p>
          <span className="inline-flex items-center gap-2 font-medium whitespace-nowrap">Réserver ma séance <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span></span>
        </div>
      </Link>
    );
  }
  return (
    <div className="relative overflow-hidden rounded-[6px] bg-ldj-surface grid md:grid-cols-[1fr_1.15fr]">
      <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[560px]">
        <img src={OFFRE.image} alt="Epiphanie sur un escalator, séance mode street à Nice" className="absolute inset-0 w-full h-full object-cover" />
      </div>
      <div className="p-7 sm:p-10 lg:p-14 flex flex-col justify-center">
        <p className="label text-ldj-rouge">Offre des fêtes</p>
        <h2 className="mt-4">
          <span className="block font-display font-semibold text-[clamp(26px,3vw,40px)] leading-tight tracking-tight">Votre séance photo street,</span>
          <span className="block n-xxl !text-[clamp(72px,10vw,150px)]">Offerte<span className="text-ldj-rouge">.</span></span>
        </h2>
        <p className="lead mt-6 text-ldj-creme/85 max-w-[40ch]">{OFFRE.accroche}</p>
        <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-ldj-creme/20 py-5">
          {[['Durée', OFFRE.duree], ['Photos', OFFRE.photos], ['Dates', OFFRE.dates]].map(([k, v]) => (
            <div key={k}><dt className="label text-[11px] text-ldj-gris">{k}</dt><dd className="mt-1.5 text-[15px] sm:text-lg">{v}</dd></div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link to="/photo/reserver?formule=offre" className="btn bg-ldj-rouge text-ldj-creme">Réserver ma séance offerte <span className="fl" aria-hidden="true">→</span></Link>
          <span className="n-l !text-[22px] bg-ldj-rouge/15 text-ldj-rouge px-3 py-1">Places limitées</span>
        </div>
      </div>
    </div>
  );
}
