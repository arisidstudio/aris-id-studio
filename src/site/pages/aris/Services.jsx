import { Seo } from '../../../components/Seo';
import { Reveal } from '../../ui';
import { METHODE, FAQ } from '../../data';
import { AppelFinal, Portable, Visuel } from './commun';

const SERVICES = [
  {
    titre: 'Branding & Identity',
    texte: "Je construis l'identité de votre marque : ce qu'elle dit, à quoi elle ressemble, et comment elle reste cohérente partout où elle apparaît.",
    inclus: ['Logo et déclinaisons', 'Couleurs et typographies', 'Charte graphique', 'Papeterie, réseaux sociaux, goodies'],
    visuel: <Visuel v={{ src: '/images/site/nomag-logo-bleu.webp', fond: '#1D3BFF' }} alt="Logo No Mag, un projet de branding" className="w-full h-full" />,
  },
  {
    titre: 'UI/UX Design',
    texte: 'Je conçois les maquettes de vos sites et applications : des parcours clairs, des écrans soignés, prêts à être développés par votre équipe.',
    inclus: ['Maquettes web et mobile', 'Prototype cliquable', 'Audit UX', 'Bibliothèque de composants'],
    visuel: <div className="w-full h-full bg-[#5E2569] flex items-center justify-center px-[12%] pb-[4%]"><Portable src="/images/site/twist-site.webp" alt="Maquette du site Le Twist sur un ordinateur portable" className="w-full" /></div>,
  },
];

export default function ServicesAris() {
  return (
    <>
      <Seo title="Services · ARIS ID" description="Branding & Identity et UI/UX Design : deux expertises, un même objectif, que votre marque soit reconnue. Méthode A.R.I.S. et questions fréquentes." path="/design/services" />
      <section className="wrap pt-14 lg:pt-20 pb-16">
        <h1 className="h-xxl anim-monte">Services</h1>
        <p className="lead text-aris-gris mt-6 max-w-[38ch] anim-monte" style={{ '--d': '120ms' }}>Deux expertises, un même objectif : que votre marque soit reconnue.</p>
      </section>

      <section className="wrap pb-24 grid lg:grid-cols-2 gap-6">
        {SERVICES.map((s, i) => (
          <Reveal key={s.titre} delay={i * 120} className="rounded-[28px] bg-aris-perle/40 overflow-hidden flex flex-col">
            <div className="aspect-[16/10] overflow-hidden">{s.visuel}</div>
            <div className="p-8 lg:p-10 flex-1 flex flex-col">
              <h2 className="h-m">{s.titre}</h2>
              <p className="mt-4 text-lg leading-relaxed">{s.texte}</p>
              <p className="label text-aris-violet mt-8">Inclus</p>
              <ul className="mt-4 flex flex-col">
                {s.inclus.map((x) => <li key={x} className="py-3 border-t border-aris-perle flex gap-3"><span className="text-aris-violet" aria-hidden="true">✦</span>{x}</li>)}
              </ul>
            </div>
          </Reveal>
        ))}
      </section>

      <section id="methode" className="bg-aris-prune text-white scroll-mt-24">
        <div className="wrap py-24 lg:py-32">
          <Reveal as="h2" className="h-l max-w-[14ch]">Une méthode en quatre temps.</Reveal>
          <ol className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {METHODE.map(([l, nom, texte], i) => (
              <Reveal as="li" key={l} delay={i * 100} className="rounded-[22px] bg-white/[.06] border border-white/10 p-7">
                <span className="font-display font-semibold text-[96px] leading-none text-aris-jaune">{l}</span>
                <p className="mt-4 text-xl font-medium">{nom}</p>
                <p className="mt-3 text-white/70 leading-relaxed">{texte}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap py-24 lg:py-32 grid lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-20">
        <Reveal as="h2" className="h-l">Questions<br />fréquentes</Reveal>
        <div className="border-t border-aris-encre/15">
          {FAQ.map(([q, r], i) => (
            <details key={q} className="group border-b border-aris-encre/15" open={i === 0}>
              <summary className="flex items-center justify-between gap-6 py-6 text-lg lg:text-xl font-medium">
                {q}
                <span className="w-9 h-9 shrink-0 rounded-full border border-current flex items-center justify-center transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="pb-6 -mt-1 text-aris-gris text-lg leading-relaxed max-w-[56ch]">{r}</p>
            </details>
          ))}
        </div>
      </section>
      <AppelFinal titre="Un projet en tête ?" />
    </>
  );
}
