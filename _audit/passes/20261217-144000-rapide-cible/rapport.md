# Rapport d’audit

Projet : `cm2s-maquette` · 17/12/2026 14:43:43 · 4 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /realisation

## Résumé

- Statut : **4 échec(s)**
- Passe : `20261217-144000-rapide-cible` · version ?v=1
- Échecs : **4**
- À regarder : **9**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (6), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (11), souris immobile (1), vitesse (1), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261217-143543-rapide | rapide | toutes | toutes | 1 | 8 | 1 | échecs |
| **20261217-144000-rapide-cible** (celle-ci) | rapide | /realisation | toutes | 4 | 9 | 1 | échecs |

## Échecs

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/realisation` — section#debut > div.rea-tete-texte.conteneur > p.ouv-actions:nth-of-type(3) > a.bouton « Demander une réalisation » _(1366×768 normal)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/realisation` — section#debut > div.rea-tete-texte.conteneur > p.ouv-actions:nth-of-type(3) > span.ouv-info « Sept savoir-faire » _(1366×768 normal)_

### contraste sur image (1)

- **contraste sur image** — `/realisation` — section#debut > div.rea-tete-texte.conteneur > p.surtitre:nth-of-type(1) « DE L’ÉTUDE JUSQU’À LA RÉALISATION » — 3.38:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_

### effet du plan absent (1)

- **effet du plan absent** — « skid-eclate » : aucun élément data-effet="skid-eclate"

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### visuel provisoire encore en place (1)

- **visuel provisoire encore en place** — 10 image(s) : grok/ouverture-hall, grok/rack-tuyauterie, grok/bureau-etude, grok/ingenieur-site, grok/soudure, grok/skid-atelier, grok/cordon-soudure, grok/bobinage… (poser les vraies images puis relancer produire.mjs)

### texte de contenu sous 13 px (ordinateur) (3)

- **texte de contenu sous 13 px (ordinateur)** — `/realisation` — section#debut > figure.media.rea-tete-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisation` — section#skid > figure.media.rea-skid-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisation` — section#fin > figure.media.cordon-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### retour arrière : changement brusque (2)

- **retour arrière : changement brusque** — `/realisation` — à 76 ms (différence 39 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_
- **retour arrière : changement brusque** — `/realisation` — à 75 ms (différence 31 %) (films/retour-arrière-390.png) _(390×844 retour arrière)_

### retour avant : changement brusque (2)

- **retour avant : changement brusque** — `/etudes` — à 80 ms (différence 40 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_
- **retour avant : changement brusque** — `/etudes` — à 67 ms (différence 34 %) (films/retour-avant-390.png) _(390×844 retour avant)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 7 étape(s) notée(s), 30 min de travail pour 85 min de budget, 5 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 7 min pour 5 prévues.
- Audit rapide : étapes lourdes sur /realisation.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /realisation (1366×768) : 2484 ms depuis le premier octet
- Ouverture /realisation (390×844) : 2520 ms depuis le premier octet
- bords de l’écran /realisation 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 77 images d’intro, 2 de voile et 22 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /realisation : aucune section épinglée ou plein écran.
- Fluidité /realisation 1366×768 (molette) : 0 % d'images lentes sur 187, tâche la plus longue 0 ms
- Fluidité /realisation 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- mouvement /realisation 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /realisation 390×844 : 5 section(s) sur 5 bougent au défilement
- Vitesse /realisation : 0.36 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,mouvement
```
