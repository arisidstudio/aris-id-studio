import { Link } from 'react-router-dom';
import { Reveal, Btn } from '../../ui';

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
        <span>LDJ Capsule — Labo</span><span>Réf. {s.ref}</span>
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
        <div className="flex justify-between gap-4 py-3 text-base"><dt>Total</dt><dd className="font-bold text-ldj-rouge">{s.prix}</dd></div>
      </dl>
      {action}
    </article>
  );
}
