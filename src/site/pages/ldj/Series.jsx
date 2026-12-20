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
      <Seo title="Séries · LDJ Capsule" description="Les séries photo de LDJ Capsule à Nice : portraits, mode street et événements. Chaque série raconte une séance." path="/photo/series" image="/og/ldj.jpg" />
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
      <Seo title={`${s.nom} — série ${s.type.toLowerCase()} · LDJ Capsule`} description={s.texte} path={`/photo/series/${s.slug}`} image={`/og/series/${s.slug}.jpg`} />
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
        {(() => {
          // La photo phare n'est jamais recadrée. Si elle est verticale ou carrée,
          // elle se place à côté des deux photos suivantes pour éviter le vide.
          const [premiere, ...reste] = s.plan;
          const phare = premiere.length === 1 ? premiere[0] : null;
          const [w, h] = phare ? taille(phare) : [1, 1];
          const aCote = phare && w / h < 1.3 && reste[0] && reste[0].length === 2;
          const lignes = aCote ? reste.slice(1) : phare ? reste : s.plan;
          return (
            <>
              {phare && aCote && (
                <div className="grid gap-3 sm:gap-5 md:grid-cols-[1.1fr_1fr]">
                  <Reveal>
                    <img src={phare} alt={`${s.nom}, photo phare`} decoding="async" width={w} height={h} className="block w-full h-auto rounded-[6px]" />
                  </Reveal>
                  <div className="grid grid-cols-2 md:grid-cols-1 md:grid-rows-2 gap-3 sm:gap-5">
                    {reste[0].map((src, j) => (
                      <Reveal key={src} delay={(j + 1) * 90} className="relative overflow-hidden rounded-[6px] bg-ldj-surface aspect-[3/4] md:aspect-auto">
                        <img src={src} alt={`${s.nom}, photo ${j + 2}`} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-[center_28%]" />
                      </Reveal>
                    ))}
                  </div>
                </div>
              )}
              {phare && !aCote && (
                <Reveal>
                  <img src={phare} alt={`${s.nom}, photo phare`} decoding="async" width={w} height={h} className="block w-full h-auto rounded-[6px]" />
                </Reveal>
              )}
              {lignes.map((ligne, i) => (
                <div key={i} className={`grid gap-3 sm:gap-5 ${LIGNE[ligne.length]}`}>
                  {ligne.map((src, j) => (
                    <Reveal key={src} delay={j * 90} className={`overflow-hidden rounded-[6px] bg-ldj-surface ${RATIO[ligne.length]}`}>
                      <img src={src} alt={`${s.nom}, photo ${i + 3}.${j + 1}`} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                    </Reveal>
                  ))}
                </div>
              ))}
            </>
          );
        })()}
      </section>

      <section className="border-t border-ldj-surface">
        <Link to={`/photo/series/${suivante.slug}`} className="group wrap py-14 lg:py-20 flex items-center justify-between gap-6">
          <div className="min-w-0">
            <p className="label text-ldj-gris">Série suivante</p>
            <p className="n-xl !text-[clamp(44px,10vw,160px)] break-words mt-3 transition-colors group-hover:text-ldj-rouge">{suivante.nom}</p>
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
