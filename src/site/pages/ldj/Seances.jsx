import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Seo } from '../../../components/Seo';
import { Reveal, Btn } from '../../ui';
import { SEANCES, PRIX_VISIBLES } from '../../data';
import { AppelLdj, Pochette, BlocOffre } from './commun';
import { Champ, Choix, envoyerParMail } from '../../Formulaire';

const ETAPES = [
  ['On échange', 'Vous me dites ce que vous voulez montrer.'],
  ['On prépare', 'Lieu, lumière, tenues.'],
  ['La séance', 'On prend le temps, sans pose forcée.'],
  ['La sélection', 'Vous choisissez dans une galerie les photos à retoucher.'],
  ['La livraison', 'Je retouche vos photos et vous les recevez en ligne.'],
];

export function SeancesLdj() {
  return (
    <>
      <Seo title="Séances et tarifs · LDJ Capsule" description="Séances photo à Nice : portrait, mode street et événement. En ce moment, une séance photo street offerte pour les fêtes." path="/photo/seances" image="/og/ldj.jpg" />
      <section className="wrap pt-14 lg:pt-20 pb-14">
        <h1 className="n-xxl anim-monte">Séances</h1>
        <p className="lead text-ldj-creme/80 mt-6 max-w-[40ch] anim-monte" style={{ '--d': '120ms' }}>Trois façons de travailler ensemble : portrait, mode street et événement.</p>
      </section>
      <section className="wrap pb-14"><Reveal><BlocOffre /></Reveal></section>
      <section className="wrap pb-10 grid md:grid-cols-3 gap-6 lg:gap-8">
        {SEANCES.map((s, i) => (
          <Reveal key={s.id} delay={i * 110} className={i === 1 ? 'md:-translate-y-0 md:rotate-[.6deg]' : i === 0 ? 'md:rotate-[-.8deg]' : 'md:rotate-[.4deg]'}>
            <Pochette s={s} action={<Link to={`/photo/reserver?formule=${s.id}`} className="btn bg-ldj-fond text-ldj-creme justify-center mt-6">Réserver cette séance <span className="fl" aria-hidden="true">→</span></Link>} />
          </Reveal>
        ))}
      </section>
      <section className="wrap pb-24">
        <p className="label text-[11px] text-ldj-gris text-center leading-relaxed">{PRIX_VISIBLES ? "Nice et alentours · Événement : 120 € l'heure supplémentaire · Acompte de 50 % à la réservation, solde à la livraison" : 'Nice et alentours · Tarifs sur demande'}</p>
      </section>

      <section className="border-t border-ldj-surface">
        <div className="wrap py-24 lg:py-32">
          <Reveal as="h2" className="n-l">Comment ça se passe</Reveal>
          <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-5 gap-px bg-ldj-surface rounded-[6px] overflow-hidden">
            {ETAPES.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 80} className="bg-ldj-fond p-6 lg:p-7">
                <span className="font-mono text-ldj-rouge text-sm">0{i + 1}</span>
                <p className="n-l !text-[28px] mt-4">{t}</p>
                <p className="mt-2 text-ldj-creme/75">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <AppelLdj />
    </>
  );
}

export function ReserverLdj() {
  const [params] = useSearchParams();
  const nav = useNavigate();
  const types = { offre: 'Séance street offerte', portrait: 'Portrait', street: 'Mode street', evenement: 'Événement' };
  const [type, setType] = useState(types[params.get('formule')] || '');
  const formule = SEANCES.find((s) => types[s.id] === type);
  const submit = (e) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    envoyerParMail(`Réservation LDJ Capsule — ${type}`, [
      ['Nom', d.get('nom')], ['Email', d.get('email')], ['Téléphone', d.get('tel')], ['Type de séance', type],
      ['Date souhaitée', d.get('date')], ['Lieu', d.get('lieu')], ['Nombre d’invités', d.get('invites')], ['Horaires', d.get('horaires')], ['Message', d.get('message')],
    ]);
    nav('/photo/reserver/merci');
  };
  return (
    <>
      <Seo title="Réserver une séance · LDJ Capsule" description="Réservez votre séance photo portrait, mode street ou événement à Nice. Réponse sous 24 à 48 h." path="/photo/reserver" image="/og/ldj.jpg" />
      <section className="wrap pt-14 lg:pt-20 pb-24 lg:pb-32 grid lg:grid-cols-[1fr_1.3fr] gap-14 lg:gap-20 items-start">
        <div className="lg:sticky lg:top-28">
          <h1 className="n-xl anim-monte">Réserver<br />une séance</h1>
          <p className="lead text-ldj-creme/80 mt-6 anim-monte" style={{ '--d': '120ms' }}>Dites-m'en un peu plus. Je vous réponds sous 24 à 48 h.</p>
          {type === 'Séance street offerte' && (
            <div className="mt-10 max-w-[380px] rounded-[6px] bg-ldj-rouge p-6 anim-fondu">
              <p className="label text-[11px]">Offre des fêtes</p>
              <p className="n-l mt-2 !text-[44px]">Offerte.</p>
              <p className="mt-3 text-ldj-creme/90">Séance photo street de 30 min à 1 h, seul(e), à deux ou entre amis. 5 photos retouchées. Du 21/12 au 02/01, places limitées.</p>
            </div>
          )}
          {formule && (
            <div className="mt-10 max-w-[380px] anim-fondu" key={formule.id}>
              <p className="label text-ldj-gris mb-4">Formule choisie</p>
              <Pochette s={formule} />
            </div>
          )}
        </div>
        <form onSubmit={submit} className="grid sm:grid-cols-2 gap-5 anim-monte" style={{ '--d': '150ms' }}>
          <Champ sombre label="Nom" name="nom" placeholder="Prénom Nom" required autoComplete="name" />
          <Champ sombre label="Email" name="email" type="email" placeholder="vous@mail.fr" required autoComplete="email" />
          <Champ sombre label="Téléphone" name="tel" type="tel" placeholder="06 00 00 00 00" autoComplete="tel" />
          <Champ sombre label="Date souhaitée" name="date" type="date" />
          <div className="sm:col-span-2"><Choix sombre legend="Type de séance" name="type" options={['Séance street offerte', 'Portrait', 'Mode street', 'Événement', 'Autre']} required value={type} onChange={setType} /></div>
          <div className="sm:col-span-2"><Champ sombre label="Lieu" name="lieu" placeholder="Ex. : Vieux-Nice" /></div>
          {type === 'Événement' && (
            <>
              <Champ sombre label="Nombre d'invités" name="invites" placeholder="Ex. : 60" inputMode="numeric" />
              <Champ sombre label="Horaires" name="horaires" placeholder="Ex. : 19 h – 22 h" />
            </>
          )}
          <div className="sm:col-span-2"><Champ sombre label="Message" name="message" as="textarea" placeholder="Ce que vous voulez montrer, l'ambiance, vos envies." required /></div>
          <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-ldj-gris">{PRIX_VISIBLES && type !== 'Séance street offerte' ? "La séance est confirmée à réception de l'acompte de 50 %." : 'Je vous confirme la date par e-mail.'}</p>
            <button type="submit" className="btn bg-ldj-rouge text-ldj-creme justify-center">Envoyer ma demande <span className="fl" aria-hidden="true">→</span></button>
          </div>
        </form>
      </section>
    </>
  );
}

export function ConfirmationLdj() {
  return (
    <>
      <Seo title="Demande envoyée · LDJ Capsule" path="/photo/reserver/merci" noindex />
      <section className="wrap min-h-[70svh] py-24 flex flex-col justify-center items-start">
        <span className="w-4 h-4 rounded-full bg-ldj-rouge rec mb-8" aria-hidden="true" />
        <h1 className="n-xl max-w-[16ch] anim-monte">Merci, votre demande est bien arrivée.</h1>
        <p className="lead mt-8 max-w-[44ch] text-ldj-creme/80 anim-monte" style={{ '--d': '120ms' }}>Votre messagerie s'est ouverte avec la demande pré-remplie : pensez à l'envoyer. Je vous réponds sous 24 à 48 h pour fixer la date ensemble.</p>
        <div className="mt-10 anim-monte" style={{ '--d': '220ms' }}><Btn to="/photo/series" tone="contour">En attendant, voir les séries</Btn></div>
      </section>
    </>
  );
}
