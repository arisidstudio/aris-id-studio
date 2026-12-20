import { Seo } from '../../../components/Seo';
import { Btn } from '../../ui';

export default function NotFound() {
  return (
    <section className="wrap min-h-[70svh] py-20 flex flex-col justify-center items-start">
      <Seo title="Page introuvable · ARIS ID Studio" description="Cette page n’existe pas ou a changé d’adresse." path={null} noindex />
      <p className="font-display font-semibold text-[clamp(120px,24vw,320px)] leading-[.85] tracking-tighter text-aris-violet anim-monte">404</p>
      <h1 className="h-l mt-6 anim-monte" style={{ '--d': '100ms' }}>Cette page n'existe pas.</h1>
      <p className="lead text-aris-gris mt-4 anim-monte" style={{ '--d': '180ms' }}>Elle a peut-être changé d'adresse.</p>
      <div className="mt-10 anim-monte" style={{ '--d': '260ms' }}><Btn to="/">Revenir à l'accueil</Btn></div>
    </section>
  );
}
