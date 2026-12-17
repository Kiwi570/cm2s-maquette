# Rapport d’audit

Projet : `cm2s-maquette` · 17/12/2026 14:54:44 · 4 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /negoce

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261217-145105-rapide-cible` · version ?v=1
- Échecs : **0**
- À regarder : **7**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (4), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (12), souris immobile (1), vitesse (1), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261217-143543-rapide | rapide | toutes | toutes | 1 | 8 | 1 | échecs |
| 20261217-144000-rapide-cible | rapide | /realisation | toutes | 4 | 9 | 1 | échecs |
| 20261217-144426-rapide-cible | rapide | /contact | toutes | 1 | 8 | 1 | échecs |
| 20261217-144731-rapide-cible | rapide | /etudes | toutes | 0 | 12 | 1 | complet |
| **20261217-145105-rapide-cible** (celle-ci) | rapide | /negoce | toutes | 0 | 7 | 1 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### visuel provisoire encore en place (1)

- **visuel provisoire encore en place** — 10 image(s) : grok/ouverture-hall, grok/rack-tuyauterie, grok/bureau-etude, grok/ingenieur-site, grok/soudure, grok/skid-atelier, grok/cordon-soudure, grok/bobinage… (poser les vraies images puis relancer produire.mjs)

### texte de contenu sous 13 px (ordinateur) (2)

- **texte de contenu sous 13 px (ordinateur)** — `/negoce` — section#debut > figure.media.neg-tete-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/negoce` — section#export-import > figure.media.neg-flux-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (2)

- **section sans visuel** — `/negoce` — section#gamme « CE QUE NOUS FOURNISSONS Moteurs et alternateurs Él » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/negoce` — section#fin « DÉCRIVEZ L’ÉQUIPEMENT RECHERCHÉ Puissance, usage,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/negoce` — à 87 ms (différence 30 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_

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
- Audit rapide : étapes lourdes sur /negoce.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /negoce (1366×768) : 2540 ms depuis le premier octet
- Ouverture /negoce (390×844) : 2557 ms depuis le premier octet
- Bords de l’écran : 59 images d’intro, 2 de voile et 21 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /negoce : aucune section épinglée ou plein écran.
- Fluidité /negoce 1366×768 (molette) : 1 % d'images lentes sur 192, tâche la plus longue 0 ms
- Fluidité /negoce 390×844 (doigt) : 0 % d'images lentes sur 1432, tâche la plus longue 0 ms
- mouvement /negoce 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /negoce 390×844 : 5 section(s) sur 5 bougent au défilement
- Vitesse /negoce : 0.37 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
