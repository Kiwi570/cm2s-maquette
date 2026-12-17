/* Accueil de CM2S : ouverture (photo et cotes), le moment (skid éclaté), négoce, carte, pour qui, appel. */
import { html, brut } from '../../outils/gabarit.mjs';
import { skid } from '../dessins/skid.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/ouverture-hall-1280.webp' };

const pieces = [1, 2, 3, 4, 5];
const metiers = { 1: 'etude', 2: 'realisation', 3: 'realisation', 4: 'negoce', 5: 'realisation' };

/* Rotor vu de bout : stator à encoches et rotor qui tourne (boucle du socle, seulement à l'écran). */
const encoches = Array.from({ length: 24 }, (_, i) => {
  const a = (i / 24) * Math.PI * 2, r1 = 30, r2 = 38;
  return `M${(50 + Math.cos(a) * r1).toFixed(1)} ${(50 + Math.sin(a) * r1).toFixed(1)}L${(50 + Math.cos(a) * r2).toFixed(1)} ${(50 + Math.sin(a) * r2).toFixed(1)}`;
}).join('');
const barres = Array.from({ length: 8 }, (_, i) => {
  const a = (i / 8) * Math.PI * 2;
  return `M50 50L${(50 + Math.cos(a) * 22).toFixed(1)} ${(50 + Math.sin(a) * 22).toFixed(1)}`;
}).join('');

export default (c) => html`
<section class="ouv ecran" id="debut">
  <div class="ouv-texte">
    <p class="surtitre" data-anime>${c.t('accueil.hero.surtitre')}</p>
    <h1 class="ouv-titre" data-anime="lignes"><span class="ouv-l">${c.t('accueil.hero.titre1')}</span> <span class="ouv-l">${c.t('accueil.hero.titre2')}</span></h1>
    <p class="ouv-intro masque-ecran-bas" data-anime>${c.t('accueil.hero.texte')}</p>
    <p class="ouv-actions" data-anime>
      ${c.lien('contact', { ancre: 'demande', params: 'metier=etude', classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <span class="ouv-info" data-info-cle>${c.t('accueil.hero.info')}</span>
    </p>
  </div>
  <div class="ouv-visuel">
    ${c.media({ nom: 'grok/ouverture-hall', alt: 'Moteur électrique de grande puissance et sa pompe sur un châssis d’acier, dans un hall industriel', cadrage: '36% 60%', priorite: true, classe: 'ouv-media', sizes: '(max-width: 760px) 100vw, 55vw', attrs: 'data-fx="parallaxe" data-fx-force="6" data-iris-centre' })}
    <svg class="ouv-cotes" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true" data-fx="trace">
      <path d="M0 -10V-22M400 -10V-22M0 -16H400" />
      <path d="M412 0H424M412 300H424M418 0V300" />
    </svg>
    <svg class="ouv-rotor" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="46" class="rotor-carter"/>
      <path d="${brut(encoches)}" class="rotor-encoches"/>
      <g class="rotor-tourne" data-effet="rotor-vue-de-bout"><circle cx="50" cy="50" r="24" class="rotor-disque"/><path d="${brut(barres)}" class="rotor-barres"/><circle cx="50" cy="50" r="5" class="rotor-arbre"/></g>
    </svg>
  </div>
</section>

<section class="vec skid-scene" id="skid" data-moment data-scene data-entete-cache aria-labelledby="vec-titre">
  <div class="vec__cadre socle-cadre">
    <div class="vec__tete">
      <p class="surtitre">${c.t('accueil.skid.surtitre')}</p>
      <h2 class="vec__titre" id="vec-titre" data-anime="lignes">${c.t('accueil.skid.titre')}</h2>
      <p class="vec__intro">${c.t('accueil.skid.intro')}</p>
    </div>
    <div class="vec__scene">
      <div class="vec__plan">
        <svg class="vec__svg" viewBox="0 0 640 560" data-etiquettes="448" aria-hidden="true" focusable="false">${brut(skid())}</svg>
        <p class="vec__mention">${c.t('accueil.skid.mention')}</p>
      </div>
    </div>
    <div class="vec__pieces">
      <p class="vec__liste-titre" id="vec-liste">${c.t('accueil.skid.liste')}</p>
      <ol class="vec__liste" aria-labelledby="vec-liste">
        ${pieces.map((n) => html`<li><button type="button" class="vec__legende" data-piece="${n}" data-metier="${metiers[n]}" aria-pressed="false"><span class="vec__num">0${n}</span><span class="vec__texte"><span class="vec__nom">${c.t(`accueil.skid.p${n}nom`)}</span><span class="vec__metier">${c.t(`accueil.skid.p${n}metier`)}</span></span></button></li>`)}
      </ol>
      <p class="skid-action">
        ${c.lien('contact', { ancre: 'demande', params: 'metier=etude', classe: 'bouton', texte: c.t('accueil.skid.action'), attrs: 'data-skid-lien' })}
        <span class="skid-choix" aria-live="polite">${c.t('accueil.skid.pour')}&nbsp;: <strong data-skid-choix>${c.t('accueil.skid.tous')}</strong></span>
      </p>
    </div>
  </div>
</section>

<section class="negoce-acc fond-calque" id="negoce">
  <div class="negoce-texte">
    <p class="surtitre" data-anime>${c.t('accueil.negoce.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('accueil.negoce.titre')}</h2>
    <p data-anime>${c.t('accueil.negoce.texte')}</p>
    <div class="flux" aria-hidden="true">
      <div class="flux-voie"><span class="flux-nom">${c.t('accueil.negoce.export')}</span><span class="flux-ligne"><i class="flux-colis" data-effet="flux-export-import"></i><i class="flux-colis"></i><i class="flux-colis"></i></span></div>
      <div class="flux-voie flux-voie--retour"><span class="flux-nom">${c.t('accueil.negoce.import')}</span><span class="flux-ligne"><i class="flux-colis"></i><i class="flux-colis"></i><i class="flux-colis"></i></span></div>
    </div>
    <p class="visuellement-cache">${c.t('accueil.negoce.export')}, ${c.t('accueil.negoce.import')}</p>
    <p data-anime>${c.lien('negoce', { classe: 'lien-fleche', texte: c.t('accueil.negoce.lien') })}</p>
  </div>
  <div class="negoce-photos" data-anime="cascade">
    ${c.media({ nom: 'atelier-moteur', alt: c.s('accueil.negoce.legende1'), classe: 'negoce-photo negoce-photo--a', sizes: '(max-width: 760px) 60vw, 26vw', legende: c.t('accueil.negoce.legende1') })}
    ${c.media({ nom: 'stock-variateurs', alt: c.s('accueil.negoce.legende2'), classe: 'negoce-photo negoce-photo--b', sizes: '(max-width: 760px) 60vw, 22vw', legende: c.t('accueil.negoce.legende2') })}
  </div>
</section>

<section class="carte-acc" id="implantations">
  <div class="carte-texte">
    <p class="surtitre" data-anime>${c.t('accueil.carte.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('accueil.carte.titre')}</h2>
    <p data-anime>${c.t('accueil.carte.texte')}</p>
    <ul class="carte-legende" data-anime="cascade">
      <li><span class="pastille pastille--siege"></span><strong>${c.t('accueil.carte.siege')}</strong> ${c.t('accueil.carte.siegeRole')}</li>
      <li><span class="pastille"></span><strong>${c.t('accueil.carte.bureaux')}</strong> ${c.t('accueil.carte.bureauxRole')}</li>
    </ul>
  </div>
  <div class="carte-visuel" data-visuel role="img" aria-label="${c.s('accueil.carte.titreCarte')}">
    <img class="carte-fond" src="/assets/images/carte-fond.svg" alt="" width="1000" height="640" loading="lazy" decoding="async">
    <svg class="carte-calque" viewBox="0 0 1000 640" aria-hidden="true" data-fx="trace">
      <path class="carte-arc" d="M340 132Q300 160 278 212" />
      <path class="carte-arc carte-arc--loin" d="M340 132Q520 60 696 183" />
      <path class="carte-arc carte-arc--loin" d="M340 132Q360 270 309 390" />
    </svg>
    <span class="carte-onde" style="left:34%;top:20.6%" data-effet="onde-strasbourg"></span>
    <span class="carte-point carte-point--siege" style="left:34%;top:20.6%"></span>
    <span class="carte-point" style="left:27.8%;top:33.1%"></span>
    <span class="carte-nom carte-nom--siege" style="left:34%;top:20.6%">${c.t('accueil.carte.siege')}</span>
    <span class="carte-nom carte-nom--bas" style="left:27.8%;top:33.1%">${c.t('accueil.carte.bureaux')}</span>
    <span class="carte-zone carte-zone--europe" style="left:42%;top:12%">${c.t('accueil.carte.europe')}</span>
    <span class="carte-zone" style="left:32%;top:62%">${c.t('accueil.carte.afrique')}</span>
    <span class="carte-zone" style="left:72%;top:24%">${c.t('accueil.carte.asie')}</span>
    <p class="carte-mention">${c.t('accueil.carte.mention')}</p>
  </div>
</section>

<section class="pourqui fond-calque" id="pour-qui">
  <div class="pourqui-texte">
    <p class="surtitre" data-anime>${c.t('accueil.pourqui.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('accueil.pourqui.titre')}</h2>
    <div class="pourqui-liste">
      <span class="pourqui-fil" data-effet="fil-pour-qui" aria-hidden="true"></span>
      <ol class="pourqui-cartes" data-anime="cascade">
        ${[1, 2, 3].map((n) => html`<li><h3>${c.t(`accueil.pourqui.i${n}`)}</h3><p>${c.t(`accueil.pourqui.t${n}`)}</p></li>`)}
      </ol>
    </div>
    <p data-anime>${c.lien('etudes', { classe: 'lien-fleche', texte: c.t('accueil.pourqui.lien') })}</p>
  </div>
  ${c.media({ nom: 'grok/rack-tuyauterie', alt: 'Lignes de tuyauterie calorifugée sur un rack d’acier', classe: 'pourqui-media', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-fx="parallaxe"' })}
</section>

<section class="appel fond-accent" id="appel">
  <div class="conteneur appel-cadre">
    <h2 data-anime="mots">${c.t('accueil.appel.titre')}</h2>
    <span class="appel-cote" data-effet="cote-appel" aria-hidden="true"></span>
    <p data-anime>${c.t('accueil.appel.texte')}</p>
    <p class="appel-actions" data-anime>
      ${c.lien('contact', { ancre: 'demande', classe: 'bouton bouton--encre', texte: c.t('accueil.appel.action'), attrs: 'data-survol="magnetique"' })}
      <a class="bouton bouton--contour" href="mailto:${c.site.contact.email}">${c.t('accueil.appel.ecrire')}</a>
    </p>
  </div>
</section>
`;
