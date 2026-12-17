/* Skid de pompage en perspective isométrique, en cinq couches (une par métier de CM2S), pour la vue éclatée de l'accueil.
   Calculé à la génération : la page reçoit des polygones simples, sans calcul au chargement.
   Repère : x le long du châssis, y en travers, z vers le haut. Faces visibles : dessus, +x (flanc droit), +y (flanc gauche). */
const S = 0.75, OX = 154, OY = 262, C30 = Math.cos(Math.PI / 6), S30 = 0.5;
const P = (x, y, z) => [OX + (x - y) * C30 * S, OY + (x + y) * S30 * S - z * S];
const pts = (l) => l.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(' ');
const poly = (l, cls) => `<polygon class="${cls}" points="${pts(l)}"/>`;
const ligne = (l, cls = 'vec__detail') => `<polyline class="${cls}" points="${pts(l)}"/>`;

function boite(x0, y0, z0, dx, dy, dz) {
  const x1 = x0 + dx, y1 = y0 + dy, z1 = z0 + dz;
  return [
    poly([P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1)], 'vec__flanc vec__flanc--g'),
    poly([P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), P(x1, y0, z1)], 'vec__flanc vec__flanc--d'),
    poly([P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)], 'vec__dessus'),
  ].join('');
}

/* Enveloppe convexe (chaîne monotone) : silhouette d'un cylindre à partir de ses deux cercles projetés. */
function enveloppe(p) {
  p = [...p].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const bas = [], haut = [];
  for (const q of p) { while (bas.length >= 2 && cr(bas[bas.length - 2], bas[bas.length - 1], q) <= 0) bas.pop(); bas.push(q); }
  for (const q of p.reverse()) { while (haut.length >= 2 && cr(haut[haut.length - 2], haut[haut.length - 1], q) <= 0) haut.pop(); haut.push(q); }
  return bas.slice(0, -1).concat(haut.slice(0, -1));
}
/* Cercle dans le plan perpendiculaire à l'axe ('x', 'y' ou 'z'), au point c = [x, y, z]. */
function cercle(axe, c, r, n = 40) {
  const l = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2, u = r * Math.cos(t), v = r * Math.sin(t);
    if (axe === 'x') l.push(P(c[0], c[1] + u, c[2] + v));
    else if (axe === 'y') l.push(P(c[0] + u, c[1], c[2] + v));
    else l.push(P(c[0] + u, c[1] + v, c[2]));
  }
  return l;
}
/* Cylindre de a à b (même axe), rayon r : silhouette, puis la face visible (bout du côté +axe). */
function cylindre(axe, a, b, r, { nervures = 0, cls = 'vec__flanc vec__flanc--g' } = {}) {
  const ca = cercle(axe, a, r), cb = cercle(axe, b, r);
  let s = poly(enveloppe(ca.concat(cb)), cls);
  if (nervures) {
    const k = axe === 'x' ? 0 : axe === 'y' ? 1 : 2;
    for (let i = 0; i < nervures; i++) {
      const t = Math.PI * (0.15 + (0.7 * i) / Math.max(1, nervures - 1)) - (axe === 'z' ? 0 : Math.PI / 2);
      const u = r * Math.cos(t), v = r * Math.sin(t);
      const pa = [...a], pb = [...b];
      if (axe === 'x') { pa[1] += u; pa[2] += v; pb[1] += u; pb[2] += v; }
      else if (axe === 'y') { pa[0] += u; pa[2] += v; pb[0] += u; pb[2] += v; }
      else { pa[0] += u; pa[1] += v; pb[0] += u; pb[1] += v; }
      s += ligne([P(...pa), P(...pb)]);
    }
    void k;
  }
  const bout = (axe === 'x' ? b[0] >= a[0] : axe === 'y' ? b[1] >= a[1] : b[2] >= a[2]) ? cb : ca;
  return s + poly(bout, 'vec__dessus');
}
const bride = (axe, c, r, e = 5) => {
  const a = [...c], b = [...c], k = { x: 0, y: 1, z: 2 }[axe];
  a[k] -= e / 2; b[k] += e / 2;
  return cylindre(axe, a, b, r);
};
const groupe = (id, ancre, contenu, ecart, dx = 0) => `<g class="vec__piece" data-piece="${id}"${id === '5' ? ' data-effet="skid-eclate"' : ''} data-ecart="${ecart}" data-dx="${dx}" data-ancre="${ancre.map((v) => v.toFixed(1)).join(' ')}"><g>${contenu}</g></g>`;

export function skid() {
  /* 5 · Le plan d'étude : feuille posée sous le skid, quadrillage, empreinte du châssis et du moteur en tirets. */
  let plan = poly([P(-40, -24, -8), P(320, -24, -8), P(320, 134, -8), P(-40, 134, -8)], 'vec__dessus vec__feuille');
  for (let x = -20; x < 320; x += 20) plan += ligne([P(x, -24, -8), P(x, 134, -8)], 'vec__detail vec__grille');
  for (let y = -4; y < 134; y += 20) plan += ligne([P(-40, y, -8), P(320, y, -8)], 'vec__detail vec__grille');
  plan += ligne([P(0, 0, -8), P(300, 0, -8), P(300, 110, -8), P(0, 110, -8), P(0, 0, -8)], 'vec__detail vec__detail--tirets');
  plan += ligne([P(140, 21, -8), P(252, 21, -8), P(252, 89, -8), P(140, 89, -8), P(140, 21, -8)], 'vec__detail vec__detail--tirets');
  plan += ligne([P(250, 120, -8), P(318, 120, -8), P(318, 132, -8), P(250, 132, -8), P(250, 120, -8)], 'vec__detail');
  plan += ligne([P(-30, 124, -8), P(300, 124, -8)], 'vec__detail vec__cote');

  /* 4 · Le châssis : deux longerons et trois traverses en profilés. */
  let chassis = boite(0, 0, 0, 300, 12, 14);
  for (const x of [0, 144, 288]) chassis += boite(x, 12, 2, 12, 86, 10);
  chassis += boite(0, 98, 0, 300, 12, 14);
  chassis += boite(4, 30, 14, 2, 2, 0.01);

  /* 3 · La tuyauterie : aspiration avec ses brides, refoulement qui monte, vanne, collecteur. */
  let tuyau = cylindre('x', [-24, 55, 50], [64, 55, 50], 13);
  tuyau += bride('x', [-22, 55, 50], 21) + bride('x', [62, 55, 50], 21);
  tuyau += cylindre('z', [95, 55, 92], [95, 55, 168], 11);
  tuyau += bride('z', [95, 55, 112], 18);
  tuyau += boite(86, 46, 120, 18, 18, 14);
  tuyau += cylindre('z', [95, 55, 134], [95, 55, 148], 3);
  tuyau += bride('z', [95, 55, 150], 16, 3);
  tuyau += cylindre('x', [-6, 55, 168], [106, 55, 168], 11);
  tuyau += bride('x', [-4, 55, 168], 18);

  /* 2 · La motopompe : volute de pompe, protecteur d'accouplement, moteur à ailettes, boîte à bornes. */
  let moto = boite(74, 32, 14, 44, 46, 8);
  moto += cylindre('x', [72, 55, 52], [118, 55, 52], 38);
  moto += boite(118, 44, 38, 24, 22, 28);
  moto += boite(150, 30, 14, 92, 50, 8);
  moto += cylindre('x', [142, 55, 56], [238, 55, 56], 34, { nervures: 7 });
  moto += cylindre('x', [238, 55, 56], [252, 55, 56], 28);
  moto += boite(176, 42, 86, 34, 26, 16);

  /* 1 · L'armoire électrique : posée sur le châssis, porte, poignée et voyant. */
  let armoire = boite(262, 70, 14, 38, 40, 108);
  armoire += ligne([P(266, 110, 20), P(296, 110, 20), P(296, 110, 116), P(266, 110, 116), P(266, 110, 20)]);
  armoire += ligne([P(291, 110, 62), P(291, 110, 74)], 'vec__detail vec__poignee');
  armoire += `<circle class="vec__voyant" cx="${P(280, 110, 104)[0].toFixed(1)}" cy="${P(280, 110, 104)[1].toFixed(1)}" r="2.6"/>`;

  /* Ancres des traits : un point sur le flanc droit de chaque couche. */
  return [
    groupe('1', P(320, 60, -8), plan, 104),
    groupe('2', P(300, 60, 7), chassis, 42),
    groupe('3', P(106, 55, 168), tuyau, -112, -46),
    groupe('4', P(252, 55, 56), moto, -46),
    groupe('5', P(300, 90, 70), armoire, -150, 66),
  ].join('\n');
}
