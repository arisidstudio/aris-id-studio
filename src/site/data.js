/* Contenu du site — refonte 2027 */

export const CONTACT = {
  email: 'helloarisidstudio@gmail.com',
  tel: '06 14 13 29 71',
  telHref: '+33614132971',
  ville: 'Nice, France',
};

export const RESEAUX = [
  ['Instagram ARIS ID', 'https://www.instagram.com/arisid_studio/'],
  ['Instagram LDJ Capsule', 'https://www.instagram.com/ldj_capsule/'],
  ['LinkedIn', 'https://www.linkedin.com/in/lut%C3%A9cia-rustico-011064213'],
];

/* ───────── ARIS ID — projets ───────── */
const P = '/images/projets';

// Blocs : grand (image principale), grille (2 ou 3 colonnes), large (pleine largeur),
// palette, logo (logo sur grille)
export const PROJECTS = [
  {
    slug: 'le-twist',
    nom: 'Le Twist',
    accroche: 'Une identité qui donne envie de trinquer, sans les clichés du bar.',
    sousTitre: 'Bartender à domicile, Lyon',
    resume: 'Une identité qui donne envie de trinquer, sans les clichés du bar.',
    livrablesCourts: 'Logo · Motif · Papeterie · Objets de marque',
    categories: ['branding'],
    etiquette: 'Branding & Identity',
    discipline: 'Identité visuelle', secteur: 'Événementiel', annee: '2026',
    couverture: { src: `${P}/le-twist/v2/lt-horizontal.webp`, fond: '#F2E5DD', fit: 'contain' },
    grande: { src: `${P}/le-twist/v2/lt-cover.webp`, fond: '#F2E5DD' },
    contexte: "Le Twist est la marque d'un bartender lyonnais qui apporte l'expérience d'un vrai bar à cocktails chez les gens : soirées privées, mariages, afterworks. Il forme aussi les futurs bartenders.",
    enjeu: 'Sortir des codes attendus du secteur (noir et doré, shakers qui volent, flammes) pour une image festive mais élégante, premium sans être snob.',
    approche: "Tout part du nom : le twist, c'est la danse, le zeste qu'on torsade au-dessus du verre et le petit plus inattendu. Le « i » du logo devient ce zeste, et ce symbole se décline sur tous les supports, du tablier à la carte des cocktails.",
    livrables: ['Logo', 'Symbole', 'Palette', 'Motif', 'Carte de visite'],
    blocs: [
      { type: 'logo', titre: 'Le logo', src: `${P}/le-twist/v2/lt-logo-grille.webp`, fond: '#FAF4F0' },
      { type: 'grille', titre: 'Les versions', format: 'paysage', images: [
        { src: `${P}/le-twist/v2/lt-symbole.webp`, legende: 'Le symbole : le zeste' },
        { src: `${P}/le-twist/v2/lt-horizontal.webp`, legende: 'Logo horizontal' },
      ] },
      { type: 'palette', titre: 'La palette', couleurs: [
        ['Corail', '#F96855'], ['Merlot', '#4E0109'], ['Corail profond', '#B83A2A'], ['Daylight', '#F2E5DD'], ['Crème', '#FAF4F0'], ['Fumée', '#8C7B76'], ['Blanc', '#FFFFFF'],
      ] },
      { type: 'grille', titre: 'Le motif', format: 'standard', images: [
        { src: `${P}/le-twist/v2/lt-motif-daylight.webp`, legende: 'Motif daylight' },
        { src: `${P}/le-twist/v2/lt-motif-corail.webp`, legende: 'Motif corail' },
        { src: `${P}/le-twist/v2/lt-motif-merlot.webp`, legende: 'Motif merlot' },
      ] },
      { type: 'grille', titre: 'La papeterie', format: 'paysage', images: [
        { src: `${P}/le-twist/v2/lt-carte-recto.webp`, legende: 'Carte de visite, recto' },
        { src: `${P}/le-twist/v2/lt-carte-verso.webp`, legende: 'Carte de visite, verso' },
      ] },
    ],
    resultat: "Une identité complète et un symbole, le zeste, qui se décline partout : du logo aux fonds de motif, jusqu'à la carte de visite.",
  },
  {
    slug: 'no-mag',
    nom: 'No Mag',
    accroche: 'Une marque ancrée dans la tech, qui refuse ses codes les plus attendus.',
    sousTitre: "Entreprise tech à l'âme de magazine",
    resume: 'Une marque ancrée dans la tech, qui refuse ses codes les plus attendus.',
    livrablesCourts: 'Logo · Motif damier · Réseaux sociaux',
    categories: ['branding'],
    etiquette: 'Branding & Identity',
    discipline: 'Identité de marque', secteur: 'Tech', annee: '2026',
    couverture: { src: '/images/site/nomag-logo-bleu.webp', fond: '#2566E9' },
    contexte: "NO mag-tech est une entreprise tech à l'âme de magazine. Elle propose des solutions technologiques, mais elle informe, analyse et raconte aussi l'actualité tech, avec un regard éditorial assumé.",
    enjeu: 'Porter ces deux univers sans les opposer : une marque reconnaissable, ancrée dans le monde tech, mais qui refuse ses codes les plus attendus.',
    approche: 'Chaque décision visuelle, du logo « no » en italique bold au motif damier, installe une présence forte et mémorable, sur tous les supports.',
    livrables: ['Logo', 'Motif damier', 'Édition', 'Site web', 'Signalétique', 'Objets de marque'],
    blocs: [
      { type: 'grille', titre: 'Le logo', format: 'portrait', images: [
        { src: '/images/site/nomag-logo-bleu.webp', legende: 'Logo sur bleu' },
        { src: '/images/site/nomag-logo-turquoise.webp', legende: 'Logo sur turquoise' },
      ] },
      { type: 'large', titre: "L'enseigne lumineuse", src: '/images/site/nomag-enseigne.webp' },
      { type: 'grille', titre: "L'édition et le site", format: 'portrait', images: [
        { src: '/images/site/nomag-break-news.webp', legende: 'Page éditoriale « Break News »' },
        { src: '/images/site/nomag-site-mobile.webp', legende: 'Site web sur mobile' },
      ] },
      { type: 'grille', titre: 'Les objets de marque', format: 'portrait', images: [
        { src: '/images/site/nomag-tote.webp', legende: 'Tote bag' },
        { src: '/images/site/nomag-sac.webp', legende: 'Sac à dos' },
      ] },
      { type: 'grille', titre: 'Au bureau', format: 'standard', images: [
        { src: '/images/site/nomag-dashboard.webp', legende: 'Dashboard sur ordinateur' },
        { src: '/images/site/nomag-cartes.webp', legende: 'Cartes de visite' },
      ] },
    ],
    resultat: "Une identité qui tient autant du magazine que de la tech : un logo et un motif damier qui se déclinent de l'écran jusqu'à la façade.",
  },
  {
    slug: 'on-the-house',
    nom: 'On the House',
    accroche: 'Un bar privé qui se vit comme à la maison : élégant, chaleureux, sur mesure.',
    sousTitre: 'Bartender privé et consultant',
    resume: 'Un bar privé qui se vit comme à la maison : élégant, chaleureux, sur mesure.',
    livrablesCourts: 'Logo · Motif · Papeterie · Accessoires',
    categories: ['branding'],
    etiquette: 'Branding & Identity',
    discipline: 'Identité de marque', secteur: 'Événementiel', annee: '2026',
    couverture: { src: `${P}/on-the-house/oth-logo-bordeaux.webp`, fond: '#5A1A22' },
    grande: { src: `${P}/on-the-house/oth-cover.webp`, fond: '#5A1A22' },
    contexte: 'On the House est une marque de bartending privé et de conseil : des cocktails servis chez vous, avec le soin d’un grand bar.',
    enjeu: 'Créer une image haut de gamme sans être distante, à la hauteur d’un service sur mesure et de sa promesse : « Good drinks, better company ».',
    approche: 'Un logo en arche, une écriture script élégante et un motif tiré du verre à cocktail, déclinés en trois couleurs sur la papeterie, les accessoires et le web.',
    livrables: ['Logo', 'Déclinaisons couleur', 'Motif', 'Papeterie', 'Accessoires', 'Fonds web'],
    blocs: [
      { type: 'grille', titre: 'Le logo', format: 'portrait', images: [
        { src: `${P}/on-the-house/oth-logo-beige.webp`, legende: 'Sur beige' },
        { src: `${P}/on-the-house/oth-logo-bordeaux.webp`, legende: 'Sur bordeaux' },
        { src: `${P}/on-the-house/oth-logo-marron.webp`, legende: 'Sur marron' },
      ] },
      { type: 'grille', titre: 'Le motif', format: 'standard', images: [
        { src: `${P}/on-the-house/oth-motif-bordeaux.webp`, legende: 'Fond bordeaux' },
        { src: `${P}/on-the-house/oth-motif-marron.webp`, legende: 'Fond marron' },
        { src: `${P}/on-the-house/oth-fond-web.webp`, legende: 'Fond web' },
      ] },
      { type: 'large', titre: 'Le logo gaufré sur cuir', src: `${P}/on-the-house/oth-cuir.webp`, ratio: 'aspect-[4/5] md:aspect-[5/4]' },
      { type: 'grille', titre: 'Le coffret et le service', format: 'portrait', images: [
        { src: `${P}/on-the-house/oth-coffret.webp`, legende: 'Le coffret du bartender' },
        { src: `${P}/on-the-house/oth-seau.webp`, legende: 'Seau à champagne et serviette' },
      ] },
      { type: 'grille', titre: 'La carte et les détails', format: 'portrait', images: [
        { src: `${P}/on-the-house/oth-carte.webp`, legende: 'La carte des cocktails' },
        { src: `${P}/on-the-house/oth-sous-verre.webp`, legende: 'Sous-verre en pierre' },
      ] },
    ],
    resultat: 'Une identité chaleureuse et raffinée, qui fait de chaque soirée un moment de grand bar, jusque dans les moindres détails.',
  },
  {
    slug: 'spicy-20s',
    nom: "Spicy 20's",
    accroche: "Une flamme, du rouge, et une promesse simple : « Let's make it spicy! »",
    sousTitre: 'Podcast sur la vingtaine',
    resume: "Une flamme, du rouge, et une promesse : « Let's make it spicy! »",
    livrablesCourts: 'Logo · Icône · Motif · Goodies',
    categories: ['branding'],
    etiquette: 'Branding & Identity',
    discipline: 'Branding · Direction artistique', secteur: 'Podcast', annee: '2025',
    couverture: { src: '/images/sp-logo.webp', fond: '#D00500' },
    contexte: "Spicy 20's est le concept d'un podcast imaginé comme un miroir brut et authentique de la vingtaine : entre journal intime, manifeste générationnel et safe space sans filtre.",
    enjeu: 'Créer une identité forte et distinctive pour un podcast qui parle vrai, qui bouscule et qui résonne avec les jeunes adultes, capable de vivre sur tous les supports : cover, réseaux, motion, print.',
    approche: 'Oser plus, sortir des codes commerciaux et parler avec ses tripes : une flamme pour logo, un rouge franc, et des visuels pensés comme des émotions, des cris ou des réflexions.',
    livrables: ['Logo', 'Icône', 'Couleurs', 'Typographies', 'Motif', 'Goodies'],
    blocs: [
      { type: 'grille', titre: 'Le logo', format: 'standard', images: [
        { src: '/images/sp-logo.webp', legende: 'Logo en lettres de feu' },
        { src: '/images/sp-icone.webp', legende: 'Icône S en flamme' },
      ] },
      { type: 'palette', titre: 'La palette', couleurs: [['Rouge', '#D00500'], ['Framboise', '#DF0C42'], ['Moutarde', '#FEBB43'], ['Crème', '#F3E2B0']] },
      { type: 'grille', titre: 'Charte et motif', format: 'standard', images: [
        { src: '/images/sp-charte.webp', legende: 'Couleurs, dégradés et typographies' },
        { src: '/images/sp-motif.webp', legende: 'Motif ton sur ton' },
      ] },
      { type: 'large', titre: "Les stickers Spicy 20's", src: '/images/sp-stickers.webp' },
      { type: 'grille', titre: 'Les goodies', format: 'standard', images: [
        { src: '/images/sp-cup.webp', legende: 'Gobelet' },
        { src: '/images/sp-notebook.webp', legende: 'Carnet' },
        { src: '/images/sp-tote.webp', legende: 'Tote bag' },
        { src: '/images/sp-bottle.webp', legende: 'Bouteille' },
      ] },
    ],
    resultat: 'Une identité brute et assumée, qui vit aussi bien en cover de podcast que sur un t-shirt, un carnet ou un gobelet.',
  },
  {
    slug: 'tic-tac',
    nom: 'Tic Tac',
    accroche: "Une identité qui joue, à l'image de sa promesse : créer, surprendre, impacter.",
    sousTitre: 'Duo créatif',
    resume: 'Une identité qui joue : créer, surprendre, impacter.',
    livrablesCourts: 'Logo · Motifs · Papeterie · Réseaux sociaux',
    categories: ['branding'],
    etiquette: 'Branding & Identity',
    discipline: 'Identité visuelle', secteur: 'Agence créative', annee: '2025',
    couverture: { src: '/images/tt-logo-1.webp', fond: '#77016F' },
    contexte: 'Tic&Tac est un duo créatif formé pour rendre le design plus accessible, plus fun et plus impactant.',
    enjeu: "Concevoir l'identité complète d'une micro-agence : incarner l'esprit de collaboration, l'énergie positive et une vision partagée, sur tous les supports, du digital au print en passant par les réseaux et les goodies.",
    approche: 'Créer une marque à deux voix : traduire visuellement une énergie partagée et une vraie complicité créative, dans un univers pétillant, jeune et mémorable.',
    livrables: ['Logo', 'Couleurs', 'Typographies', 'Motifs', 'Papeterie', 'Réseaux sociaux'],
    blocs: [
      { type: 'grille', titre: 'Le logo', format: 'standard', images: [
        { src: '/images/tt-logo-1.webp', legende: 'Logo sur violet' },
        { src: '/images/tt-logo-2.webp', legende: 'Logo sur corail' },
      ] },
      { type: 'palette', titre: 'La palette', couleurs: [['Violet', '#77016F'], ['Corail', '#ED7668'], ['Crème', '#FCE7B4']] },
      { type: 'grille', titre: 'Typographies, motifs et slogan', format: 'standard', images: [
        { src: '/images/tt-typo.webp', legende: 'Super Woobly et Poppins' },
        { src: '/images/tt-motifs.webp', legende: 'Motifs ondulés' },
        { src: '/images/tt-slogan.webp', legende: 'Créer, surprendre, impacter' },
      ] },
      { type: 'large', titre: 'Papier à en-tête et enveloppe', src: '/images/tt-papier.webp' },
      { type: 'grille', titre: 'La papeterie', format: 'standard', images: [
        { src: '/images/tt-cartes.webp', legende: 'Cartes de visite recto verso' },
        { src: '/images/tt-logo-papier.webp', legende: 'Logo imprimé sur papier' },
      ] },
      { type: 'grille', titre: 'Les déclinaisons', format: 'portrait', images: [
        { src: '/images/tt-post-1.webp', legende: 'Publication' },
        { src: '/images/tt-story.webp', legende: 'Gabarit de story' },
      ] },
    ],
    resultat: "Une identité pétillante et cohérente, qui fait entendre deux voix d'un même élan, du papier à en-tête aux réseaux sociaux.",
  },
  {
    slug: 'cherry-cherie',
    nom: 'Cherry Chérie',
    accroche: 'Une appli qui accompagne le cycle menstruel avec douceur, fun et sororité.',
    sousTitre: 'Application de suivi du cycle',
    resume: 'Un univers rassurant et moderne, pour une appli et une marque lifestyle.',
    livrablesCourts: "Logo · Couleurs · Icône d'app",
    categories: ['branding', 'uiux'],
    etiquette: 'Branding & Identity · UI/UX',
    discipline: 'Identité visuelle · App', secteur: 'Bien-être', annee: '2025',
    couverture: { src: `${P}/cherry-cherie/CC-logo.webp`, fond: '#FFFFFF' },
    contexte: "Cherry Chérie est une application pensée pour accompagner les femmes dans leur cycle menstruel. Elle mêle gamification, self-care et design émotionnel, au service d'une expérience bien-être libératrice, éducative et stylée.",
    enjeu: 'Construire un univers rassurant mais moderne, frais sans être enfantin, et assez modulable pour vivre à la fois dans une appli mobile et comme une marque lifestyle forte.',
    approche: "Un branding au croisement de la tech féminine et du bien-être intime : un monogramme de deux cerises, un rouge cerise et un rose tendre, et une vraie attention à l'expérience émotionnelle des utilisatrices.",
    livrables: ['Logo', 'Monogramme', 'Couleurs', 'Typographies', "Icône d'app", 'Réseaux sociaux'],
    blocs: [
      { type: 'grille', titre: 'Le logo', format: 'standard', images: [
        { src: `${P}/cherry-cherie/CC-pres-logo.webp`, legende: 'Composition du logo' },
        { src: `${P}/cherry-cherie/CC-pres-logo-2.webp`, legende: 'Logotype et slogan' },
      ] },
      { type: 'grille', titre: 'Couleurs et typographie', format: 'standard', images: [
        { src: `${P}/cherry-cherie/CC-couleurs.webp`, legende: 'Les couleurs' },
        { src: `${P}/cherry-cherie/CC-typos.webp`, legende: 'Les typographies' },
      ] },
      { type: 'grille', titre: "L'application", format: 'standard', images: [
        { src: `${P}/cherry-cherie/CC-icone.webp`, legende: 'Le monogramme', fit: 'contain', fond: '#FFFFFF' },
        { src: `${P}/cherry-cherie/CC-favicon.webp`, legende: "L'icône sur l'écran d'accueil" },
      ] },
      { type: 'grille', titre: 'Les réseaux sociaux', format: 'portrait', images: [
        { src: `${P}/cherry-cherie/CC-post-1.webp`, legende: '« Fini de subir ton cycle ! »' },
        { src: `${P}/cherry-cherie/CC-post-2.webp`, legende: '« Comprenez vos phases »' },
      ] },
    ],
    resultat: "Une identité rassurante et moderne, fraîche sans être enfantine, qui tient aussi bien sur l'écran d'un téléphone qu'en marque lifestyle.",
  },
  {
    slug: 'the-morning-party',
    nom: 'The Morning Party',
    accroche: "Une identité vibrante qui capte l'énergie de l'aube, entre musique électro et culture urbaine.",
    sousTitre: 'Soirée électro au lever du jour',
    resume: "L'énergie de l'aube, dans un univers frais et festif.",
    livrablesCourts: 'Logo · Affiches · Goodies',
    categories: ['branding'],
    etiquette: 'Branding & Identity',
    discipline: 'Direction artistique · Logo', secteur: 'Événementiel', annee: '2025',
    couverture: { src: `${P}/the-morning-party/TMP-logo-1.webp`, fond: '#DE96BA' },
    contexte: 'The Morning Party est une soirée qui allie ambiance matinale, musique électro et culture urbaine.',
    enjeu: 'Créer une direction artistique forte et cohérente pour un événement alternatif, avec une charte capable de se décliner sur les affiches, les réseaux sociaux, le merchandising et les habillages numériques.',
    approche: "Capter l'énergie de l'aube et la traduire en un univers frais, festif et marquant : une DA expressive, au style plus punchy, construite autour d'un concept simple.",
    livrables: ['Logo', 'Déclinaisons couleur', 'Affiches', 'Réseaux sociaux', 'Goodies', 'Merchandising'],
    blocs: [
      { type: 'grille', titre: 'Le logo', format: 'portrait', images: [
        { src: `${P}/the-morning-party/TMP-logo-1.webp`, legende: 'Sur rose' },
        { src: `${P}/the-morning-party/TMP-logo-2.webp`, legende: 'Sur pêche' },
        { src: `${P}/the-morning-party/TMP-logo-3.webp`, legende: 'Sur turquoise' },
      ] },
      { type: 'grille', titre: 'Les réseaux sociaux', format: 'portrait', images: [
        { src: `${P}/the-morning-party/TMP-post-1.webp`, legende: '« Arrive sur Nice »' },
        { src: `${P}/the-morning-party/TMP-post-2.webp`, legende: 'Publication' },
      ] },
      { type: 'large', titre: 'Les gobelets', src: `${P}/the-morning-party/TMP-goodies-3.webp` },
      { type: 'grille', titre: 'Les goodies', format: 'standard', images: [
        { src: `${P}/the-morning-party/TMP-goodies-1.webp`, legende: 'Bonnet' },
        { src: `${P}/the-morning-party/TMP-goodies-2.webp`, legende: 'Casquette' },
        { src: `${P}/the-morning-party/TMP-goodies-5.webp`, legende: 'Porte-clés' },
      ] },
      { type: 'grille', format: 'standard', images: [
        { src: `${P}/the-morning-party/TMP-goodies-6.webp`, legende: 'Stickers' },
        { src: `${P}/the-morning-party/TMP-goodies-7.webp`, legende: 'T-shirt' },
      ] },
      { type: 'grille', format: 'portrait', images: [
        { src: `${P}/the-morning-party/TMP-goodies-4.webp`, legende: 'Polo' },
        { src: `${P}/the-morning-party/TMP-goodies-8.webp`, legende: 'Tote bag' },
      ] },
    ],
    resultat: "Un univers frais, festif et punchy, construit autour d'un concept simple, qui se décline de l'affiche au merch.",
  },
];

export const getProject = (slug) => PROJECTS.find((p) => p.slug === slug);
export const nextProject = (slug) => {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i + 1) % PROJECTS.length];
};

export const METHODE = [
  ['A', 'Ancrer', 'Je comprends votre activité, vos clients et ce qui vous distingue.'],
  ['R', 'Régler', 'Je fixe le cap : positionnement, ton, direction visuelle.'],
  ['I', 'Identifier', 'Je crée l’identité ou les maquettes, puis on les affine ensemble.'],
  ['S', 'Simplifier', 'Je livre des fichiers clairs et un guide pour que tout reste cohérent.'],
];

export const FAQ = [
  ['Combien coûte un projet ?', 'Chaque projet est différent, le tarif dépend de vos besoins. Écrivez-moi pour en parler : je vous envoie un devis sur mesure, gratuit et sans engagement.'],
  ['Combien de temps ça prend ?', 'Comptez au moins deux semaines, pour une identité comme pour des maquettes. Si c’est urgent, le délai peut être raccourci.'],
  ['Vous développez aussi le site ?', 'Non. Je conçois les maquettes, prêtes à être développées par votre équipe ou votre développeur.'],
  ['On peut travailler à distance ?', 'Oui. Je suis basée à Nice et je travaille avec des clients partout en France.'],
  ['Et si j’ai aussi besoin de photos ?', 'LDJ Capsule, mon studio photo, s’en charge. Identité et images restent cohérentes.'],
];

/* ───────── LDJ Capsule — séries ───────── */
const L = '/images/ldj';
const serie = (slug, nom, type, texte, plan, nb) => ({
  slug, nom, type, lieu: 'Nice', annee: '2026', texte,
  couverture: `${L}/${slug}-1.webp`,
  plan: plan.map((ligne) => ligne.map((n) => `${L}/${slug}-${n}.webp`)),
  nb,
});

// plan : 1re ligne = pleine largeur, 2e = deux verticales, puis lignes suivantes
export const SERIES = [
  serie('tchacksy', 'Tchacksy', 'Mode street', 'Une séance mode street dans le métro et les galeries de Nice : un manteau rouge, des escaliers mécaniques et les lumières de la ville.', [[2], [3, 4], [5, 6, 1]], 6),
  serie('ahmed', 'Ahmed', 'Portrait', 'Un portrait en studio sur fond crème : costume, montre et attitude posée, pour une image élégante et assurée.', [[2], [3, 4], [5, 1]], 5),
  serie('epiphanie', 'Epiphanie', 'Mode street', 'Une séance mode street dans les galeries et les escaliers de Nice Étoile, entre lumières dorées et décors de Noël.', [[2], [3, 4], [5, 6, 7], [8, 9], [10, 11, 12], [13, 14]], 14),
  serie('repas-de-noel', 'Repas de Noël', 'Événement', "Le repas de Noël d'une équipe à Nice : raclette, cadeaux et fous rires, saisis sur le vif tout au long de la soirée.", [[2], [3, 4], [5, 6, 1]], 6),
  serie('ellyn', 'Ellyn', 'Mode street', 'Une balade de nuit dans les rues de Nice : pull rouge, bonnet camouflage et beaucoup d’énergie devant l’objectif.', [[2], [3, 4], [5, 6, 1]], 6),
  serie('lilian', 'Lilian', 'Mode street', 'Une séance de nuit au flash dans les rues de Nice, avec les bancs, les grilles et les portes colorées comme terrain de jeu.', [[2], [3, 4], [5, 6, 1]], 6),
  serie('ilona', 'Ilona', 'Mode street', 'Une séance de nuit entre le marché de Noël et les escaliers du Vieux-Nice : veste en cuir, jean large et lumière chaude.', [[2], [3, 4], [5, 6, 1]], 6),
  serie('noel-a-nice', 'Noël à Nice', 'Événement', 'Les illuminations de Noël à Nice, la nuit : la grande roue, la façade des Galeries Lafayette et les rues en fête.', [[2], [3, 4], [5, 6]], 6),
  serie('lutecia', 'Lutécia', 'Portrait', 'Un portrait en studio sur fond rouge, avec une lumière de fenêtre : veste en cuir, bonnet et t-shirt « Stay Spicy ».', [[2], [3, 4], [5, 1]], 5),
];

// Ordre de la grille Séries (maquette)
export const SERIES_GRILLE = ['tchacksy', 'ahmed', 'noel-a-nice', 'epiphanie', 'repas-de-noel', 'lutecia', 'ellyn', 'lilian', 'ilona'];
// Ordre du ruban « Dernières séries »
export const SERIES_RUBAN = ['lilian', 'epiphanie', 'ellyn', 'ilona', 'tchacksy', 'ahmed', 'repas-de-noel', 'noel-a-nice', 'lutecia'];

export const getSerie = (slug) => SERIES.find((s) => s.slug === slug);
export const nextSerie = (slug) => {
  const i = SERIES.findIndex((s) => s.slug === slug);
  return SERIES[(i + 1) % SERIES.length];
};

// Tarifs masqués pour le moment (passer à true pour les réafficher)
export const PRIX_VISIBLES = false;

// Offre en cours
export const OFFRE = {
  active: true,
  titre: 'Votre séance photo street, offerte.',
  accroche: 'Pour les fêtes, offrez-vous (ou offrez à un proche) une séance photo street à Nice. Seul(e), à deux ou entre amis.',
  duree: '30 min à 1 h',
  photos: '5 retouchées',
  dates: 'Du 21/12 au 02/01',
  image: '/images/ldj/epiphanie-10.webp',
};

export const SEANCES = [
  { id: 'portrait', ref: 'PORTRAIT', nom: 'Portrait', citation: 'Pour vous montrer tel que vous êtes.', pour: 'Profil pro, artiste, créatif', duree: '1 h', tirages: '5 retouchées', livraison: '7 jours', prix: 'Dès 150 €', image: `${L}/ahmed-1.webp` },
  { id: 'street', ref: 'STREET', nom: 'Mode street', citation: 'La rue comme décor, votre style au centre.', pour: 'Une tenue, une marque, un projet', duree: '1 h 30 · 2 tenues', tirages: '10 retouchées', livraison: '10 jours', prix: 'Dès 220 €', image: `${L}/ellyn-1.webp` },
  { id: 'evenement', ref: 'ÉVÉNEMENT', nom: 'Événement', citation: "L'ambiance, les gens, les moments forts.", pour: 'Coworkings, soirées', duree: '2 h sur place', tirages: 'À la demande', livraison: '10 jours', prix: 'Dès 300 €', image: `${L}/repas-de-noel-1.webp` },
];

export const TEMOIGNAGES = [
  { nom: 'Alice Pilastre', role: 'Ostéopathe animale, CEO Les Centauresses', photo: '/images/tm-alice.webp', court: 'Son travail est esthétique, cohérent et fidèle à nos intentions.', texte: "Lutecia a très rapidement compris notre philosophie et l'identité du projet. Son travail est esthétique, cohérent et fidèle à nos intentions. En plus d'être créative, elle a été rapide, efficace et agréable dans les échanges. Merci pour ce beau travail qui reflète parfaitement l'univers des Centauresses." },
  { nom: 'Thalaïna Teixeira', role: 'Chargée de communication, CEO Thalaïna Com', photo: '/images/tm-thalaina.webp', court: "Elle a su comprendre exactement l'univers que je voulais transmettre.", texte: "Lutecia a su comprendre exactement l'univers que je voulais transmettre et le retranscrire à travers un logo et des déclinaisons cohérentes et professionnelles. J'ai énormément apprécié sa patience et son implication, peaufinant chaque détail jusqu'au résultat parfait. Un vrai plaisir de collaborer avec elle." },
  { nom: 'Marion de Souza', role: 'Graphiste & IA Addict, CEO Branding for All', photo: '/images/tm-marion.webp', court: 'Du 10/10, je la recommande sans hésiter.', texte: "J'ai collaboré avec Lutecia sur plusieurs projets IA et design : créative, réactive et investie à 100 %, elle aborde chaque projet avec sérieux et professionnalisme. Le résultat est toujours propre, de qualité, et à la hauteur des attentes. Du 10/10, je la recommande sans hésiter." },
];
