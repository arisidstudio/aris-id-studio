import { Seo } from '../../../components/Seo';

const A = ({ titre, children }) => (
  <section className="py-8 border-t border-aris-perle grid md:grid-cols-[260px_1fr] gap-4 md:gap-10">
    <h3 className="font-display font-semibold text-xl">{titre}</h3>
    <div className="min-w-0 flex flex-col gap-3 text-[17px] leading-relaxed text-aris-encre/85">{children}</div>
  </section>
);
const L = ({ items }) => <ul className="flex flex-col gap-2 list-disc pl-5 marker:text-aris-violet">{items.map((x) => <li key={x}>{x}</li>)}</ul>;
const AC = '[à compléter]';

export default function Legal() {
  return (
    <>
      <Seo title="Mentions légales et CGV · ARIS ID Studio" description="Mentions légales et conditions générales de vente d’ARIS ID Studio (design) et LDJ Capsule (photographie)." path="/mentions-legales" />
      <section className="wrap pt-14 lg:pt-20 pb-24 max-w-[1100px]">
        <h1 className="h-xl anim-monte">Mentions légales<br />& CGV</h1>

        <h2 className="h-m mt-16 mb-4 text-aris-violet">Mentions légales</h2>
        <A titre="Éditeur du site">
          <p>ARIS ID Studio, Lutécia Rustico, {AC} (statut juridique), SIRET {AC}, Nice, France.</p>
          <p>Contact : <a className="underline" href="mailto:helloarisidstudio@gmail.com">helloarisidstudio@gmail.com</a>. Directrice de la publication : Lutécia Rustico.</p>
        </A>
        <A titre="Hébergement"><p>Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis.</p></A>
        <A titre="Propriété intellectuelle"><p>Les textes, images, logos et créations présentés sur ce site sont protégés par le droit d'auteur. Toute reproduction sans accord écrit est interdite.</p></A>

        <h2 id="cgv" className="h-m mt-16 mb-4 text-aris-violet scroll-mt-28">Conditions générales de vente</h2>
        <A titre="1. Prestataire">
          <p>ARIS ID Studio, Lutécia Rustico, {AC} (statut juridique), SIRET {AC}, Nice, France. Contact : helloarisidstudio@gmail.com.</p>
          <p>Les présentes conditions s'appliquent à toutes les prestations d'ARIS ID Studio : design (identité de marque, maquettes d'interface) sous le nom ARIS ID, et photographie sous le nom LDJ Capsule.</p>
        </A>
        <A titre="2. Devis et commande"><L items={['Chaque prestation fait l’objet d’un devis, valable 30 jours.', 'La commande est ferme à la signature du devis et au versement de l’acompte.', 'Toute demande hors devis fait l’objet d’un devis complémentaire.']} /></A>
        <A titre="3. Tarifs et paiement"><L items={['Prix en euros, TVA de 20 % incluse.', 'Design : acompte de 50 % à la commande, solde à la livraison des fichiers finaux.', 'Photo : acompte de 50 % avant la séance, solde à la livraison des photos.', 'Moyen de paiement : virement bancaire.', 'Clients professionnels : tout retard de paiement entraîne des pénalités au taux d’intérêt légal multiplié par trois, et une indemnité forfaitaire de 40 € pour frais de recouvrement.']} /></A>
        <A titre="4. Prestations design (ARIS ID)"><L items={['Délai : au moins deux semaines à partir de la réception de l’acompte et des éléments du client. Un délai plus court peut être accordé en cas d’urgence, avec une majoration de 25 % du montant du devis, indiquée sur le devis avant acceptation.', 'Deux séries de modifications sont incluses. Chaque modification supplémentaire est facturée 15 €.', 'Le client fournit les contenus nécessaires (textes, logos existants, informations) et en garantit les droits.', 'Les fichiers finaux sont remis après paiement du solde.']} /></A>
        <A titre="5. Séances photo (LDJ Capsule)"><L items={['La date est réservée à réception de l’acompte.', 'Annulation par le client au moins 7 jours avant la séance : l’acompte est remboursé.', 'Annulation par le client moins de 7 jours avant la séance : l’acompte reste acquis, sans remboursement.', 'Report : possible une fois sans frais, si demandé au moins 7 jours avant la séance.', 'Retard du client : la séance se termine à l’heure prévue.', 'Annulation par la photographe (maladie, météo empêchant une séance en extérieur) : report à une date proche, ou remboursement intégral de l’acompte.', 'Après la séance, le client choisit dans une galerie de prévisualisation les photos à retoucher, dans la limite prévue par sa formule. La photographe les retouche ensuite. Les fichiers bruts ne sont pas remis.', `Livraison par galerie en ligne privée, accessible ${AC} jours. Le client télécharge ses photos dans ce délai.`]} /></A>
        <A titre="6. Droits d'auteur, design"><L items={['Après paiement complet, ARIS ID Studio cède au client les droits de reproduction, de représentation et d’adaptation sur les créations finales validées, pour tous supports, pour le monde entier et pour la durée légale de protection.', 'Les propositions non retenues et les fichiers de travail restent la propriété d’ARIS ID Studio.', 'ARIS ID Studio peut présenter le projet dans son portfolio et sur ses réseaux, sauf refus écrit du client ou accord de confidentialité.']} /></A>
        <A titre="7. Droits d'utilisation, photo">
          <p>La photographe reste l'auteure des images. Le client reçoit une licence d'utilisation, selon son profil :</p>
          <div className="overflow-x-auto -mx-1">
            <table className="w-full min-w-[520px] text-[15px] border-collapse">
              <thead><tr className="text-left">{['Usage', 'Particulier', 'Professionnel (marque, coworking, organisateur)'].map((h) => <th key={h} className="py-3 pr-4 border-b border-aris-encre/20 font-medium">{h}</th>)}</tr></thead>
              <tbody>
                {[['Usage personnel, réseaux sociaux personnels', 'Inclus', 'Inclus'], ["Communication de l'entreprise : site, réseaux, newsletter, supports internes", 'Non', 'Inclus, France, sans limite de durée'], ['Publicité payante, affichage, packaging, revente', 'Non', 'Sur devis']].map((r) => (
                  <tr key={r[0]}>{r.map((c, i) => <td key={i} className="py-3 pr-4 border-b border-aris-perle align-top">{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <L items={['Mention « Photo : LDJ Capsule » ou @ldj_capsule dès que le support le permet.', 'Recadrage autorisé. Toute retouche ou filtre qui dénature l’image est interdit sans accord.', 'Revente des photos à un tiers interdite.', 'La photographe peut utiliser les images pour son portfolio et ses réseaux, sauf refus écrit du client.']} />
        </A>
        <A titre="8. Droit à l'image"><L items={['Le client autorise la photographe à le photographier dans le cadre de la séance.', 'Pour un événement, l’organisateur informe les participants de la présence d’une photographe. Une personne qui refuse d’être publiée voit ses photos retirées de la diffusion.', 'Toute photo d’un mineur nécessite l’accord écrit de ses représentants légaux.']} /></A>
        <A titre="9. Responsabilité et force majeure"><L items={['ARIS ID Studio ne peut être tenu responsable d’un retard causé par un retard du client (contenus, validations, paiement).', 'En cas de perte accidentelle des fichiers avant livraison, la responsabilité est limitée au remboursement des sommes versées.', 'Aucune partie n’est responsable d’un manquement dû à un cas de force majeure.']} /></A>
        <A titre="10. Données personnelles"><p>Les données transmises (nom, email, téléphone) servent uniquement à traiter la demande et la prestation. Elles ne sont jamais cédées. Le client peut demander leur suppression à helloarisidstudio@gmail.com.</p></A>
        <A titre="11. Litiges"><L items={['Droit français applicable.', 'À défaut d’accord amiable, compétence des tribunaux de Nice.']} /></A>
      </section>
    </>
  );
}
