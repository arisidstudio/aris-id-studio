import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../../components/Seo';
import { Reveal } from '../../ui';
import { PROJECTS } from '../../data';
import { AppelFinal, Visuel } from './commun';

const FILTRES = [['tous', 'Tous'], ['branding', 'Branding & Identity'], ['uiux', 'UI/UX Design']];

export default function ProjetsAris() {
  const [f, setF] = useState('tous');
  const liste = f === 'tous' ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(f));
  return (
    <>
      <Seo title="Projets · ARIS ID" description="Identités de marque et maquettes d’interface, du premier croquis au fichier final : Le Twist, No Mag, On the House, Spicy 20's, Tic Tac, Cherry Chérie, The Morning Party." path="/design/projets" />
      <section className="wrap pt-14 lg:pt-20 pb-10">
        <h1 className="h-xxl anim-monte">Projets</h1>
        <p className="lead text-aris-gris mt-6 max-w-[40ch] anim-monte" style={{ '--d': '120ms' }}>Identités de marque et maquettes d'interface, du premier croquis au fichier final.</p>
        <div className="mt-10 flex flex-wrap gap-2 anim-monte" style={{ '--d': '220ms' }} role="group" aria-label="Filtrer les projets">
          {FILTRES.map(([id, t]) => (
            <button key={id} type="button" onClick={() => setF(id)} aria-pressed={f === id}
              className={`px-5 py-2.5 rounded-full text-[15px] border transition-colors ${f === id ? 'bg-aris-encre text-white border-aris-encre' : 'border-aris-perle hover:border-aris-encre'}`}>
              {t}
            </button>
          ))}
        </div>
      </section>

      <section className="wrap pb-24 lg:pb-32">
        <ul className="flex flex-col gap-6 lg:gap-8">
          {liste.map((p, i) => (
            <Reveal as="li" key={p.slug}>
              <Link to={`/design/projets/${p.slug}`} className="group grid md:grid-cols-2 gap-6 md:gap-10 items-center rounded-[28px] bg-aris-perle/40 hover:bg-aris-lilas/50 transition-colors p-4 md:p-5">
                <div className={`rounded-[20px] overflow-hidden aspect-[4/3] ${i % 2 ? 'md:order-2' : ''}`}>
                  <Visuel v={p.couverture} alt={`${p.nom} — couverture`} fit={p.couverture.fond === '#FFFFFF' ? 'contain' : 'cover'}
                    className="w-full h-full transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="px-2 md:px-6 pb-4 md:pb-0">
                  <p className="label text-aris-violet">{p.etiquette}</p>
                  <h2 className="h-l mt-3">{p.nom}</h2>
                  <p className="text-aris-gris mt-1">{p.sousTitre}</p>
                  <p className="text-lg mt-5 max-w-[38ch]">{p.resume}</p>
                  <p className="text-sm text-aris-gris mt-5">{p.livrablesCourts}</p>
                  <span className="mt-7 inline-flex items-center gap-2 font-medium border-b border-current pb-0.5">
                    Voir l'étude de cas <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>
      <AppelFinal titre={<>Votre marque pourrait <br className="hidden sm:block" />être la prochaine.</>} />
    </>
  );
}
