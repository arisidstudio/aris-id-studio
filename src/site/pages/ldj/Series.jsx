import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Seo } from '../../../components/Seo';
import { Reveal, Btn } from '../../ui';
import { SERIES, SERIES_GRILLE, getSerie, nextSerie } from '../../data';
import { CarteSerie, AppelLdj } from './commun';
import NotFound from '../commun/NotFound';
import TAILLES from '../../ldj-sizes.json';

const taille = (src) => TAILLES[src.split('/').pop().replace('.webp', '')] || [1200, 1800];

const FILTRES = ['Toutes', 'Portrait', 'Mode street', 'Événement'];

export function SeriesLdj() {
  const [f, setF] = useState('Toutes');
  const liste = SERIES_GRILLE.map(getSerie).filter((s) => f === 'Toutes' || s.type === f);
  return (
    <>
      <Seo title="Séries · LDJ Capsule" description="Les séries photo de LDJ Capsule à Nice : portraits, mode street et événements. Chaque série raconte une séance." path="/photo/series" />
      <section className="wrap pt-14 lg:pt-20 pb-10">
        <h1 className="n-xxl anim-monte">Séries</h1>
        <p className="lead text-ldj-creme/80 mt-6 anim-monte" style={{ '--d': '120ms' }}>Chaque série raconte une séance.</p>
        <div className="mt-10 flex flex-wrap gap-2 anim-monte" style={{ '--d': '220ms' }} role="group" aria-label="Filtrer les séries">
          {FILTRES.map((t) => (
            <button key={t} type="button" onClick={() => setF(t)} aria-pressed={f === t}
              className={`label px-4 py-2.5 rounded-full border transition-colors ${f === t ? 'bg-ldj-rouge border-ldj-rouge' : 'border-ldj-surface text-ldj-gris hover:text-ldj-creme'}`}>{t}</button>
          ))}
        </div>
      </section>
      <section className="wrap pb-24 lg:pb-32">
        <ul className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
          {liste.map((s, i) => <Reveal as="li" key={s.slug} delay={(i % 3) * 90}><CarteSerie s={s} /></Reveal>)}
        </ul>
      </section>
      <AppelLdj />
    </>
  );
}

const LIGNE = { 1: 'grid-cols-1', 2: 'grid-cols-2', 3: 'grid-cols-3' };
const RATIO = { 1: 'aspect-[3/2]', 2: 'aspect-[3/4]', 3: 'aspect-[3/4]' };

export function SerieLdj() {
  const { slug } = useParams();
  const s = getSerie(slug);
  if (!s) return <NotFound />;
  const suivante = nextSerie(slug);
  return (
    <>
      <Seo title={`${s.nom} — série ${s.type.toLowerCase()} · LDJ Capsule`} description={s.texte} path={`/photo/series/${s.slug}`} image={s.couverture} />
      <section className="wrap pt-10 lg:pt-14 pb-12 grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-end">
        <div className="min-w-0">
          <Link to="/photo/series" className="label link-u text-ldj-gris anim-monte">← Toutes les séries</Link>
          <h1 className="n-xl mt-8 break-words anim-monte" style={{ '--d': '80ms' }}>{s.nom}</h1>
          <dl className="mt-8 grid grid-cols-3 gap-6 max-w-[480px] anim-monte" style={{ '--d': '160ms' }}>
            {[['Lieu', s.lieu], ['Date', s.annee], ['Séance', s.type]].map(([k, v]) => (
              <div key={k}><dt className="label text-[11px] text-ldj-gris">{k}</dt><dd className="mt-1.5">{v}</dd></div>
            ))}
          </dl>
          <p className="lead mt-8 max-w-[44ch] text-ldj-creme/85 anim-monte" style={{ '--d': '240ms' }}>{s.texte}</p>
        </div>
        <div className="aspect-[4/5] overflow-hidden rounded-[6px] anim-fondu" style={{ '--d': '200ms' }}>
          <img src={s.couverture} alt={`${s.nom}, couverture de la série`} className="w-full h-full object-cover" fetchPriority="high" />
        </div>
      </section>

      <section className="wrap pb-20 flex flex-col gap-3 sm:gap-5">
        {s.plan.map((ligne, i) => ligne.length === 1 ? (
          /* Photo mise en avant : affichée en entier, jamais recadrée */
          <Reveal key={ligne[0]} className="flex justify-center">
            <img src={ligne[0]} alt={`${s.nom}, photo ${i + 1}`} loading="lazy" decoding="async"
              width={taille(ligne[0])[0]} height={taille(ligne[0])[1]}
              className="block w-auto max-w-full h-auto max-h-[92svh] rounded-[6px]" />
          </Reveal>
        ) : (
          <div key={i} className={`grid gap-3 sm:gap-5 ${LIGNE[ligne.length]}`}>
            {ligne.map((src, j) => (
              <Reveal key={src} delay={j * 90} className={`overflow-hidden rounded-[6px] bg-ldj-surface ${RATIO[ligne.length]}`}>
                <img src={src} alt={`${s.nom}, photo ${i + 1}.${j + 1}`} loading="lazy" decoding="async" className="w-full h-full object-cover" />
              </Reveal>
            ))}
          </div>
        ))}
      </section>

      <section className="border-t border-ldj-surface">
        <Link to={`/photo/series/${suivante.slug}`} className="group wrap py-14 lg:py-20 flex items-center justify-between gap-6">
          <div>
            <p className="label text-ldj-gris">Série suivante</p>
            <p className="n-xl mt-3 transition-colors group-hover:text-ldj-rouge">{suivante.nom}</p>
          </div>
          <div className="relative w-24 h-32 sm:w-32 sm:h-44 shrink-0 overflow-hidden rounded-[4px]">
            <img src={suivante.couverture} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          </div>
        </Link>
      </section>
      <AppelLdj />
    </>
  );
}
