import { Link } from 'react-router-dom';
import { Seo } from '../../../components/Seo';
import { Reveal, Btn, Arc, useInView } from '../../ui';
import { PROJECTS, METHODE } from '../../data';
import { CarteProjet, AppelFinal, Kicker, Portable, Visuel } from './commun';

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="wrap grid lg:grid-cols-[1fr_1.05fr] gap-12 lg:gap-8 items-center pt-10 pb-20 lg:pt-16 lg:pb-28 min-h-[calc(100svh-84px)]">
        <div className="relative z-10">
          <p className="label text-aris-violet anim-monte">ARIS ID, studio de design à Nice</p>
          <h1 className="h-xxl mt-6 anim-monte" style={{ '--d': '100ms' }}>
            Être<br /><span className="surligne">reconnu.</span>
          </h1>
          <p className="lead mt-8 max-w-[30ch] text-aris-gris anim-monte" style={{ '--d': '220ms' }}>
            Identités de marque et maquettes d’interface.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 anim-monte" style={{ '--d': '320ms' }}>
            <Btn to="/design/contact">Démarrer un projet</Btn>
            <Btn to="/design/projets" tone="contour">Voir les projets</Btn>
          </div>
        </div>

        {/* Collage « atelier vivant » */}
        <div className="relative aspect-[1/1] sm:aspect-[5/4] lg:aspect-[1/1] w-full max-w-[640px] mx-auto" aria-hidden="true">
          <div className="absolute left-[14%] top-[12%] w-[56%] aspect-square rounded-full bg-aris-lilas anim-fondu" />
          <img src="/images/site/aris-portrait.webp" alt="" className="absolute left-[16%] bottom-[4%] h-[80%] w-auto object-contain anim-monte" style={{ '--d': '250ms' }} />
          <div className="absolute -right-[2%] top-[34%] w-[40%] flotte" style={{ '--r': '3deg', '--d': '0ms' }}>
            <div className="anim-monte" style={{ '--d': '450ms' }}><Portable src="/images/site/twist-site.webp" alt="" /></div>
          </div>
          <div className="absolute left-0 top-[14%] w-[30%] rounded-2xl bg-white shadow-[0_18px_40px_-18px_rgba(42,21,48,.35)] p-3 flotte" style={{ '--r': '-6deg', '--d': '600ms' }}>
            <div className="anim-monte" style={{ '--d': '550ms' }}>
              <div className="grid grid-cols-2 gap-1.5">
                {['#A141AF', '#FFD338', '#2A1530', '#EBDDF0'].map((c) => <span key={c} className="aspect-square rounded-lg" style={{ background: c }} />)}
              </div>
              <p className="label text-[10px] mt-2 text-aris-gris leading-tight">Palette de<br />couleur</p>
            </div>
          </div>
          <div className="absolute left-[4%] bottom-[10%] w-[22%] aspect-square rounded-2xl bg-aris-encre text-white flex items-center justify-center flotte" style={{ '--r': '5deg', '--d': '1200ms' }}>
            <span className="font-display font-semibold text-[clamp(36px,5vw,64px)] anim-monte" style={{ '--d': '650ms' }}>Aa</span>
          </div>
          <div className="absolute right-[6%] bottom-[4%] w-[19%] aspect-square rounded-2xl bg-aris-jaune text-aris-encre flex items-center justify-center flotte" style={{ '--r': '-4deg', '--d': '300ms' }}>
            <span className="font-display font-semibold text-[clamp(40px,6vw,80px)] anim-monte" style={{ '--d': '750ms' }}>R</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Positionnement() {
  const [ref, inView] = useInView();
  return (
    <section className="bg-aris-prune text-white">
      <div ref={ref} className={`wrap py-24 lg:py-36 ${inView ? 'is-in' : ''}`}>
        <img src="/images/brand/aris-id-violet.svg" alt="" aria-hidden="true" className="h-10 w-auto mb-10 opacity-90" />
        <p className="h-l max-w-[22ch]">
          Une marque ne gagne pas à être jolie. Elle gagne à être <span className="surligne-anim text-white">reconnue.</span>
        </p>
      </div>
    </section>
  );
}

function Projets() {
  return (
    <section className="bg-aris-encre text-white pt-20 lg:pt-28 overflow-hidden">
      <div className="wrap flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-6 lg:mb-10">
        <Reveal as="h2" className="font-display font-semibold text-[clamp(32px,4.4vw,64px)] leading-[1.05] tracking-[-.03em]">
          Des marques qui <span className="inline-block bg-aris-jaune text-aris-encre px-3 lg:px-4 py-0.5 mt-1">se reconnaissent.</span>
        </Reveal>
      </div>
      <Arc items={PROJECTS} carte={{ w: 250, h: 330 }} carteMobile={{ w: 150, h: 200 }}
        bas={<Link to="/design/projets" className="btn bg-white text-aris-encre !py-3 !px-6 text-[15px] shadow-[0_10px_30px_-10px_rgba(0,0,0,.6)]">Tous les projets <span className="fl" aria-hidden="true">→</span></Link>}
        renderCarte={(p, dup) => (
        <Link to={`/design/projets/${p.slug}`} tabIndex={dup ? -1 : undefined} draggable="false" className="group relative block w-full h-full rounded-[18px] overflow-hidden shadow-[0_20px_40px_-20px_rgba(0,0,0,.7)]">
          <Visuel v={p.couverture} alt={dup ? '' : `${p.nom} — ${p.etiquette}`} fit={p.couverture.fond === '#FFFFFF' ? 'contain' : 'cover'} className="w-full h-full pointer-events-none" eager />
          <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" aria-hidden="true" />
          <span className="absolute left-4 bottom-4 right-4 text-white">
            <span className="arc-info block label !text-[10px] text-white/80 mb-1">{p.etiquette}</span>
            <span className="block font-display font-semibold text-[clamp(16px,1.6vw,22px)] leading-tight">{p.nom}</span>
          </span>
        </Link>
      )} />
    </section>
  );
}

function Services() {
  const cartes = [
    { titre: 'Branding & Identity', texte: 'Ce que votre marque dit, et à quoi elle ressemble.', visuel: <Visuel v={{ src: '/images/site/nomag-logo-bleu.webp', fond: '#1D3BFF' }} className="w-full h-full" /> },
    { titre: 'UI/UX Design', texte: 'Des parcours clairs et des écrans prêts à être développés.', visuel: <div className="w-full h-full bg-[#5E2569] flex items-center justify-center px-[10%]"><Portable src="/images/site/twist-site.webp" alt="" className="w-full" /></div> },
  ];
  return (
    <section className="py-24 lg:py-32 bg-aris-lilas/40">
      <div className="wrap">
        <Reveal as="h2" className="h-l mb-12 max-w-[16ch]">Deux expertises pour votre marque.</Reveal>
        <div className="grid md:grid-cols-2 gap-5">
          {cartes.map((c, i) => (
            <Reveal key={c.titre} delay={i * 120}>
              <Link to="/design/services" className="group block rounded-[24px] bg-white overflow-hidden h-full">
                <div className="aspect-[16/11] overflow-hidden"><div className="w-full h-full transition-transform duration-700 group-hover:scale-[1.03]">{c.visuel}</div></div>
                <div className="p-7 lg:p-9 flex items-end justify-between gap-6">
                  <div>
                    <h3 className="h-m">{c.titre}</h3>
                    <p className="text-aris-gris mt-2">{c.texte}</p>
                  </div>
                  <span className="w-12 h-12 shrink-0 rounded-full bg-aris-violet text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10"><Btn to="/design/services" tone="encre">Voir les services</Btn></Reveal>
      </div>
    </section>
  );
}

function Methode() {
  return (
    <section className="py-24 lg:py-32">
      <div className="wrap">
        <Reveal as="h2" className="h-l mb-14">Quatre temps pour chaque projet.</Reveal>
        <ol className="grid grid-cols-2 lg:grid-cols-4 border-t border-aris-perle">
          {METHODE.map(([l, nom], i) => (
            <Reveal as="li" key={l} delay={i * 90} className="py-8 pr-6 border-b lg:border-b-0 border-aris-perle">
              <span className="font-display font-semibold text-[clamp(80px,11vw,160px)] leading-none text-aris-violet">{l}</span>
              <p className="mt-3 text-lg font-medium">{nom}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-10"><Link to="/design/services#methode" className="link-u font-medium">Découvrir la méthode A.R.I.S. →</Link></Reveal>
      </div>
    </section>
  );
}

function Passerelle() {
  return (
    <section className="bg-ldj-fond text-ldj-creme overflow-hidden">
      <Link to="/photo" className="group wrap py-20 lg:py-24 grid md:grid-cols-[1fr_auto] items-center gap-8">
        <div>
          <p className="label text-ldj-rouge">LDJ Capsule, la photo du studio</p>
          <p className="n-l mt-4">Votre identité est prête. Et vos images ?</p>
        </div>
        <span className="btn bg-ldj-rouge text-ldj-creme w-fit">Découvrir LDJ Capsule <span className="fl" aria-hidden="true">→</span></span>
      </Link>
    </section>
  );
}

export default function AccueilAris() {
  return (
    <>
      <Seo title="ARIS ID — Identités de marque et maquettes d’interface · Nice" description="ARIS ID crée des identités de marque et des maquettes d’interface pour que votre marque soit reconnue. Studio de design à Nice." path="/design" />
      <Hero />
      <Positionnement />
      <Projets />
      <Services />
      <Methode />
      <Passerelle />
      <AppelFinal />
    </>
  );
}
