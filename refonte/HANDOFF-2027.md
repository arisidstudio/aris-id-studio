# Refonte 2027 — intégration des maquettes Figma

Branche : `refonte-2027` (preview Vercel). Le site en ligne (`main`) ne bouge pas avant validation.

Source visuelle : Figma `KkwwX1w3gF5Eo5RuaiqyxN`.
- Desktop : pages 10 (Porte 22:24), 11 (ARIS 22:25), 12 (LDJ 22:26), 13 (Commun 22:27)
- Mobile : pages 14 (ARIS 123:10), 15 (LDJ 123:11), 16 (Commun 123:12)

## Routes
| Route | Page |
|---|---|
| `/` | Porte d'entrée (rideau puis 2 portes ; mobile : 2 moitiés plein écran) |
| `/design` | Accueil ARIS ID |
| `/design/projets`, `/design/projets/:slug` | Projets / étude de cas (blocs) |
| `/design/services`, `/design/contact` | Services / Contact |
| `/photo` | Accueil LDJ Capsule |
| `/photo/series`, `/photo/series/:slug` | Séries / série |
| `/photo/seances`, `/photo/reserver` | Séances / réservation (+ confirmation) |
| `/a-propos`, `/mentions-legales`, `*` | Commun |

Anciennes URL (`/projets…`, `/services`, `/contact`) redirigées vers `/design/…` dans `vercel.json`.

## Tokens
ARIS : fond #FFFFFF, encre #212121, violet #A141AF, jaune #FFD338, gris #6E6A70, perle #E5E3E3, prune #2A1530, lilas #EBDDF0.
LDJ : fond #0B0B0B, rouge #E0251B, crème #F6F1EB, gris #8C8680, surface #1A1717, kraft #CDBFA8.
Polices : Clash Display (titres ARIS), Excon (texte), Archivo Narrow Bold (titres LDJ), Syne Mono (labels).

## Animations (code, pas Figma)
- Sections : apparition au scroll (IntersectionObserver), désactivée si `prefers-reduced-motion`.
- Projets / séries de l'accueil : ruban qui défile seul en boucle, pause au toucher, glissable.
- Obturateur LDJ lié au scroll ; viseur qui suit la souris (desktop) / défile seul (mobile).

## Images à récupérer
- On the House, nouvelles images No Mag et Le Twist : uploadées dans Figma, originaux à demander à Lutécia.
- Photos LDJ : Bureau > LDJ_Capsule (sélection dans la conversation).
