import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../../components/Seo';
import { Reveal, Btn, Marquee } from '../../ui';
import { PROJECTS, TEMOIGNAGES } from '../../data';

const VALEURS = [
  ['Excellence', 'Chaque détail compte, du logo au dernier tirage.'],
  ['Audace', 'Je préfère une image qui marque à une image qui passe.'],
  ['Transparence', 'Une méthode claire, des tarifs clairs, des délais tenus.'],
];

function Temoignages() {
  const [a, setA] = useState(0);
  const t = TEMOIGNAGES[a];
  return (
    <section className="bg-aris-prune text-white">
      <div className="wrap py-24 lg:py-32">
        <p className="label text-aris-jaune">Ils m'ont fait confiance</p>
        <div className="mt-10 grid lg:grid-cols-[1.6fr_1fr] gap-12 lg:gap-20">
          <blockquote key={a} className="anim-fondu" aria-live="polite">
            <p className="h-m max-w-[24ch]">« {t.court} »</p>
            <p className="mt-6 text-lg text-white/75 leading-relaxed max-w-[60ch]">{t.texte}</p>
            <footer className="mt-6 text-white/60">— {t.nom}</footer>
          </blockquote>
          <div className="flex flex-col" role="tablist" aria-label="Témoignages">
            {TEMOIGNAGES.map((x, i) => (
              <button key={x.nom} type="button" role="tab" aria-selected={a === i} onClick={() => setA(i)}
                className={`flex items-center gap-4 text-left py-4 border-t border-white/15 transition-opacity ${a === i ? 'opacity-100' : 'opacity-50 hover:opacity-80'}`}>
                <img src={x.photo} alt="" className="w-12 h-12 rounded-full object-cover" />
                <span><span className="block font-medium">{x.nom}</span><span className="block text-sm text-white/70">{x.role}</span></span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function APropos() {
  return (
    <>
      <Seo title="À propos · ARIS ID Studio" description="Lutécia Rustico, designer et photographe à Nice : identités de marque avec ARIS ID, photographie avec LDJ Capsule." path="/a-propos" />
      <section className="wrap pt-14 lg:pt-20 pb-12">
        <p className="label text-aris-violet anim-monte">À propos</p>
        <h1 className="h-xxl mt-6 anim-monte" style={{ '--d': '80ms' }}>Lutécia Rustico</h1>
        <p className="lead text-aris-gris mt-6 anim-monte" style={{ '--d': '160ms' }}>Designer et photographe, à Nice.</p>
      </section>

      <section className="wrap pb-20 grid sm:grid-cols-2 gap-4 lg:gap-6">
        <Link to="/design" className="group relative rounded-[24px] overflow-hidden aspect-[4/5] bg-aris-lilas anim-monte" style={{ '--d': '200ms' }}>
          <img src="/images/site/aris-portrait.webp" alt="Lutécia Rustico avec son ordinateur, côté design" className="absolute inset-x-0 bottom-0 h-[92%] w-full object-contain object-bottom transition-transform duration-700 group-hover:scale-[1.03]" />
          <div className="absolute top-5 left-5"><p className="label text-aris-violet">ARIS ID</p><p className="h-m mt-1">Le design</p></div>
        </Link>
        <Link to="/photo" className="group relative rounded-[24px] overflow-hidden aspect-[4/5] bg-ldj-fond anim-monte" style={{ '--d': '300ms' }}>
          <img src="/images/site/ldj-hero-fond.webp" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover object-[72%_center]" />
          <img src="/images/site/ldj-hero-silhouette.webp" alt="Lutécia Rustico avec son appareil photo, côté photo" className="absolute inset-0 w-full h-full object-cover object-[72%_center] transition-transform duration-700 group-hover:scale-[1.03]" />
          <div className="absolute top-5 left-5 text-ldj-creme"><p className="label text-ldj-rouge">LDJ Capsule</p><p className="n-l !text-[40px] mt-1">La photo</p></div>
        </Link>
      </section>

      <section className="wrap pb-24 lg:pb-32 grid lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-20">
        <div>
          <Reveal as="h2" className="h-l">Deux métiers, une même attention : que ce que vous montrez vous ressemble vraiment.</Reveal>
          <Reveal delay={100} className="mt-8 flex flex-col gap-4 text-lg leading-relaxed max-w-[56ch]">
            <p>J'ai fondé ARIS ID Studio pour aider les marques et les personnes à se montrer telles qu'elles sont.</p>
            <p>Côté design, je construis des identités de marque et des maquettes d'interface. Côté photo, avec LDJ Capsule, mes initiales, je capte les gens et les moments.</p>
          </Reveal>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-1 gap-4 self-start">
          {[['+5 ans', 'de création'], ['+20', 'projets livrés']].map(([n, t], i) => (
            <Reveal key={n} delay={i * 100} className="rounded-[22px] bg-aris-jaune p-6 lg:p-8">
              <p className="font-display font-semibold text-[clamp(48px,6vw,88px)] leading-none">{n}</p>
              <p className="mt-2">{t}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap pb-24 lg:pb-32">
        <Reveal as="h2" className="h-l mb-10">Ce qui me guide</Reveal>
        <div className="grid md:grid-cols-3 gap-5">
          {VALEURS.map(([t, c], i) => (
            <Reveal key={t} delay={i * 100} className="rounded-[22px] border border-aris-perle p-7 lg:p-9">
              <p className="h-m text-aris-violet">{t}</p>
              <p className="mt-4 text-lg">« {c} »</p>
            </Reveal>
          ))}
        </div>
      </section>

      <Temoignages />

      <section className="py-10 lg:py-14 border-b border-aris-perle overflow-hidden" aria-label="Clients">
        <Marquee speed={60} gap={40}>
          {PROJECTS.map((p) => (
            <Link key={p.slug} to={`/design/projets/${p.slug}`} draggable="false" className="flex items-center gap-10 shrink-0 font-display font-semibold text-[clamp(32px,4vw,56px)] tracking-tight hover:text-aris-violet transition-colors">
              {p.nom} <span className="text-aris-violet text-2xl" aria-hidden="true">✦</span>
            </Link>
          ))}
        </Marquee>
      </section>

      <section className="wrap py-24 lg:py-32 text-center flex flex-col items-center">
        <p className="label text-aris-gris">ARIS ID Studio</p>
        <Reveal as="h2" className="h-xl mt-6">On travaille ensemble ?</Reveal>
        <p className="lead mt-6 text-aris-gris">Être vu. Être reconnu. Être vous.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Btn to="/design/contact">Démarrer un projet</Btn>
          <Btn to="/photo/reserver" tone="rouge">Réserver une séance</Btn>
        </div>
      </section>
    </>
  );
}
