/* Négoce : « MW » en très grand et champ tournant à côté du bobinage, gamme, vraies photos d'entrepôt, export et import,
   appel court « Décrivez l'équipement recherché ». */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'negoce', fichier: 'negoce', imagePartage: 'grok/bobinage-1280.webp' };

const PICTOS = [
  'M10 22h34v20H10zM44 28h10v8H44zM16 42v8M38 42v8M10 26h-4M10 38h-4M18 22V16h18v6',
  'M32 32m-16 0a16 16 0 1 0 32 0 16 16 0 1 0-32 0M32 32m-5 0a5 5 0 1 0 10 0 5 5 0 1 0-10 0M48 32h10M32 16V6',
  'M8 50h48M12 50V24h28v26M40 34h12v16M18 30h16v10H18zM24 24v-8h6',
  'M10 14h44v36H10zM18 22h12v8H18zM36 22h10M36 28h10M18 38h28M18 44h18',
  'M32 54V24M32 24c0-10 8-16 18-16 0 10-8 16-18 16zM32 34c0-8-6-14-16-14 0 8 6 14 16 14z',
];

export default (c) => html`
<section class="neg-tete ecran" id="debut">
  <div class="neg-grand" aria-hidden="true">
    <svg class="neg-champ" viewBox="0 0 200 200"><g class="champ-tourne" data-effet="champ-tournant"><circle cx="100" cy="100" r="92"/><circle cx="100" cy="100" r="76"/><path d="M100 8v14M100 178v14M8 100h14M178 100h14M35 35l10 10M155 155l10 10M35 165l10-10M155 45l10-10"/></g></svg>
    <span class="neg-mw">${c.t('negoce.grand')}</span>
  </div>
  <div class="neg-tete-texte">
    <p class="surtitre" data-anime>${c.t('negoce.surtitre')}</p>
    <h1 data-anime="lignes">${c.t('negoce.titre')}</h1>
    <p class="masque-ecran-bas" data-anime>${c.t('negoce.texte')}</p>
    <p class="ouv-actions" data-anime>
      ${c.lien('contact', { ancre: 'demande', params: 'metier=negoce', classe: 'bouton', texte: c.t('negoce.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <span class="ouv-info" data-info-cle>${c.t('negoce.info')}</span>
    </p>
  </div>
  ${c.media({ nom: 'grok/bobinage', alt: 'Bobinage de cuivre d’un grand stator, en très gros plan', priorite: true, classe: 'neg-tete-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="parallaxe" data-iris-centre' })}
</section>

<section class="gamme fond-calque" id="gamme">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('negoce.gamme.titre')}</h2>
    <ul class="gamme-liste" data-anime="cascade">
      ${PICTOS.map((d, i) => html`<li${i === 0 ? brut(' class="gamme-vedette"') : ''}><svg viewBox="0 0 64 64" aria-hidden="true" data-visuel><path d="${brut(d)}"/></svg><h3>${c.t(`negoce.gamme.g${i + 1}`)}</h3><p>${c.t(`negoce.gamme.t${i + 1}`)}</p></li>`)}
    </ul>
  </div>
</section>

<section class="terrain" id="materiels">
  <div class="conteneur">
    <div class="terrain-tete">
      <h2 data-anime="lignes">${c.t('negoce.terrain.titre')}</h2>
      <p data-anime>${c.t('negoce.terrain.texte')}</p>
    </div>
    <div class="terrain-grille">
      ${c.media({ nom: 'stock-equipements', alt: c.s('negoce.terrain.l1'), classe: 'terrain-photo', sizes: '(max-width: 760px) 50vw, 25vw', legende: c.t('negoce.terrain.l1'), attrs: 'data-fx="vitesse"' })}
      ${c.media({ nom: 'stock-allee', alt: c.s('negoce.terrain.l2'), classe: 'terrain-photo terrain-photo--b', sizes: '(max-width: 760px) 50vw, 25vw', legende: c.t('negoce.terrain.l2'), attrs: 'data-fx="vitesse"' })}
      ${c.media({ nom: 'stock-variateurs', alt: c.s('negoce.terrain.l3'), classe: 'terrain-photo', sizes: '(max-width: 760px) 50vw, 25vw', legende: c.t('negoce.terrain.l3'), attrs: 'data-fx="vitesse"' })}
      ${c.media({ nom: 'atelier-engrenages', alt: c.s('negoce.terrain.l4'), classe: 'terrain-photo terrain-photo--b', sizes: '(max-width: 760px) 50vw, 25vw', legende: c.t('negoce.terrain.l4'), attrs: 'data-fx="vitesse"' })}
    </div>
  </div>
</section>

<section class="neg-flux fond-calque" id="export-import">
  <div class="neg-flux-texte">
    <h2 data-anime="lignes">${c.t('negoce.flux.titre')}</h2>
    <p data-anime>${c.t('negoce.flux.texte')}</p>
    <div class="flux flux--grand">
      <div class="flux-voie"><span class="flux-nom">${c.t('negoce.flux.export')}</span><span class="flux-ligne" aria-hidden="true"><i class="flux-colis" data-effet="flux-export-import"></i><i class="flux-colis"></i><i class="flux-colis"></i></span><span class="flux-detail">${c.t('negoce.flux.exportTexte')}</span></div>
      <div class="flux-voie flux-voie--retour"><span class="flux-nom">${c.t('negoce.flux.import')}</span><span class="flux-ligne" aria-hidden="true"><i class="flux-colis"></i><i class="flux-colis"></i><i class="flux-colis"></i></span><span class="flux-detail">${c.t('negoce.flux.importTexte')}</span></div>
    </div>
  </div>
  ${c.media({ nom: 'grok/caisses-levage', alt: 'Caisse de bois cerclée soulevée par un pont roulant dans un entrepôt', classe: 'neg-flux-media', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-anime="rideau"' })}
</section>

<section class="fin-bande" id="fin">
  <div class="conteneur fin-bande-cadre">
    <div><h2 data-anime="mots">${c.t('negoce.fin.titre')}</h2><p>${c.t('negoce.fin.texte')}</p></div>
    <p>${c.lien('contact', { ancre: 'demande', params: 'metier=negoce', classe: 'bouton', texte: c.t('negoce.fin.action') })}</p>
  </div>
</section>
`;
