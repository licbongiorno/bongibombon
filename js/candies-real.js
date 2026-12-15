// Golosinas "realistas" (SVG 100×100 con volumen: degradés, brillos y sombras).
// Se usan en la intro de la home (inline, generadas por scripts/build.mjs) y en la lluvia del hero (canvas).
// Cada SVG usa ids propios con prefijo para que varias copias inline no choquen entre sí.

const S = (id, defs, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs>${defs.replace(/\bID-/g, id + "-")}</defs>${body.replace(/\bID-/g, id + "-")}</svg>`;
const rg = (id, stops, cx = '35%', cy = '30%', r = '75%') => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
const lg = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
const SHADOW = (cx = 50, cy = 90, rx = 30, ry = 5) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#ID-sh)"/>`;
const SHDEF = rg('ID-sh', [[0, '#3b1f2b', .35], [1, '#3b1f2b', 0]], '50%', '50%', '50%');

// Caramelo envuelto en celofán
const wrapper = (side) => {
  const m = side === 'l' ? '' : ' transform="translate(100 0) scale(-1 1)"';
  return `<g class="w-${side}"><g${m}><path d="M30 50 C24 44 18 36 6 30 C4 38 5 44 9 50 C5 56 4 62 6 70 C18 64 24 56 30 50Z" fill="url(#ID-cel)"/>
  <path d="M28 50 C20 45 14 40 7 34 M28 50 C20 50 13 50 7 50 M28 50 C20 55 14 60 7 66" stroke="#fff" stroke-opacity=".55" stroke-width="1.2" fill="none"/>
  <path d="M30 50 C24 44 18 36 6 30 C4 38 5 44 9 50 C5 56 4 62 6 70 C18 64 24 56 30 50Z" fill="none" stroke="#c98a12" stroke-opacity=".45" stroke-width="1"/>
  <path d="M27 46 l5 4 -5 4" fill="#e8a317" opacity=".8"/></g></g>`;
};
const caramelo = (id, c1 = '#ff8fab', c2 = '#e0244f', c3 = '#8f0f2e') => S(id,
  rg('ID-b', [[0, c1], [.55, c2], [1, c3]]) + lg('ID-cel', [[0, '#fff3c4'], [.5, '#ffd166'], [1, '#e9a91a']], 1, 1) + SHDEF,
  `${SHADOW(50, 80, 34, 5)}${wrapper('l')}${wrapper('r')}
  <g class="c-body"><ellipse cx="50" cy="50" rx="22" ry="19" fill="url(#ID-b)"/>
  <path d="M38 34 C33 40 32 46 33 52 M50 31 C46 38 45 46 47 56 C48 62 50 66 52 69 M62 34 C58 42 58 52 61 62" stroke="#fff" stroke-opacity=".85" stroke-width="3.4" stroke-linecap="round" fill="none"/>
  <ellipse cx="50" cy="50" rx="22" ry="19" fill="none" stroke="${c3}" stroke-opacity=".35" stroke-width="1.5"/>
  <ellipse cx="41" cy="40" rx="8" ry="4" fill="#fff" opacity=".7" transform="rotate(-25 41 40)"/>
  <circle cx="60" cy="60" r="2" fill="#fff" opacity=".5"/></g>`);

// Chupetín espiral
const chupetin = (id) => S(id,
  rg('ID-b', [[0, '#fff1b8'], [.5, '#ff9f1c'], [1, '#c2410c']]) + rg('ID-o', [[0, '#000', 0], [.7, '#000', 0], [1, '#5a1a00', .45]], '50%', '50%', '50%') + lg('ID-st', [[0, '#ffffff'], [1, '#d9cbb8']], 1, 0) + SHDEF,
  `${SHADOW(50, 93, 22, 3.5)}<rect x="46.5" y="58" width="7" height="38" rx="3.5" fill="url(#ID-st)"/>
  <circle cx="50" cy="38" r="30" fill="url(#ID-b)"/>
  <path d="M50 38 m0 -3 a3 3 0 1 1 -3 3 a6 6 0 0 1 6 -6 a9 9 0 0 1 9 9 a12 12 0 0 1 -12 12 a15 15 0 0 1 -15 -15 a18 18 0 0 1 18 -18 a21 21 0 0 1 21 21 a24 24 0 0 1 -24 24" stroke="#e11d48" stroke-width="4.5" stroke-linecap="round" fill="none" opacity=".85"/>
  <circle cx="50" cy="38" r="30" fill="url(#ID-o)"/>
  <ellipse cx="38" cy="22" rx="10" ry="5" fill="#fff" opacity=".75" transform="rotate(-30 38 22)"/>
  <circle cx="64" cy="50" r="2.4" fill="#fff" opacity=".5"/>`);

// Bombón de chocolate en pirotín
const bombon = (id) => S(id,
  rg('ID-b', [[0, '#a8724e'], [.45, '#5c2e1a'], [1, '#2a120a']]) + lg('ID-cup', [[0, '#ffe08a'], [.5, '#d9a21b'], [1, '#9a6a07']], 1, 0) + SHDEF,
  `${SHADOW(50, 92, 32, 4)}
  <path d="M16 56 L84 56 L76 90 L24 90Z" fill="url(#ID-cup)"/>
  <path d="M22 56 L27 90 M31 56 L34 90 M40 56 L41.5 90 M50 56 L50 90 M60 56 L58.5 90 M69 56 L66 90 M78 56 L73 90" stroke="#7a5205" stroke-opacity=".45" stroke-width="1.6"/>
  <ellipse cx="50" cy="52" rx="31" ry="27" fill="url(#ID-b)"/>
  <path d="M26 44 C34 36 42 50 50 40 S66 34 74 44" stroke="#c99470" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>
  <path d="M30 54 C38 48 46 58 54 50 S66 48 72 54" stroke="#c99470" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".6"/>
  <ellipse cx="38" cy="36" rx="9" ry="4" fill="#fff" opacity=".35" transform="rotate(-25 38 36)"/>`);

// Osito de goma translúcido
const gomita = (id, c1 = '#7cf5c9', c2 = '#06b386', c3 = '#03684d') => S(id,
  rg('ID-b', [[0, c1, .95], [.6, c2, .92], [1, c3, .95]], '40%', '35%', '70%') + SHDEF,
  `${SHADOW(50, 94, 26, 4)}
  <g fill="url(#ID-b)" stroke="${c3}" stroke-opacity=".35" stroke-width="1.2">
    <circle cx="33" cy="14" r="8"/><circle cx="67" cy="14" r="8"/>
    <circle cx="28" cy="50" r="8.5"/><circle cx="72" cy="50" r="8.5"/>
    <circle cx="33" cy="84" r="9.5"/><circle cx="67" cy="84" r="9.5"/>
    <ellipse cx="50" cy="64" rx="22" ry="24"/>
    <circle cx="50" cy="28" r="18"/>
  </g>
  <ellipse cx="50" cy="35" rx="7" ry="5" fill="${c1}" opacity=".7"/>
  <circle cx="44" cy="25" r="2" fill="${c3}" opacity=".7"/><circle cx="56" cy="25" r="2" fill="${c3}" opacity=".7"/>
  <ellipse cx="42" cy="18" rx="6" ry="3" fill="#fff" opacity=".6" transform="rotate(-30 42 18)"/>
  <ellipse cx="40" cy="56" rx="5" ry="9" fill="#fff" opacity=".35" transform="rotate(20 40 56)"/>
  <circle cx="30" cy="80" r="2.4" fill="#fff" opacity=".5"/>`);

// Confite tipo lenteja (con brillo de azúcar)
const confite = (id, c1, c2, c3) => S(id,
  rg('ID-b', [[0, c1], [.55, c2], [1, c3]], '38%', '30%', '75%') + SHDEF,
  `${SHADOW(50, 78, 30, 5)}<ellipse cx="50" cy="52" rx="34" ry="26" fill="url(#ID-b)"/>
  <ellipse cx="50" cy="56" rx="34" ry="22" fill="none" stroke="${c3}" stroke-opacity=".25" stroke-width="2"/>
  <ellipse cx="38" cy="40" rx="11" ry="5" fill="#fff" opacity=".75" transform="rotate(-18 38 40)"/>
  <circle cx="64" cy="62" r="2.5" fill="#fff" opacity=".4"/>`);

// Tableta de chocolate con papel aluminio
const chocolate = (id) => S(id,
  lg('ID-foil', [[0, '#f7f7f7'], [.3, '#bfc3c9'], [.55, '#ffffff'], [.8, '#9da3ab'], [1, '#e5e7ea']], 1, 1) + lg('ID-sq', [[0, '#8b4a2b'], [1, '#4a2112']], 1, 1) + lg('ID-wr', [[0, '#ff5c85'], [1, '#b0123d']], 1, 0) + SHDEF,
  `${SHADOW(50, 94, 32, 4)}<g transform="rotate(-8 50 50)">
  <rect x="18" y="8" width="64" height="84" rx="4" fill="url(#ID-foil)"/>
  <path d="M18 8 h64 v20 l-6 4 -8 -3 -8 4 -9 -3 -8 4 -9 -3 -8 3 -8 -2Z" fill="url(#ID-foil)" opacity=".8"/>
  <g fill="url(#ID-sq)" stroke="#2e1209" stroke-opacity=".35">
    ${[0, 1, 2].map(r => [0, 1].map(c => `<rect x="${24 + c * 27}" y="${32 + r * 14}" width="24" height="12" rx="2"/>`).join('')).join('')}
  </g>
  ${[0, 1, 2].map(r => [0, 1].map(c => `<path d="M${25 + c * 27} ${33 + r * 14} h22" stroke="#c48761" stroke-width="1.2" opacity=".7"/>`).join('')).join('')}
  <rect x="18" y="72" width="64" height="20" rx="3" fill="url(#ID-wr)"/>
  <path d="M28 82 h44" stroke="#ffd166" stroke-width="4" stroke-linecap="round"/>
  <path d="M22 12 l10 0 -8 60" stroke="#fff" stroke-width="2" opacity=".5" fill="none"/></g>`);

// Alfajor bañado en chocolate
const alfajor = (id) => S(id,
  lg('ID-side', [[0, '#3a1a0e'], [.5, '#6b3524'], [1, '#2a120a']], 1, 0) + rg('ID-top', [[0, '#9a5a3c'], [.6, '#5e2d1c'], [1, '#3b1a0e']], '40%', '30%', '70%') + lg('ID-ddl', [[0, '#f1c27d'], [1, '#c98a3e']]) + SHDEF,
  `${SHADOW(50, 86, 42, 5)}
  <path d="M8 46 v20 a42 14 0 0 0 84 0 v-20Z" fill="url(#ID-side)"/>
  <path d="M8 52 a42 13 0 0 0 84 0 v6 a42 13 0 0 1 -84 0Z" fill="url(#ID-ddl)"/>
  <ellipse cx="50" cy="46" rx="42" ry="14" fill="url(#ID-top)"/>
  <path d="M22 44 q7 -5 14 0 t14 0 t14 0 t14 0" stroke="#b07454" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>
  <ellipse cx="34" cy="40" rx="12" ry="3.5" fill="#fff" opacity=".3" transform="rotate(-6 34 40)"/>`);

// Bola de chicle
const chicle = (id) => S(id,
  rg('ID-b', [[0, '#ffe0ea'], [.5, '#ff7aa2'], [1, '#c2185b']]) + SHDEF,
  `${SHADOW(50, 88, 28, 4)}<circle cx="50" cy="50" r="32" fill="url(#ID-b)"/>
  <ellipse cx="38" cy="34" rx="11" ry="6" fill="#fff" opacity=".7" transform="rotate(-30 38 34)"/>
  <circle cx="66" cy="64" r="3" fill="#fff" opacity=".45"/>`);

export const REAL = {
  caramelo: caramelo('rc'),
  carameloAzul: caramelo('rca', '#a5e8ff', '#1e9bd7', '#0b4f7a'),
  chupetin: chupetin('rp'),
  bombon: bombon('rb'),
  gomita: gomita('rg'),
  gomitaRoja: gomita('rgr', '#ffb3b3', '#e63946', '#8c1c25'),
  gomitaAmarilla: gomita('rga', '#fff2b0', '#ffc233', '#b37b00'),
  confiteAmarillo: confite('rfa', '#fff4c2', '#ffd166', '#c99400'),
  confiteVerde: confite('rfv', '#b8ffe9', '#06d6a0', '#03785a'),
  confiteRosa: confite('rfr', '#ffd1dd', '#ef476f', '#9e1238'),
  confiteAzul: confite('rfz', '#d4f3ff', '#4cc9f0', '#1a6f94'),
  confiteNaranja: confite('rfn', '#ffd9c2', '#ff6b35', '#a8360d'),
  chocolate: chocolate('rh'),
  alfajor: alfajor('ra'),
  chicle: chicle('rk')
};
export const REAL_IDS = Object.keys(REAL);
/** SVG sin la sombra de apoyo (para golosinas que giran o caen). */
export const realSVG = (id, shadow = false) => shadow ? REAL[id] : REAL[id].replace(/<ellipse[^>]*-sh\)"\/>/, '');

const cache = new Map();
/** HTMLImageElement listo para canvas. */
export function realImage(id) {
  if (cache.has(id)) return cache.get(id);
  const img = new Image();
  img.decoding = 'async';
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(realSVG(id));
  const ready = img.decode ? img.decode().then(() => img).catch(() => img) : Promise.resolve(img);
  const entry = { img, ready };
  cache.set(id, entry);
  return entry;
}
export function preloadReal(ids) { return Promise.all(ids.map(id => realImage(id).ready)); }
