/* Études et conseil : ouverture en grand titre puis bandeau (table d'étude, calque qui glisse), missions, trois continents,
   équipe mixte, petite carte de fin. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'etudes', fichier: 'etudes', imagePartage: 'grok/bureau-etude-1280.webp' };

export default (c) => html`
<section class="etu-tete" id="debut">
  <div class="etu-tete-texte">
    <p class="surtitre" data-anime>${c.t('etudes.surtitre')}</p>
    <h1 data-anime="lignes">${c.t('etudes.titre')}</h1>
    <p class="etu-intro" data-anime>${c.t('etudes.texte')}</p>
    <p class="ouv-actions" data-anime>
      ${c.lien('contact', { ancre: 'demande', params: 'metier=etude', classe: 'bouton', texte: c.t('etudes.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <span class="ouv-info" data-info-cle>${c.t('etudes.info')}</span>
    </p>
  </div>
</section>

<section class="etu-bandeau" id="table">
  ${c.media({ nom: 'grok/bureau-etude', alt: 'Table d’étude : plan de tuyauterie au trait, règle d’acier, porte-mine et calque', priorite: true, classe: 'etu-bandeau-media', sizes: '100vw', attrs: 'data-iris-centre' })}
  <span class="calque" data-effet="calque-qui-glisse" aria-hidden="true"></span>
</section>

<section class="etu-missions fond-calque" id="missions">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('etudes.missions.titre')}</h2>
    <ol class="missions" data-anime="cascade">
      ${[1, 2, 3].map((n) => html`<li><span class="missions-num">0${n}</span><h3>${c.t(`etudes.missions.m${n}`)}</h3><p>${c.t(`etudes.missions.t${n}`)}</p></li>`)}
    </ol>
  </div>
</section>

<section class="continents" id="zones">
  <div class="conteneur">
    <h2 class="visuellement-cache">${c.t('etudes.zones.titre')}</h2>
    <p class="continents-mots" aria-hidden="true"><span>${c.t('etudes.zones.europe')}</span><span class="continents-trait" data-effet="trait-trois-continents"></span><span>${c.t('etudes.zones.afrique')}</span><span class="continents-trait continents-trait--b"></span><span>${c.t('etudes.zones.asie')}</span></p>
    <p class="continents-texte" data-anime>${c.t('etudes.zones.texte')}</p>
  </div>
</section>

<section class="etu-equipe fond-calque" id="equipe">
  <div class="etu-equipe-texte">
    <h2 data-anime="lignes">${c.t('etudes.equipe.titre')}</h2>
    <p data-anime>${c.t('etudes.equipe.texte')}</p>
  </div>
  ${c.media({ nom: 'grok/ingenieur-site', alt: 'Ingénieur vu de dos, en équipement de protection, devant une installation de pompage', classe: 'etu-equipe-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-anime="rideau"' })}
</section>

<section class="fin-carte" id="suite">
  <div class="conteneur fin-carte-cadre" data-anime="cascade">
    <div><h2>${c.t('etudes.fin.titre')}</h2><p>${c.t('etudes.fin.texte')}</p></div>
    <p class="fin-carte-actions">${c.lien('realisation', { classe: 'lien-fleche', texte: c.t('etudes.fin.lien') })} ${c.lien('contact', { ancre: 'demande', params: 'metier=etude', classe: 'bouton', texte: c.t('etudes.fin.action') })}</p>
  </div>
</section>
`;
