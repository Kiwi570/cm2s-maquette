# Rapport d’audit

Projet : `cm2s-maquette` · 17/12/2026 15:20:26 · 16 min · 6 page(s) · audit standard

## Résumé

- Statut : **6 échec(s)**
- Passe : `20261217-150400-standard` · version ?v=1
- Échecs : **6**
- À regarder : **26**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (9), liens vers la page en cours (5), changements de hauteur (4), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (12), souris immobile (5), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261217-143543-rapide | rapide | toutes | toutes | 1 | 8 | 1 | échecs |
| 20261217-144000-rapide-cible | rapide | /realisation | toutes | 4 | 9 | 1 | échecs |
| 20261217-144426-rapide-cible | rapide | /contact | toutes | 1 | 8 | 1 | échecs |
| 20261217-144731-rapide-cible | rapide | /etudes | toutes | 0 | 12 | 1 | complet |
| 20261217-145105-rapide-cible | rapide | /negoce | toutes | 0 | 7 | 1 | complet |
| **20261217-150400-standard** (celle-ci) | standard | toutes | toutes | 6 | 26 | 1 | échecs |

## Échecs

### premier écran : titre hors de l’écran (1)

- **premier écran : titre hors de l’écran** — `/404` — section#debut > div.introuvable-texte > h1 « COTE HORS TOLÉRANCE » — haut 407 px, bas 503 px, zone 65–1024 px _(768×1024 normal)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/404` — section#debut > div.introuvable-texte > p.ouv-actions:nth-of-type(3) > a.bouton « Revenir à l’accueil » _(768×1024 normal)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.introuvable-texte > p.ouv-actions:nth-of-type(3) > span.ouv-info « +33 (0)6 60 27 92 83 » _(768×1024 normal)_

### texte coupé (3)

- **texte coupé** — `/404` — section#debut > div.introuvable-texte > h1 « COTE HORS TOLÉRANCE » — coupé par section#debut « ERREUR 404 COTE HORS TOLÉRANCE Cette page n’existe » _(768×1024 normal)_
- **texte coupé** — `/404` — section#debut > div.introuvable-texte > p:nth-of-type(2) « Cette page n’existe pas ou plus. Le reste du plan  » — coupé par section#debut « ERREUR 404 COTE HORS TOLÉRANCE Cette page n’existe » _(768×1024 normal)_
- **texte coupé** — `/404` — section#debut > div.introuvable-texte > p.ouv-actions:nth-of-type(3) > span.ouv-info « +33 (0)6 60 27 92 83 » — coupé par section#debut « ERREUR 404 COTE HORS TOLÉRANCE Cette page n’existe » _(768×1024 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (9)

- **section sans visuel** — `/` — section#appel « UN PROJET, UN ÉQUIPEMENT À TROUVER ? Décrivez votr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#demande « VOTRE DEMANDE, EN TROIS ÉTAPES Formulaire de démon » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/etudes` — section#debut « BUREAU D’ÉTUDE INDÉPENDANT ÉTUDES ET CONSEIL CM2S  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, +4)_
- **section sans visuel** — `/etudes` — section#missions « TROIS FAÇONS DE VOUS ACCOMPAGNER 01 Appui aux proj » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/etudes` — section#zones « TROIS CONTINENTS EUROPE AFRIQUE ASIE Des missions  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/etudes` — section#suite « DE L’ÉTUDE JUSQU’À LA RÉALISATION Les études se pr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/etudes` — section#debut « ÉTUDES ET CONSEIL Demander une étude Europe · Afri » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_
- **section sans visuel** — `/negoce` — section#gamme « CE QUE NOUS FOURNISSONS Moteurs et alternateurs Él » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/negoce` — section#fin « DÉCRIVEZ L’ÉQUIPEMENT RECHERCHÉ Puissance, usage,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (14)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.ouv-visuel:nth-of-type(2) > figure.media.ouv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#pour-qui > figure.media.pourqui-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.introuvable-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#debut > div.cartouche.fx-fini:nth-of-type(2) > div.cartouche-mire > span.cartouche-coord « 48,58° N · 7,75° E » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — aside.recap > dl > div:nth-of-type(1) > dt « Quel métier ? » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — aside.recap > dl > div:nth-of-type(2) > dt « Où se situe le projet ? » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#debut > div.cartouche:nth-of-type(2) > div.cartouche-mire > span.cartouche-coord « 48,58° N · 7,75° E » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/etudes` — section#table > figure.media.etu-bandeau-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/etudes` — section#equipe > figure.media.etu-equipe-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/negoce` — section#debut > figure.media.neg-tete-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/negoce` — section#export-import > figure.media.neg-flux-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisation` — section#debut > figure.media.rea-tete-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisation` — section#skid > figure.media.rea-skid-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisation` — section#fin > figure.media.cordon-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.introuvable-texte > p.ouv-actions:nth-of-type(3) > span.ouv-info « +33 (0)6 60 27 92 83 » _(844×390 normal)_
- **premier écran : information clé hors de l’écran** — `/realisation` — section#debut > div.rea-tete-texte.conteneur > p.ouv-actions:nth-of-type(3) > span.ouv-info « Sept savoir-faire » _(320×568 normal, 320×568 sansJs)_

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
- Journal v1 : 8 étape(s) notée(s), 50 min de travail pour 125 min de budget, 11 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 7 min pour 5 prévues.
- Audit standard : étapes lourdes sur /, /contact, /etudes, /negoce, /realisation.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2643 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2552 ms depuis le premier octet
- Ouverture /etudes (1366×768) : 2467 ms depuis le premier octet
- Ouverture /negoce (1366×768) : 2568 ms depuis le premier octet
- film de l'ouverture /negoce 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /realisation (1366×768) : 2548 ms depuis le premier octet
- film de l'ouverture /realisation 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2613 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2490 ms depuis le premier octet
- film de l'ouverture /contact 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /etudes (390×844) : 2569 ms depuis le premier octet
- Ouverture /negoce (390×844) : 2542 ms depuis le premier octet
- Ouverture /realisation (390×844) : 2554 ms depuis le premier octet
- film de l'ouverture /realisation 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 344 images d’intro, 16 de voile et 128 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /contact : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /etudes : aucune section épinglée ou plein écran.
- Tient dans l'écran /negoce : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisation : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 346, tâche la plus longue 51 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 83, tâche la plus longue 0 ms
- Fluidité /etudes 1366×768 (molette) : 0 % d'images lentes sur 182, tâche la plus longue 0 ms
- Fluidité /negoce 1366×768 (molette) : 0 % d'images lentes sur 183, tâche la plus longue 0 ms
- Fluidité /realisation 1366×768 (molette) : 0 % d'images lentes sur 186, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1424, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1434, tâche la plus longue 0 ms
- Fluidité /etudes 390×844 (doigt) : 0 % d'images lentes sur 1349, tâche la plus longue 0 ms
- Fluidité /negoce 390×844 (doigt) : 0 % d'images lentes sur 1433, tâche la plus longue 0 ms
- Fluidité /realisation 390×844 (doigt) : 0 % d'images lentes sur 1355, tâche la plus longue 0 ms
- mouvement / 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /contact 1366×768 : 2 section(s) sur 2 bougent au défilement
- mouvement /etudes 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /negoce 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /realisation 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement / 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /contact 390×844 : 2 section(s) sur 2 bougent au défilement
- mouvement /etudes 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /negoce 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /realisation 390×844 : 5 section(s) sur 5 bougent au défilement
- Vitesse / : 0.68 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.43 s de calcul au chargement (téléphone ralenti).
- Vitesse /etudes : 0.32 s de calcul au chargement (téléphone ralenti).
- Vitesse /negoce : 0.45 s de calcul au chargement (téléphone ralenti).
- Vitesse /realisation : 0.36 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/404 --seulement=fichiers,mesures
```
