/* 404 : « Cote hors tolérance », avec l'image de la pièce qui ne correspond pas à son dessin. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable ecran" id="debut">
  <div class="introuvable-texte">
    <p class="surtitre" data-anime>${c.t('erreur.surtitre')}</p>
    <h1 data-anime="lignes">${c.t('erreur.titre')}</h1>
    <p data-anime>${c.t('erreur.texte')}</p>
    <p class="ouv-actions" data-anime>${c.lien('accueil', { classe: 'bouton', texte: c.t('erreur.action'), attrs: 'data-action-principale' })}<span class="ouv-info" data-info-cle>${c.site.contact.telephone}</span></p>
  </div>
  ${c.media({ nom: 'grok/404', alt: 'Pièce usinée posée à côté de son propre dessin, qui ne correspond pas', priorite: true, classe: 'introuvable-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="parallaxe" data-iris-centre' })}
</section>
`;
