import { Link, useParams } from 'react-router-dom';
import { Seo, excerpt } from '../../../components/Seo';
import { Reveal } from '../../ui';
import { getProject, nextProject } from '../../data';
import { AppelFinal, Visuel } from './commun';
import NotFound from '../commun/NotFound';

const RATIO = { paysage: 'aspect-[66/34]', standard: 'aspect-[5/4]', portrait: 'aspect-[4/5]' };

function Titre({ children }) {
  return children ? <Reveal as="h2" className="h-m mb-8">{children}</Reveal> : null;
}

function Bloc({ b }) {
  if (b.type === 'logo') {
    return (
      <section className="wrap py-12 lg:py-16">
        <Titre>{b.titre}</Titre>
        <Reveal className="rounded-[24px] overflow-hidden aspect-[1344/520] relative" style={{ background: b.fond }}>
          <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,.08) 1px, transparent 1px)', backgroundSize: '40px 40px' }} aria-hidden="true" />
          <img src={b.src} alt={b.titre} loading="lazy" className="relative w-full h-full object-cover" />
        </Reveal>
      </section>
    );
  }
  if (b.type === 'large') {
    return (
      <section className="py-12 lg:py-16">
        <div className="wrap"><Titre>{b.titre}</Titre></div>
        <Reveal className="wrap"><div className="rounded-[24px] overflow-hidden aspect-[16/9]"><img src={b.src} alt={b.legende || b.titre} loading="lazy" className="w-full h-full object-cover" /></div></Reveal>
      </section>
    );
  }
  if (b.type === 'palette') {
    return (
      <section className="wrap py-12 lg:py-16">
        <Titre>{b.titre}</Titre>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-flow-col lg:auto-cols-fr gap-3">
          {b.couleurs.map(([nom, hex], i) => (
            <Reveal key={hex} delay={i * 60} className="rounded-[18px] overflow-hidden border border-aris-perle">
              <div className="aspect-[4/5]" style={{ background: hex }} />
              <div className="p-4"><p className="font-medium">{nom}</p><p className="label text-aris-gris mt-1">{hex}</p></div>
            </Reveal>
          ))}
        </div>
      </section>
    );
  }
  // grille
  const n = b.images.length;
  const cols = n === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2';
  return (
    <section className="wrap py-12 lg:py-16">
      <Titre>{b.titre}</Titre>
      <div className={`grid gap-4 lg:gap-6 ${cols}`}>
        {b.images.map((im, i) => (
          <Reveal as="figure" key={i} delay={(i % 3) * 100}>
            <Visuel v={im} alt={im.legende || ''} className={`rounded-[20px] ${RATIO[b.format] || RATIO.standard}`} />
            {im.legende && <figcaption className="text-sm text-aris-gris mt-3">{im.legende}</figcaption>}
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default function EtudeDeCas() {
  const { slug } = useParams();
  const p = getProject(slug);
  if (!p) return <NotFound />;
  const suivant = nextProject(slug);
  return (
    <>
      <Seo title={`${p.nom} — étude de cas · ARIS ID`} description={excerpt(`${p.accroche} ${p.contexte}`)} path={`/design/projets/${p.slug}`} />
      {/* En-tête */}
      <section className="wrap pt-10 lg:pt-14 pb-10">
        <Link to="/design/projets" className="link-u text-aris-gris text-[15px] anim-monte">← Tous les projets</Link>
        <h1 className="h-xxl mt-8 anim-monte" style={{ '--d': '80ms' }}>{p.nom}</h1>
        <p className="lead mt-6 max-w-[36ch] anim-monte" style={{ '--d': '160ms' }}>{p.accroche}</p>
        <dl className="mt-10 grid grid-cols-3 gap-6 max-w-[720px] border-t border-aris-perle pt-6 anim-monte" style={{ '--d': '240ms' }}>
          {[['Discipline', p.discipline], ['Secteur', p.secteur], ['Année', p.annee]].map(([t, v]) => (
            <div key={t}><dt className="label text-aris-gris text-[11px]">{t}</dt><dd className="mt-2 text-[15px] sm:text-base">{v}</dd></div>
          ))}
        </dl>
      </section>

      {/* Grande image */}
      <section className="wrap pb-12 anim-fondu" style={{ '--d': '300ms' }}>
        <Visuel v={p.couverture} alt={`${p.nom} — ${p.discipline}`} fit={p.couverture.fond === '#FFFFFF' ? 'contain' : 'cover'} className="rounded-[28px] aspect-[4/3] md:aspect-[1344/760]" />
      </section>

      {/* Contexte, enjeu, approche */}
      <section className="wrap py-12 lg:py-20 grid md:grid-cols-3 gap-10 lg:gap-14">
        {[['Le contexte', p.contexte], ["L'enjeu", p.enjeu], ["L'approche", p.approche]].map(([t, v], i) => (
          <Reveal key={t} delay={i * 100}>
            <h2 className="label text-aris-violet">{t}</h2>
            <p className="mt-4 text-lg leading-relaxed">{v}</p>
          </Reveal>
        ))}
      </section>

      {/* Ce que j'ai fait */}
      <section className="wrap pb-12">
        <Reveal className="rounded-[24px] bg-aris-prune text-white p-8 lg:p-12">
          <h2 className="h-m">Ce que j'ai fait</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {p.livrables.map((l) => <li key={l} className="px-4 py-2 rounded-full border border-white/25 text-[15px]">{l}</li>)}
          </ul>
        </Reveal>
      </section>

      {p.blocs.map((b, i) => <Bloc key={i} b={b} />)}

      {/* Résultat */}
      <section className="wrap py-16 lg:py-24">
        <Reveal className="grid md:grid-cols-[200px_1fr] gap-6">
          <h2 className="label text-aris-violet pt-3">Le résultat</h2>
          <p className="h-m max-w-[30ch]">{p.resultat}</p>
        </Reveal>
      </section>

      {/* Projet suivant */}
      <section className="border-t border-aris-perle">
        <Link to={`/design/projets/${suivant.slug}`} className="group wrap py-14 lg:py-20 flex items-center justify-between gap-6">
          <div>
            <p className="label text-aris-gris">Projet suivant</p>
            <p className="h-xl mt-3 transition-colors group-hover:text-aris-violet">{suivant.nom}</p>
          </div>
          <span className="w-16 h-16 lg:w-24 lg:h-24 shrink-0 rounded-full bg-aris-jaune flex items-center justify-center text-2xl lg:text-3xl transition-transform duration-500 group-hover:translate-x-2 group-hover:rotate-[-20deg]" aria-hidden="true">→</span>
        </Link>
      </section>
      <AppelFinal titre={<>Votre marque pourrait <br className="hidden sm:block" />être la prochaine.</>} />
    </>
  );
}
