# CM2S International · maquette v1

Maquette du futur site de CM2S International (bureau d'étude, réalisation de projets industriels, négoce), faite à partir de https://www.cm2s.fr.
Adresse de la maquette : https://cm2s-maquette.vercel.app

## Ce que contient la maquette

- **Accueil** : ouverture « De l'étude à la réalisation », puis le moment de l'accueil, le **skid éclaté** : en défilant, un skid de pompage se sépare en cinq couches, chacune nommée par un métier de CM2S. Toucher une couche choisit ce métier pour la demande d'étude. Suivent le négoce, la carte des implantations, « Pour qui » et le grand appel final.
- **Études** : études et conseil, missions, trois continents, équipe mixte et réseau.
- **Réalisation** : les sept savoir-faire, un skid de bout en bout, la maintenance (vraies photos du site actuel).
- **Négoce** : moteurs et alternateurs jusqu'à plusieurs MW, la gamme, les photos de matériels, l'export et l'import.
- **Contact** : coordonnées, puis une demande en trois étapes (métier, projet, coordonnées), avec un récapitulatif.
- **404** : « Cote hors tolérance ».

Direction artistique « Plan d'exécution » : bleu de plan #183A63, calque #EEF2F5, encre #0F2744, orange de signalisation #F26A1B. Titres en Archivo, texte en Public Sans (polices hébergées avec le site).

## Fiche : ce que le client doit fournir (à compléter)

- **Mentions légales** : raison sociale exacte, forme juridique, capital, SIRET, RCS, directeur de la publication : à compléter.
- **Hébergeur** : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse donnée par la politique de confidentialité de Vercel) ; à reporter dans les mentions légales.
- **Politique de confidentialité** (formulaire de demande) : à compléter.
- **Logo** : le site actuel n'en a pas. Le cube orange et le mot « CM2S International » de la maquette sont **provisoires**. Le remplacer par le vrai logo, ou le faire valider.
- **Assurances et qualifications** éventuelles (certifications, habilitations) : à compléter si le client veut les afficher.
- **Crédits des illustrations générées** : les images marquées « Illustration générée » ont été créées par IA (Grok). La mention reste sur le site final.

### Retiré ou remplacé faute d'information

- **Références, clients, chiffres** (années, effectifs, projets) : aucun sur le site actuel, donc rien n'est affiché. Le client peut en fournir pour l'accueil et les pages métiers.
- **Équipe** : aucun nom sur le site actuel. La page Études parle d'« équipe mixte » et de réseau, sans portraits. Des photos réelles de l'équipe seraient un plus.
- **Bureaux d'Afrique du Nord** : pays et ville non précisés sur le site actuel. La carte place un repère au niveau de la région, sans ville.
- **Horaires** : non indiqués, donc aucun statut « ouvert » n'est affiché.
- **Photos de réalisations** : les photos de skids, d'ateliers et de chantiers de la maquette sont des illustrations générées. De vraies photos de projets CM2S les remplaceraient, page par page :
  - Accueil : ouverture (hall avec moteur et pompe), « Pour qui » (rack de tuyauterie) ;
  - Études : table d'étude, ingénieur sur site ;
  - Réalisation : soudure (ouverture), skid terminé, fond de la bande de fin ;
  - Négoce : bobinage (ouverture), caisse d'export levée.
- **Photos de banque d'images du site actuel** (gratte-ciel, poignée de main, ponts, carte du monde) : écartées.
- **Photos réelles gardées** : moteur ouvert en atelier, roues dentées, quatre vues d'entrepôt. Les originaux en pleine définition sont bienvenus.

## À la mise en ligne définitive

- Retirer : la consigne noindex (balise robots dans `source/gabarits/commun.mjs`, en-tête X-Robots-Tag dans `vercel.json`), le formulaire simulé (le brancher sur un vrai envoi), les mentions « à compléter » du pied de page et du formulaire, une fois les textes fournis.
- Garder : la mention « Illustration générée » sur chaque image créée par IA.

## Pour modifier

Textes : `donnees/textes/fr.json`. Pages : `source/pages/`. Puis `node outils/generer.mjs`. Ne jamais modifier les pages `.html` à la main.
Le dessin du skid est calculé par `source/dessins/skid.mjs`, la carte par `assets/images/carte-fond.svg` (Natural Earth, domaine public).
