/* Dessins de Folleries. Les mascottes viennent des jeux eux-mêmes (Menteries, Niaiseries, Supercheries et Moqueries). */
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
loup: { boite: '4 0 292 246', dessin: `
<g stroke="#1b1220" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
<path d="M62 104c-24-10-44 0-49 22 14 14 36 16 54 4zM238 104c24-10 44 0 49 22-14 14-36 16-54 4z" fill="#ffb3ca"/>
<path d="M72 96L66 14c0-8 8-10 13-5l54 55zM228 96l6-82c0-8-8-10-13-5l-54 55z" fill="#66779a"/><path d="M84 80l-4-44 34 36zM216 80l4-44-34 36z" fill="#1b1220" stroke="none"/>
<path d="M150 44c16-14 38-8 44 8 20-4 36 12 32 32 18 6 24 26 12 40 12 14 6 36-12 42 2 20-14 38-34 36H108c-20 2-36-16-34-36-18-6-24-28-12-42-12-14-6-34 12-40-4-20 12-36 32-32 6-16 28-22 44-8z" fill="#fff8ea"/>
<path d="M150 80c40 0 64 22 68 58 4 44-22 104-68 104S78 182 82 138c4-36 28-58 68-58z" fill="#8797b8"/></g>
<path d="M150 168c40-14 62-4 60 14-8 32-30 57-60 57s-52-25-60-57c-2-18 20-28 60-14z" fill="#e6ebf5"/>
<circle cx="118" cy="136" r="22" fill="#fff"/><circle cx="184" cy="134" r="17" fill="#fff"/><circle cx="126" cy="139" r="9" fill="#1b1220"/><circle cx="190" cy="136" r="7" fill="#1b1220"/>
<path d="M90 112l42 12M210 104c-12-6-26-4-34 6" fill="none" stroke="#1b1220" stroke-width="9" stroke-linecap="round"/>
<path d="M130 164c0-12 40-12 40 0 0 11-12 18-20 18s-20-7-20-18z" fill="#1b1220"/>
<path d="M108 192c24 12 58 12 86-10-2 30-18 44-42 44-22 0-38-12-44-34z" fill="#1b1220" stroke="#1b1220" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M116 197l9 13 9-10 9 12 9-12 9 11 8-14 9 7 6-12c-22 13-46 14-68 5z" fill="#fff"/>` },
charmeur: { boite: '-2 0 304 304', dessin: `
<path d="M112 92 C70 76 34 44 22 6 C62 8 108 32 136 72 Z M196 92 C232 72 262 42 276 8 C238 10 196 32 172 70 Z" fill="#e39a57" stroke="#1a1016" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M104 74 C76 62 54 42 42 22 C70 28 96 44 114 66 Z M204 74 C226 60 246 42 256 24 C230 30 208 46 194 66 Z" fill="#ffd9c4"/>
<path d="M92 112 A20 20 0 0 0 64 134 A18 18 0 0 0 48 162 A18 18 0 0 0 40 194 A19 19 0 0 0 46 228 A20 20 0 0 0 68 256 A20 20 0 0 0 98 276 A20 20 0 0 0 132 288 A20 20 0 0 0 168 288 A20 20 0 0 0 202 278 A20 20 0 0 0 232 258 A20 20 0 0 0 254 230 A20 20 0 0 0 262 196 A18 18 0 0 0 256 164 A18 18 0 0 0 242 136 A19 19 0 0 0 216 114Z" fill="#d9823f" stroke="#1a1016" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M92 176 C70 186 58 200 58 216 C70 212 76 212 82 216 C74 226 74 238 80 248 C92 240 102 240 110 244 C112 256 122 266 134 270 C142 262 160 262 168 270 C182 266 192 256 194 244 C204 240 214 242 224 248 C230 238 230 226 222 216 C230 212 238 212 246 214 C246 200 236 186 216 176 Z" fill="#ffe2bd"/>
<path d="M154 82 C204 82 226 116 220 158 C222 190 212 214 200 226 C188 250 172 260 152 260 C132 260 114 250 104 226 C90 212 84 190 86 158 C80 116 104 82 154 82 Z" fill="#fff6e8" stroke="#1a1016" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="194" cy="150" r="27" fill="#fff" stroke="#1a1016" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="185" cy="156" r="12" fill="#1a1016"/><circle cx="189" cy="151" r="4" fill="#fff"/>
<path d="M164 150 A30 30 0 0 1 224 150 Z" fill="#e39a57" stroke="#1a1016" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M222 138 L236 128 M226 150 L240 146" stroke="#1a1016" stroke-width="6" stroke-linecap="round"/>
<path d="M126 184 C126 172 180 172 180 184 C180 196 164 206 153 206 C142 206 126 196 126 184 Z" fill="#6d4a3c" stroke="#1a1016" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M153 206 V218" stroke="#1a1016" stroke-width="6" stroke-linecap="round"/>
<path d="M112 216 C130 238 176 238 204 202" fill="none" stroke="#1a1016" stroke-width="8" stroke-linecap="round"/><path d="M196 196 C206 196 212 202 213 210" fill="none" stroke="#1a1016" stroke-width="6" stroke-linecap="round"/>
<path d="M122 228 C104 238 86 242 62 240" fill="none" stroke="#1a1016" stroke-width="13" stroke-linecap="round"/><path d="M122 228 C104 238 86 242 62 240" fill="none" stroke="#ffd400" stroke-width="6" stroke-linecap="round"/>
<path d="M222 116 Q221 100 226 84 Q232 70 246 62 Q233 64 222 58 Q220 43 226 30 Q215 39 200 40 Q190 30 188 16 Q177 26 170 40 Q148 36 128 44 Q103 49 86 68 Q68 82 62 104 Q63 126 52 144 Q59 138 68 138 Q71 156 64 172 Q71 161 84 156 Q92 172 90 190 Q94 174 106 164 Q116 172 120 184 Q119 167 128 152 Q136 154 142 160 Q149 145 150 128 Q166 121 176 106 Q191 108 206 104Z" fill="#e39a57" stroke="#1a1016" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M92 92 C82 106 78 120 78 134 M126 72 C108 92 100 116 102 142 M160 64 C140 82 128 104 126 130 M184 62 C176 70 170 78 166 86 M206 76 C200 80 196 84 194 90" fill="none" stroke="#a85a22" stroke-width="6" stroke-linecap="round"/>` }
};
const NOIR = '#1d0b45';
// Faux code QR : assez pour le reconnaître, pas un vrai code à scanner.
const QR = (x, y, c) => { // 9 x 9 cases de c
  const p = ['111010111', '101001101', '111011111', '001110010', '110100101', '010111001', '111001110', '101110010', '111010101'];
  return `<g transform="translate(${x} ${y})" fill="${NOIR}">` + p.map((l, j) => [...l].map((v, i) => v === '1' ? `<rect x="${i * c}" y="${j * c}" width="${c + .3}" height="${c + .3}"/>` : '').join('')).join('') + '</g>';
};
const cell = (x, y, a, ecran, dedans = '') => `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-17" y="-30" width="34" height="60" rx="7" fill="${NOIR}"/><rect x="-13" y="-25" width="26" height="50" rx="3" fill="${ecran}"/>${dedans}</g>`;
const lignes = '<path d="M-8 -14h16M-8 -6h11" stroke="#fff" stroke-width="4" stroke-linecap="round"/><rect x="-9" y="8" width="18" height="9" rx="3" fill="#d6e83e"/>';
const MODES = [
  // tout le monde sur son cell
  cell(24, 56, -14, '#0fa193', lignes) + cell(96, 56, 14, '#ff6a55', lignes) + `<g transform="translate(60 46)"><rect x="-23" y="-40" width="46" height="80" rx="9" fill="${NOIR}"/><rect x="-18" y="-34" width="36" height="68" rx="4" fill="#fff"/></g>` + QR(46.500, 24, 3) + '<rect x="47" y="60" width="26" height="9" rx="3" fill="#d6e83e"/>',
  // écran télé
  `<path d="M44 62l-8 12M76 62l8 12" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><rect x="10" y="4" width="100" height="62" rx="8" fill="${NOIR}"/><rect x="16" y="10" width="88" height="50" rx="3" fill="#ff6a55"/><rect x="22" y="16" width="38" height="38" rx="3" fill="#fff"/>` + QR(27.500, 21.500, 3) + '<path d="M68 24h28M68 34h20" stroke="#fff" stroke-width="5" stroke-linecap="round"/><rect x="67" y="43" width="28" height="10" rx="3" fill="#d6e83e"/>' + `<g transform="translate(24 76) scale(.5)">${cell(0, 0, -10, '#0fa193', lignes)}</g><g transform="translate(96 76) scale(.5)">${cell(0, 0, 10, '#7a4df0', lignes)}</g>`,
  // un seul téléphone
  `<g transform="translate(60 50) scale(1.150)">${cell(0, 0, 0, '#7a4df0', lignes)}</g><path d="M28 74C8 54 12 26 32 16M92 26c20 20 16 48-4 58" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><path d="M20 12l17 1-7 15zM100 88l-17-1 7-15z" fill="currentColor"/>`
];
const couleurs = ['#ff5f4a', '#d3e53a', '#17c3b2', '#ff7ab8'];
self.FolleriesDessins = {
  mascotte: (nom, titre) => { const m = MASCOTTES[nom]; return `<svg class="mascotte ${nom}" viewBox="${m.boite}" ${titre ? `role="img" aria-label="${titre}"` : 'aria-hidden="true"'}>${m.dessin}</svg>`; },
  mode: i => `<svg class="mode" viewBox="0 0 120 96" aria-hidden="true">${MODES[i]}</svg>`,
  // guirlande de fanions : la corde pend, chaque fanion suit sa pente; sur un écran très large, plus de fanions, pas des plus gros
  guirlande: () => { const n = Math.max(28, Math.ceil((self.innerWidth || 0) / 50)), L = n * 50, y = x => 6 + 34 * (1 - ((x / (L / 2)) - 1) ** 2);
    return `<svg class="guirlande" viewBox="0 0 ${L} 76" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path d="M0 6Q${L / 2} 74 ${L} 6" fill="none" stroke="currentColor" stroke-width="4"/>` +
      Array.from({ length: n }, (_, i) => { const a = i * 50 + 7, b = a + 36; return `<path d="M${a} ${y(a).toFixed(1)}L${b} ${y(b).toFixed(1)}L${(a + b) / 2} ${(y((a + b) / 2) + 34).toFixed(1)}z" fill="${couleurs[i % 4]}"/>`; }).join('') + '</svg>'; }
};
})();
