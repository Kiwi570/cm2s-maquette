/* Contact : ouverture en cartouche de plan (adresse, mire qui tourne), demande en trois étapes avec récapitulatif. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/ouverture-hall-1280.webp' };

const radio = (c, nom, valeur, cle, requis) => html`<label class="choix"><input type="radio" name="${nom}" value="${valeur}"${requis ? ' required' : ''}><span>${c.t(cle)}</span></label>`;

export default (c) => html`
<section class="con-tete" id="debut">
  <div class="con-tete-texte">
    <p class="surtitre" data-anime>${c.t('contact.surtitre')}</p>
    <h1 data-anime="lignes">${c.t('contact.titre')}</h1>
    <p data-anime>${c.t('contact.texte')}</p>
    <p class="ouv-actions" data-anime>
      <a class="bouton" href="#demande" data-action-principale data-survol="magnetique">${c.t('contact.action')}</a>
      <a class="ouv-info" href="tel:${c.site.contact.telephoneLien}" data-info-cle>${c.site.contact.telephone}</a>
    </p>
  </div>
  <div class="cartouche" data-anime="cascade">
    <div class="cartouche-mire" data-iris-centre="disque" aria-hidden="true">
      <svg viewBox="0 0 120 120"><g class="mire-tourne" data-effet="mire-contact"><circle cx="60" cy="60" r="52"/><circle cx="60" cy="60" r="36" stroke-dasharray="4 6"/><path d="M60 0v24M60 96v24M0 60h24M96 60h24"/></g><circle cx="60" cy="60" r="6" class="mire-centre"/></svg>
      <span class="cartouche-coord">${c.t('contact.coordonnees')}</span>
    </div>
    <dl class="cartouche-table">
      <div><dt>${c.t('contact.adresseTitre')}</dt><dd>${c.site.contact.adresse}</dd></div>
      <div><dt>${c.t('contact.telephoneTitre')}</dt><dd><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></dd></div>
      <div><dt>${c.t('contact.emailTitre')}</dt><dd><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></dd></div>
    </dl>
  </div>
</section>

<section class="demande fond-calque" id="demande">
  <div class="conteneur demande-grille">
    <div class="demande-tete">
      <h2 data-anime="lignes">${c.t('contact.demande.titre')}</h2>
      <p data-anime>${c.t('contact.demande.texte')}</p>
      <ol class="demande-etapes" aria-hidden="true"><li>${c.t('contact.demande.e1')}</li><li>${c.t('contact.demande.e2')}</li><li>${c.t('contact.demande.e3')}</li></ol>
    </div>
    <form class="formulaire" data-formulaire data-etapes data-vide="${c.s('contact.demande.recapVide')}" action="#" novalidate>
      <p class="etape-compte"><span>${c.t('contact.demande.etape')} <b data-etape-num>1</b> ${c.t('contact.demande.sur')}</span><span class="etape-barre"><span data-etape-barre data-effet="etapes-demande"></span></span></p>
      <fieldset data-etape>
        <legend>${c.t('contact.demande.e1')}</legend>
        <p class="champ-titre">${c.t('contact.demande.metier')}</p>
        <div class="choix-grille">
          ${radio(c, 'metier', 'etude', 'contact.demande.mEtude', true)}${radio(c, 'metier', 'realisation', 'contact.demande.mRealisation')}${radio(c, 'metier', 'negoce', 'contact.demande.mNegoce')}${radio(c, 'metier', 'autre', 'contact.demande.mAutre')}
        </div>
        <p class="etape-nav"><button type="button" class="bouton" data-suivant>${c.t('contact.demande.suivant')}</button></p>
      </fieldset>
      <fieldset data-etape>
        <legend>${c.t('contact.demande.e2')}</legend>
        <p class="champ-titre">${c.t('contact.demande.zone')}</p>
        <div class="choix-grille">
          ${radio(c, 'zone', 'europe', 'contact.demande.zEurope', true)}${radio(c, 'zone', 'afrique', 'contact.demande.zAfrique')}${radio(c, 'zone', 'asie', 'contact.demande.zAsie')}${radio(c, 'zone', 'ailleurs', 'contact.demande.zAutre')}
        </div>
        <div class="champ"><label for="f-projet">${c.t('contact.demande.projet')}</label><textarea id="f-projet" name="projet" rows="4" required></textarea></div>
        <p class="etape-nav"><button type="button" class="bouton bouton--contour" data-precedent>${c.t('contact.demande.precedent')}</button><button type="button" class="bouton" data-suivant>${c.t('contact.demande.suivant')}</button></p>
      </fieldset>
      <fieldset data-etape>
        <legend>${c.t('contact.demande.e3')}</legend>
        <div class="champ"><label for="f-nom">${c.t('contact.demande.nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
        <div class="champ"><label for="f-societe">${c.t('contact.demande.societe')}</label><input id="f-societe" name="societe" autocomplete="organization"></div>
        <div class="champ"><label for="f-email">${c.t('contact.demande.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
        <div class="champ"><label for="f-tel">${c.t('contact.demande.tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
        <p class="mention-donnees">${c.t('contact.demande.donnees')}</p>
        <p class="etape-nav"><button type="button" class="bouton bouton--contour" data-precedent>${c.t('contact.demande.precedent')}</button><button type="submit" class="bouton">${c.t('contact.demande.envoyer')}</button></p>
      </fieldset>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
    <aside class="recap" aria-label="${c.s('contact.demande.recap')}">
      <p class="recap-titre">${c.t('contact.demande.recap')}</p>
      <dl>
        <div><dt>${c.t('contact.demande.metier')}</dt><dd data-recap="metier"></dd></div>
        <div><dt>${c.t('contact.demande.zone')}</dt><dd data-recap="zone"></dd></div>
        <div><dt>${c.t('contact.demande.nom')}</dt><dd data-recap="nom"></dd></div>
      </dl>
    </aside>
  </div>
</section>
`;
