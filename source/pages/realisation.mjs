/* Réalisation : ouverture plein cadre (soudure), sept savoir-faire en pictogrammes qui se tracent, un skid de bout en bout,
   maintenance (vraies photos), bande courte sur le cordon de soudure. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'realisation', fichier: 'realisation', imagePartage: 'grok/soudure-1280.webp' };

/* Pictogrammes au trait, un par savoir-faire (viewBox 64). */
const PICTOS = [
  'M6 40h20a6 6 0 0 0 6-6V14M26 46h-20M32 14h26M32 8v12M58 8v12M6 34v12',
  'M6 44h52M10 44v6M54 44v6M14 44V30h20v14M34 36h8M42 30h12v14H42zM18 30V22h12v8',
  'M8 46c0-14 10-24 24-24s24 10 24 24M8 46h48M20 46c0-7 5-12 12-12s12 5 12 12M32 10v12',
  'M8 54V20l12-10 12 10 12-10 12 10v34M8 32h48M20 20v34M44 20v34',
  'M8 32a10 10 0 1 0 20 0 10 10 0 1 0-20 0M28 32h8M36 22h20v20H36zM42 22v20M50 22v20',
  'M16 8h32v48H16zM16 20h32M24 30h16M24 38h16M32 46v6M26 8V4M38 8V4',
  'M6 56L32 10l26 46zM19 33h26M12 46h40M32 10v46',
];

export default (c) => html`
<section class="rea-tete ecran" id="debut">
  ${c.media({ nom: 'grok/soudure', alt: 'Soudeur vu de dos, en équipement complet, sur une manchette de tuyauterie inox, gerbe d’étincelles', priorite: true, cadrage: '60% 40%', cadrageMobile: '50% 62%', classe: 'rea-tete-media', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="10" data-iris-centre' })}
  <div class="rea-tete-texte conteneur">
    <p class="surtitre" data-anime>${c.t('realisation.surtitre')}</p>
    <h1 data-anime="lignes">${c.t('realisation.titre')}</h1>
    <p class="masque-ecran-bas" data-anime>${c.t('realisation.texte')}</p>
    <p class="ouv-actions" data-anime>
      ${c.lien('contact', { ancre: 'demande', params: 'metier=realisation', classe: 'bouton', texte: c.t('realisation.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <span class="ouv-info" data-info-cle>${c.t('realisation.info')}</span>
    </p>
  </div>
</section>

<section class="savoir fond-calque" id="savoir-faire">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('realisation.savoir.titre')}</h2>
    <ul class="savoir-grille">
      ${PICTOS.map((d, i) => html`<li><svg viewBox="0 0 64 64" aria-hidden="true" data-fx="trace"${i === 0 ? brut(' data-effet="pictos-qui-se-tracent"') : ''}><path d="${brut(d)}"/></svg><h3>${c.t(`realisation.savoir.s${i + 1}`)}</h3><p>${c.t(`realisation.savoir.d${i + 1}`)}</p></li>`)}
    </ul>
  </div>
</section>

<section class="rea-skid" id="skid">
  ${c.media({ nom: 'grok/skid-atelier', alt: 'Skid de pompage terminé sur son châssis, dans un atelier vide', classe: 'rea-skid-media', sizes: '(max-width: 760px) 100vw, 55vw', attrs: 'data-fx="parallaxe"' })}
  <div class="rea-skid-texte">
    <h2 data-anime="lignes">${c.t('realisation.skid.titre')}</h2>
    <p data-anime>${c.t('realisation.skid.texte')}</p>
    <p data-anime>${c.lien('accueil', { ancre: 'skid', classe: 'lien-fleche', texte: c.t('realisation.skid.lien') })}</p>
  </div>
</section>

<section class="rea-maintenance fond-calque" id="maintenance">
  <div class="conteneur rea-maintenance-grille">
    <div>
      <h2 data-anime="lignes">${c.t('realisation.maintenance.titre')}</h2>
      <p data-anime>${c.t('realisation.maintenance.texte')}</p>
    </div>
    ${c.media({ nom: 'atelier-moteur', alt: c.s('realisation.maintenance.legende1'), classe: 'rea-photo', sizes: '(max-width: 760px) 100vw, 30vw', legende: c.t('realisation.maintenance.legende1'), attrs: 'data-anime="rideau"' })}
    ${c.media({ nom: 'atelier-engrenages', alt: c.s('realisation.maintenance.legende2'), classe: 'rea-photo rea-photo--b', sizes: '(max-width: 760px) 100vw, 30vw', legende: c.t('realisation.maintenance.legende2'), attrs: 'data-anime="rideau"' })}
  </div>
</section>

<section class="cordon" id="fin">
  ${c.media({ nom: 'grok/cordon-soudure', alt: 'Cordon de soudure sur une tôle d’acier, en très gros plan', classe: 'cordon-media', sizes: '100vw' })}
  <div class="conteneur cordon-texte">
    <h2 data-anime="mots">${c.t('realisation.fin.titre')}</h2>
    <span class="cordon-ligne" aria-hidden="true"><span class="cordon-trace" data-effet="cordon-qui-chauffe"></span><span class="cordon-point"></span></span>
    <p>${c.lien('contact', { ancre: 'demande', params: 'metier=realisation', classe: 'bouton', texte: c.t('realisation.fin.action') })}</p>
  </div>
</section>
`;
