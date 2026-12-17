/* Effets propres à CM2S. Le socle gère l'ouverture, les transitions, l'en-tête, le menu, les boucles, les mesures
   et la bibliothèque d'effets posée par attributs. Chaque effet propre porte data-effet="nom-du-plan". */
import { demarrer, boucle, versObjet, quand } from './socle/index.js?v=1';
import { initSkid } from './skid.js?v=1';

const gsap = window.gsap;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
let skid = null;

/* Rotation lente d'un élément SVG (rotor vu de bout, champ tournant, mire) : boucle du socle, seulement à l'écran. */
function tourner(el, degresParSeconde) {
  if (!el) return;
  boucle(el.closest('svg') || el, (dt, t) => { el.style.transform = `rotate(${(t * degresParSeconde) % 360}deg)`; });
}

/* Flux d'export et d'import : des colis glissent le long des deux voies quand la section arrive à l'écran. */
function flux() {
  const voies = $$('.flux-voie');
  if (!voies.length || !window.ScrollTrigger) return;
  const tl = gsap.timeline({ paused: true, repeat: 2 });
  voies.forEach((v, j) => {
    const ligne = $('.flux-ligne', v), colis = $$('.flux-colis', v);
    const sens = v.classList.contains('flux-voie--retour') ? -1 : 1;
    colis.forEach((c, i) => {
      tl.fromTo(c, { x: () => (sens > 0 ? 0 : ligne.clientWidth - 10), opacity: 0 },
        { x: () => (sens > 0 ? ligne.clientWidth - 10 : 0), opacity: 1, duration: 1.6, ease: 'none', keyframes: { opacity: [0, 1, 1, 1, 0] } }, i * .45 + j * .2);
    });
  });
  window.ScrollTrigger.create({ trigger: $('.flux'), start: 'top 85%', once: true, onEnter: () => tl.play(0) });
}

/* Onde qui part de Strasbourg : un cercle s'agrandit et s'efface, en boucle tant que la carte est à l'écran. */
function onde() {
  const o = $('.carte-onde');
  if (!o) return;
  boucle(o, (dt, t) => {
    const p = (t % 2.4) / 2.4;
    o.style.transform = `translate(-50%, -50%) scale(${(1 + p * 4).toFixed(3)})`;
    o.style.opacity = (1 - p).toFixed(3);
  });
}

/* Traits liés au défilement : déclencheur sur un parent qui ne bouge pas, jamais sur l'élément animé. */
function trait(sel, parent, prop, start = 'top 80%', end = 'bottom 60%') {
  const el = $(sel);
  if (!el || !window.ScrollTrigger) return;
  gsap.fromTo(el, { [prop]: 0 }, { [prop]: 1, ease: 'none', scrollTrigger: { trigger: el.closest(parent), start, end, scrub: .5 } });
}

/* Calque qui glisse sur le bandeau de la page Études. */
function calque() {
  const c = $('.calque');
  if (!c || !window.ScrollTrigger) return;
  gsap.fromTo(c, { xPercent: 0 }, { xPercent: 62, ease: 'none', scrollTrigger: { trigger: c.closest('.etu-bandeau'), start: 'top 85%', end: 'bottom 35%', scrub: .5 } });
}

/* Cordon de soudure qui chauffe : un point incandescent parcourt la ligne et laisse une trace qui refroidit. */
function cordon() {
  const trace = $('.cordon-trace'), point = $('.cordon-point');
  if (!trace || !window.ScrollTrigger) return;
  const st = { trigger: trace.closest('.cordon'), start: 'top 85%', end: 'bottom 45%', scrub: .5 };
  gsap.fromTo(trace, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: st });
  if (point) gsap.fromTo(point, { xPercent: 0 }, { xPercent: 100, ease: 'none', scrollTrigger: { ...st } });
}

/* Demande en trois étapes : une étape à la fois, vérification avant de passer, récapitulatif en direct. */
function etapes() {
  const f = $('[data-etapes]');
  if (!f) return;
  const blocs = $$('[data-etape]', f), suiv = $$('[data-suivant]', f), prec = $$('[data-precedent]', f);
  const num = $('[data-etape-num]', f), barre = $('[data-etape-barre]', f);
  let n = 0;
  const champsDe = (b) => $$('input, select, textarea', b).filter((c) => c.name);
  const valide = (b) => {
    for (const c of champsDe(b)) {
      if (c.type === 'radio') { if (c.required && !$$(`[name="${c.name}"]`, b).some((x) => x.checked)) return c; continue; }
      if (c.required && !c.value.trim()) return c;
      if (c.type === 'email' && c.value && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.value)) return c;
    }
    return null;
  };
  const montrer = (i, focus = true) => {
    n = Math.max(0, Math.min(blocs.length - 1, i));
    blocs.forEach((b, j) => { b.hidden = j !== n; });
    if (num) num.textContent = String(n + 1);
    if (barre) barre.style.transform = `scaleX(${(n + 1) / blocs.length})`;
    if (focus) { const t = $('legend', blocs[n]); if (t) { t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); } }
    window.ScrollTrigger && window.ScrollTrigger.refresh();
  };
  const recap = () => {
    const vide = f.dataset.vide || '';
    const val = (nom) => { const c = $$(`[name="${nom}"]`, f); const r = c.find((x) => x.type === 'radio' ? x.checked : true); if (!r) return vide; if (r.type === 'radio') return r.closest('label').textContent.trim(); return r.value.trim() || vide; };
    $$('[data-recap]').forEach((d) => { d.textContent = val(d.dataset.recap); });
  };
  suiv.forEach((b) => b.addEventListener('click', () => {
    const bad = valide(blocs[n]);
    if (bad) { bad.focus(); if (bad.reportValidity) bad.reportValidity(); return; }
    montrer(n + 1);
  }));
  prec.forEach((b) => b.addEventListener('click', () => montrer(n - 1)));
  /* À l'envoi : une erreur cachée dans une autre étape ramène sur cette étape. */
  f.addEventListener('submit', () => {
    for (let i = 0; i < blocs.length; i++) if (valide(blocs[i])) { if (i !== n) montrer(i, false); break; }
  }, true);
  f.addEventListener('input', recap); f.addEventListener('change', recap);
  recap();
  montrer(0, false);
}

demarrer({
  preparer() {
    tourner($('.rotor-tourne'), 24);
    tourner($('.champ-tourne'), 14);
    tourner($('.mire-tourne'), 18);
    const s = $('.skid-scene');
    if (s) skid = initSkid(s);
    flux(); onde(); calque(); cordon();
    trait('.pourqui-fil', '.pourqui-liste', 'scaleY', 'top 75%', 'bottom 55%');
    trait('.appel-cote', '.appel', 'scaleX', 'top 85%', 'center 50%');
    trait('.continents-trait', '.continents', 'scaleX', 'top 80%', 'bottom 60%');
    etapes();
    quand('pret', () => window.ScrollTrigger && window.ScrollTrigger.refresh());
  },
  /* Intro (moins de 3 s) : sur le bleu de plan, la grille se trace, le nom apparaît, une cote orange déroule
     les trois métiers, puis le logo glisse jusqu'à l'objet d'ouverture de la page et le panneau s'ouvre depuis lui. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-panneau', { '--grille': 0 }, { '--grille': 1, duration: .7, ease: 'power2.out' }, 0)
      .fromTo('.ouverture-nom', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: .6, ease: 'power2.inOut' }, .15)
      .fromTo('.ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: .5 }, .45)
      .fromTo('.ouverture-ligne', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .35 }, .6)
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-trait', { opacity: 0, duration: .25 }, 1.0);
    versObjet(tl, { a: 1.05 });
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set('.flux-colis', { clearProps: 'transform,opacity' });
  },
});
