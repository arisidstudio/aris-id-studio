import './site/site.css';
import { ViteReactSSG } from 'vite-react-ssg';
import Layout from './site/Layout.jsx';
import Porte from './site/pages/Porte.jsx';
import AccueilAris from './site/pages/aris/Accueil.jsx';
import ProjetsAris from './site/pages/aris/Projets.jsx';
import EtudeDeCas from './site/pages/aris/Etude.jsx';
import ServicesAris from './site/pages/aris/Services.jsx';
import ContactAris from './site/pages/aris/Contact.jsx';
import AccueilLdj from './site/pages/ldj/Accueil.jsx';
import { SeriesLdj, SerieLdj } from './site/pages/ldj/Series.jsx';
import { SeancesLdj, ReserverLdj, ConfirmationLdj } from './site/pages/ldj/Seances.jsx';
import APropos from './site/pages/commun/APropos.jsx';
import Legal from './site/pages/commun/Legal.jsx';
import NotFound from './site/pages/commun/NotFound.jsx';

const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Porte /> },
      { path: 'design', element: <AccueilAris /> },
      { path: 'design/projets', element: <ProjetsAris /> },
      { path: 'design/projets/:slug', element: <EtudeDeCas /> },
      { path: 'design/services', element: <ServicesAris /> },
      { path: 'design/contact', element: <ContactAris /> },
      { path: 'photo', element: <AccueilLdj /> },
      { path: 'photo/series', element: <SeriesLdj /> },
      { path: 'photo/series/:slug', element: <SerieLdj /> },
      { path: 'photo/seances', element: <SeancesLdj /> },
      { path: 'photo/reserver', element: <ReserverLdj /> },
      { path: 'photo/reserver/merci', element: <ConfirmationLdj /> },
      { path: 'a-propos', element: <APropos /> },
      { path: 'mentions-legales', element: <Legal /> },
      { path: '*', element: <NotFound /> },
    ],
  },
];

export const createRoot = ViteReactSSG({ routes });
