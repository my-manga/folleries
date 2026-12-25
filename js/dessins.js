/* Dessins de Folleries. Les mascottes viennent des jeux eux-mêmes (Menteries, Niaiseries et Supercheries). */
(() => {
const MASCOTTES = {
orignal: { boite: '14 18 292 226', dessin: `<g fill="#7a4a2b"><path d="M60 40c-30 4-48 30-40 52 8 20 34 22 52 14 10 18 28 26 46 24l4-22c-16-2-26-12-30-26 14-8 18-26 8-34-6 10-14 14-22 12 2-10-4-20-18-20z"/><path d="M260 40c30 4 48 30 40 52-8 20-34 22-52 14-10 18-28 26-46 24l-4-22c16-2 26-12 30-26-14-8-18-26-8-34 6 10 14 14 22 12-2-10 4-20 18-20z"/></g>
<path d="M112 86c10-20 86-20 96 0 18 34 20 70 10 100-8 26-26 58-58 58s-50-32-58-58c-10-30-8-66 10-100z" fill="#9b6238"/>
<ellipse cx="110" cy="96" rx="22" ry="12" fill="#9b6238" transform="rotate(-25 110 96)"/><ellipse cx="210" cy="96" rx="22" ry="12" fill="#9b6238" transform="rotate(25 210 96)"/>
<path d="M118 178c0-22 84-22 84 0 0 34-18 62-42 62s-42-28-42-62z" fill="#b57a4b"/>
<ellipse cx="140" cy="196" rx="7" ry="10" fill="#3b2314"/><ellipse cx="180" cy="196" rx="7" ry="10" fill="#3b2314"/>
<g fill="#fff" stroke="#1d1212" stroke-width="7"><circle cx="134" cy="138" r="22"/><circle cx="186" cy="138" r="22"/></g>
<path d="M156 138h8" stroke="#1d1212" stroke-width="7"/><circle cx="138" cy="141" r="8" fill="#1d1212"/><circle cx="182" cy="141" r="8" fill="#1d1212"/>
<path d="M118 218c14-14 30-16 42-6 12-10 28-8 42 6-8 12-24 14-42 4-18 10-34 8-42-4z" fill="#1d1212"/>
<path d="M112 112l18-8M208 112l-18-8" stroke="#3b2314" stroke-width="6" stroke-linecap="round"/>` },
raton: { boite: '40 4 220 272', dessin: `<g stroke="#15191c" stroke-width="6" stroke-linejoin="round">
<path d="M66 158c-20-30-16-62 4-66 18-3 36 14 44 34z" fill="#8d979c"/><path d="M234 158c20-30 16-62-4-66-18-3-36 14-44 34z" fill="#8d979c"/>
<path d="M150 112c62 0 104 40 104 92 0 46-46 74-104 74S46 250 46 204c0-52 42-92 104-92z" fill="#a9b3b8"/></g>
<path d="M78 146c-6-16-4-32 0-36 8 0 18 10 22 20zM222 146c6-16 4-32 0-36-8 0-18 10-22 20z" fill="#3b4348"/>
<path d="M150 158c30-14 74-6 92 22 8 24-10 44-42 42-24-2-36-16-50-16s-26 14-50 16c-32 2-50-18-42-42 18-28 62-36 92-22z" fill="#2b3236"/>
<path d="M52 176c12-20 34-32 60-32 16 0 30 4 38 10 8-6 22-10 38-10 26 0 48 12 60 32-16-14-34-20-56-20-18 0-32 4-42 12-10-8-24-12-42-12-22 0-40 6-56 20z" fill="#fff"/>
<ellipse cx="150" cy="236" rx="40" ry="32" fill="#fff"/>
<circle cx="106" cy="190" r="22" fill="#fff"/><circle cx="196" cy="188" r="17" fill="#fff"/>
<circle cx="112" cy="194" r="10" fill="#15191c"/><circle cx="191" cy="184" r="7" fill="#15191c"/><circle cx="115" cy="190" r="3" fill="#fff"/>
<path d="M136 214c0-8 28-8 28 0 0 9-8 15-14 15s-14-6-14-15z" fill="#15191c"/>
<path d="M150 229v8M122 240c10 14 46 14 58-4" fill="none" stroke="#15191c" stroke-width="5" stroke-linecap="round"/>
<path d="M150 247c4 0 20-2 22-6 6 16-2 28-11 28-8 0-12-10-11-22z" fill="#ff5f8a" stroke="#15191c" stroke-width="4" stroke-linejoin="round"/>
<g transform="rotate(-9 150 120)" stroke="#15191c" stroke-width="6" stroke-linejoin="round">
<path d="M138 10h24l36 104h-96z" fill="#ff7a1a"/><path d="M127.600 40h44.800l9.700 28h-64.200z" fill="#fff"/><path d="M111 88h78l5.500 16h-89z" fill="#fff"/>
<rect x="78" y="110" width="144" height="18" rx="7" fill="#ff7a1a"/></g>` },
loup: { boite: '7 -10 286 298', dessin: `
<g stroke="#1b1220" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
<path d="M36 285c-22-16-20-44 0-54 0-24 26-36 44-26h140c18-10 44 2 44 26 20 10 22 38 0 54z" fill="#fff8ea"/>
<path d="M62 104c-24-10-44 0-49 22 14 14 36 16 54 4zM238 104c24-10 44 0 49 22-14 14-36 16-54 4z" fill="#ffb3ca"/>
<path d="M72 96L66 14c0-8 8-10 13-5l54 55zM228 96l6-82c0-8-8-10-13-5l-54 55z" fill="#66779a"/>
<path d="M84 80l-4-44 34 36zM216 80l4-44-34 36z" fill="#1b1220" stroke="none"/>
<path d="M150 44c16-14 38-8 44 8 20-4 36 12 32 32 18 6 24 26 12 40 12 14 6 36-12 42 2 20-14 38-34 36H108c-20 2-36-16-34-36-18-6-24-28-12-42-12-14-6-34 12-40-4-20 12-36 32-32 6-16 28-22 44-8z" fill="#fff8ea"/></g>
<path d="M150 78c34 0 56 16 62 42 4 12 12 20 22 26-6 5-12 7-20 7 2 8 6 14 12 18-8 4-16 4-24 2-8 26-28 48-52 54-24-6-44-28-52-54-8 2-16 2-24-2 6-4 10-10 12-18-8 0-14-2-20-7 10-6 18-14 22-26 6-26 28-42 62-42z" fill="#8797b8"/>
<path d="M150 80c10 13 14 32 12 48h-24c-2-16 2-35 12-48z" fill="#56668a"/>
<path d="M150 136c-14-4-32 0-42 10-12 8-26 8-42 0 6 5 12 7 20 7-2 8-6 14-12 18 8 4 16 4 24 2 8 26 28 48 52 54 24-6 44-28 52-54 8 2 16 2 24-2-6-4-10-10-12-18 8 0 14-2 20-7-16 8-30 8-42 0-10-10-28-14-42-10z" fill="#e6ebf5"/>
<path d="M150 78c34 0 56 16 62 42 4 12 12 20 22 26-6 5-12 7-20 7 2 8 6 14 12 18-8 4-16 4-24 2-8 26-28 48-52 54-24-6-44-28-52-54-8 2-16 2-24-2 6-4 10-10 12-18-8 0-14-2-20-7 10-6 18-14 22-26 6-26 28-42 62-42z" fill="none" stroke="#1b1220" stroke-width="6" stroke-linejoin="round"/>
<path d="M94 122c12-7 32-5 44 12-14 9-34 6-44-12zM206 120c-12-8-32-6-44 13 14 9 34 6 44-13z" fill="#ffe14a"/>
<circle cx="126" cy="128" r="7" fill="#1b1220"/><circle cx="194" cy="124" r="7" fill="#1b1220"/><circle cx="128.500" cy="125.500" r="2.200" fill="#fff"/><circle cx="196.500" cy="121.500" r="2.200" fill="#fff"/>
<path d="M88 119c16-9 38-5 53 16M212 117c-16-10-38-6-53 17" fill="none" stroke="#1b1220" stroke-width="8" stroke-linecap="round"/>
<path d="M103 101l28 11M196 95c-10-4-20-1-27 8" fill="none" stroke="#1b1220" stroke-width="7" stroke-linecap="round"/>
<path d="M112 176c14 8 30 9 46 4 16 0 28-8 34-24 2 30-14 50-38 50-20 0-36-10-42-30z" fill="#1b1220"/>
<path d="M118 180l8 13 7-9 8 13 9-14 9 14 8-15 9 11 7-16c-9 5-16 7-23 6-14 4-28 3-41-2z" fill="#fff"/>
<path d="M112 176c14 8 30 9 46 4 16 0 28-8 34-24M184 153c5-2 11 0 14 5M106 172c1 4 4 6 8 6" fill="none" stroke="#1b1220" stroke-width="6" stroke-linecap="round"/>
<path d="M132 152c0-11 36-11 36 0 0 10-11 16-18 16s-18-6-18-16z" fill="#1b1220"/>
<g stroke="#1b1220" stroke-width="6" stroke-linejoin="round"><path d="M92 214c18 12 37 18 58 18s40-6 58-18l8 18c-20 14-42 21-66 21s-46-7-66-21z" fill="#ff3d7f"/><circle cx="150" cy="250" r="15" fill="#ffc21a"/></g>
<path d="M142 252h16" stroke="#1b1220" stroke-width="5" stroke-linecap="round"/>
<g stroke="#1b1220" stroke-width="6" stroke-linejoin="round" fill="#8797b8"><path d="M52 285c-2-20 6-32 16-32 5 0 8 3 9 6 3-4 6-6 11-6 5 0 9 3 10 7 3-3 6-4 10-4 10 0 14 14 12 29zM248 285c2-20-6-32-16-32-5 0-8 3-9 6-3-4-6-6-11-6-5 0-9 3-10 7-3-3-6-4-10-4-10 0-14 14-12 29z"/></g>
<path d="M77 262v14M98 263v13M223 262v14M202 263v13" stroke="#1b1220" stroke-width="5" stroke-linecap="round"/>` }
};
const NOIR = '#22102b';
// Faux code QR : assez pour le reconnaître, pas un vrai code à scanner.
const QR = (x, y, c) => { // 9 x 9 cases de c
  const p = ['111010111', '101001101', '111011111', '001110010', '110100101', '010111001', '111001110', '101110010', '111010101'];
  return `<g transform="translate(${x} ${y})" fill="${NOIR}">` + p.map((l, j) => [...l].map((v, i) => v === '1' ? `<rect x="${i * c}" y="${j * c}" width="${c + .3}" height="${c + .3}"/>` : '').join('')).join('') + '</g>';
};
const cell = (x, y, a, ecran, dedans = '') => `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-17" y="-30" width="34" height="60" rx="7" fill="${NOIR}"/><rect x="-13" y="-25" width="26" height="50" rx="3" fill="${ecran}"/>${dedans}</g>`;
const lignes = '<path d="M-8 -14h16M-8 -6h11" stroke="#fff" stroke-width="4" stroke-linecap="round"/><rect x="-9" y="8" width="18" height="9" rx="3" fill="#ffc21a"/>';
const MODES = [
  // tout le monde sur son cell
  cell(24, 56, -14, '#00706b', lignes) + cell(96, 56, 14, '#d32d24', lignes) + `<g transform="translate(60 46)"><rect x="-23" y="-40" width="46" height="80" rx="9" fill="${NOIR}"/><rect x="-18" y="-34" width="36" height="68" rx="4" fill="#fff"/></g>` + QR(46.500, 24, 3) + '<rect x="47" y="60" width="26" height="9" rx="3" fill="#ffc21a"/>',
  // écran télé
  `<path d="M44 62l-8 12M76 62l8 12" stroke="${NOIR}" stroke-width="6" stroke-linecap="round"/><rect x="10" y="4" width="100" height="62" rx="8" fill="${NOIR}"/><rect x="16" y="10" width="88" height="50" rx="3" fill="#d32d24"/><rect x="22" y="16" width="38" height="38" rx="3" fill="#fff"/>` + QR(27.500, 21.500, 3) + '<path d="M68 24h28M68 34h20" stroke="#fff" stroke-width="5" stroke-linecap="round"/><rect x="67" y="43" width="28" height="10" rx="3" fill="#ffc21a"/>' + `<g transform="translate(24 76) scale(.5)">${cell(0, 0, -10, '#00706b', lignes)}</g><g transform="translate(96 76) scale(.5)">${cell(0, 0, 10, '#d9620b', lignes)}</g>`,
  // un seul téléphone
  `<g transform="translate(60 50) scale(1.150)">${cell(0, 0, 0, '#d9620b', lignes)}</g><path d="M28 74C8 54 12 26 32 16M92 26c20 20 16 48-4 58" fill="none" stroke="${NOIR}" stroke-width="6" stroke-linecap="round"/><path d="M20 12l17 1-7 15zM100 88l-17-1 7-15z" fill="${NOIR}"/>`
];
const couleurs = ['#d32d24', '#fff', '#00706b', '#ff8a33'];
self.FolleriesDessins = {
  mascotte: (nom, titre) => { const m = MASCOTTES[nom]; return `<svg class="mascotte ${nom}" viewBox="${m.boite}" ${titre ? `role="img" aria-label="${titre}"` : 'aria-hidden="true"'}>${m.dessin}</svg>`; },
  mode: i => `<svg class="mode" viewBox="0 0 120 96" aria-hidden="true">${MODES[i]}</svg>`,
  // guirlande de fanions : la corde pend, chaque fanion suit sa pente
  guirlande: () => { const n = 28, L = 1400, y = x => 6 + 34 * (1 - ((x / (L / 2)) - 1) ** 2);
    return `<svg class="guirlande" viewBox="0 0 1400 76" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path d="M0 6Q700 74 1400 6" fill="none" stroke="currentColor" stroke-width="4"/>` +
      Array.from({ length: n }, (_, i) => { const a = i * 50 + 7, b = a + 36; return `<path d="M${a} ${y(a).toFixed(1)}L${b} ${y(b).toFixed(1)}L${(a + b) / 2} ${(y((a + b) / 2) + 34).toFixed(1)}z" fill="${couleurs[i % 4]}"/>`; }).join('') + '</svg>'; }
};
})();
