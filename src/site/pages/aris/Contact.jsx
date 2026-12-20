import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../../components/Seo';
import { CONTACT } from '../../data';
import { Champ, Choix, envoyerParMail } from '../../Formulaire';

export default function ContactAris() {
  const [type, setType] = useState('');
  const [budget, setBudget] = useState('');
  const [envoye, setEnvoye] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    envoyerParMail(`Nouveau projet — ${d.get('entreprise')}`, [
      ['Nom', d.get('nom')], ['Entreprise', d.get('entreprise')], ['Email', d.get('email')], ['Téléphone', d.get('tel')],
      ['Type de projet', type], ['Budget', budget], ['Délai', d.get('delai')], ['Description', d.get('description')],
    ]);
    setEnvoye(true);
  };
  return (
    <>
      <Seo title="Contact · ARIS ID" description="Parlons de votre projet d’identité de marque ou de maquettes d’interface. Réponse sous 24 à 48 h." path="/design/contact" />
      <section className="wrap pt-14 lg:pt-20 pb-24 lg:pb-32 grid lg:grid-cols-[1fr_1.25fr] gap-14 lg:gap-20">
        <div>
          <h1 className="h-xl anim-monte">Parlons de votre projet.</h1>
          <p className="lead text-aris-gris mt-6 max-w-[32ch] anim-monte" style={{ '--d': '120ms' }}>Quelques infos pour bien démarrer. Je vous réponds sous 24 à 48 h.</p>
          <ul className="mt-10 flex flex-col gap-3 text-lg anim-monte" style={{ '--d': '200ms' }}>
            <li><a href={`mailto:${CONTACT.email}`} className="link-u break-all">{CONTACT.email}</a></li>
            <li><a href={`tel:${CONTACT.telHref}`} className="link-u">{CONTACT.tel}</a></li>
            <li className="text-aris-gris">{CONTACT.ville}</li>
          </ul>
          <Link to="/photo/reserver" className="group mt-12 flex items-center justify-between gap-4 rounded-[20px] bg-ldj-fond text-ldj-creme p-6 anim-monte" style={{ '--d': '280ms' }}>
            <span><span className="block text-ldj-gris text-sm">Vous cherchez un photographe ?</span><span className="block mt-1 font-medium">Réserver une séance LDJ Capsule</span></span>
            <span className="text-ldj-rouge text-xl transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
          </Link>
        </div>

        {envoye ? (
          <div className="rounded-[28px] bg-aris-lilas/50 p-8 lg:p-12 flex flex-col justify-center" role="status">
            <p className="h-m">Merci !</p>
            <p className="mt-4 text-lg">Votre messagerie s'est ouverte avec votre demande pré-remplie : il ne reste qu'à l'envoyer. Je vous réponds sous 24 à 48 h.</p>
            <p className="mt-4 text-aris-gris">Rien ne s'est ouvert ? Écrivez-moi directement à <a className="underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</p>
            <button type="button" onClick={() => setEnvoye(false)} className="mt-8 link-u w-fit">← Revenir au formulaire</button>
          </div>
        ) : (
          <form onSubmit={submit} className="rounded-[28px] bg-aris-perle/40 p-6 sm:p-8 lg:p-10 grid sm:grid-cols-2 gap-5 anim-monte" style={{ '--d': '150ms' }}>
            <Champ label="Nom complet" name="nom" placeholder="Prénom Nom" required autoComplete="name" />
            <Champ label="Entreprise" name="entreprise" placeholder="Nom de l'entreprise" required autoComplete="organization" />
            <Champ label="Email" name="email" type="email" placeholder="vous@entreprise.fr" required autoComplete="email" />
            <Champ label="Téléphone" name="tel" type="tel" placeholder="06 00 00 00 00" autoComplete="tel" />
            <div className="sm:col-span-2"><Choix legend="Type de projet" name="type" options={['Branding & Identity', 'UI/UX Design', 'Autre']} required value={type} onChange={setType} /></div>
            <div className="sm:col-span-2"><Choix legend="Budget" name="budget" options={['Moins de 1 000 €', '1 000 – 3 000 €', 'Plus de 3 000 €']} required value={budget} onChange={setBudget} /></div>
            <div className="sm:col-span-2"><Champ label="Délai" name="delai" placeholder="Ex. : lancement en mars" required /></div>
            <div className="sm:col-span-2"><Champ label="Description du projet" name="description" as="textarea" placeholder="Parlez-moi de votre marque, de vos besoins, de vos envies." required /></div>
            <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
              <p className="text-sm text-aris-gris">Vos données servent uniquement à vous répondre.</p>
              <button type="submit" className="btn bg-aris-violet text-white justify-center">Envoyer la demande <span className="fl" aria-hidden="true">→</span></button>
            </div>
          </form>
        )}
      </section>
    </>
  );
}
