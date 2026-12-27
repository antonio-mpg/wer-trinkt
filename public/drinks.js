// Getränke-Skins. Neues Getränk: Zeile in DRINKS ergänzen.
// [Kürzel, Name, Kategorie, Glas, Farbe unten, Farbe oben, Extras]
// Extras: schaum, schaumbraun, perlen, eis, limette, orange, minze, halm, beere, kaffee
const DRINKS = [
  ['pils', 'Bier', 'Bier', 'krug', '#f2a516', '#ffc83d', 'schaum perlen'],
  ['flaschenbier', 'Flaschenbier', 'Bier', 'bierflasche', '#e8960f', '#ffc23a', 'schaum perlen etikett'],
  ['tulpe', 'Pils', 'Bier', 'tulpe', '#f5b829', '#ffd75a', 'schaum perlen'],
  ['weizen', 'Weizen', 'Bier', 'weizen', '#dc8d17', '#f7b942', 'schaum perlen'],
  ['koelsch', 'Kölsch', 'Bier', 'stange', '#f7c437', '#ffdd6e', 'schaum perlen'],
  ['radler', 'Radler', 'Bier', 'krug', '#fbd65a', '#ffe98d', 'schaum perlen'],
  ['dunkel', 'Dunkles Bier', 'Bier', 'pint', '#2c1408', '#50270f', 'schaumbraun'],
  ['cider', 'Cider', 'Bier', 'pint', '#e9a93a', '#f7c763', 'perlen eis'],
  ['rotwein', 'Rotwein', 'Wein & Sekt', 'rot', '#5e0a20', '#8f1532', ''],
  ['weisswein', 'Weißwein', 'Wein & Sekt', 'weiss', '#ecd77a', '#f7eaa6', ''],
  ['rose', 'Rosé', 'Wein & Sekt', 'weiss', '#f79a94', '#ffb9ae', ''],
  ['schorle', 'Weinschorle', 'Wein & Sekt', 'weiss', '#f2e9b0', '#fbf6d6', 'perlen'],
  ['sekt', 'Sekt', 'Wein & Sekt', 'floete', '#f0cf62', '#f9e59a', 'perlen'],
  ['prosecco', 'Prosecco', 'Wein & Sekt', 'floete', '#f3dd8e', '#fbf0bf', 'perlen'],
  ['rosesecco', 'Rosé Secco', 'Wein & Sekt', 'floete', '#ff8f9c', '#ffbcc0', 'perlen'],
  ['gluehwein', 'Glühwein', 'Wein & Sekt', 'tasse', '#6d0c1e', '#951b30', 'orange'],
  ['sangria', 'Sangria', 'Wein & Sekt', 'ballon', '#9c1130', '#d63a3f', 'eis orange'],
  ['aperol', 'Aperol Spritz', 'Spritz', 'ballon', '#ff5a14', '#ff8a2b', 'eis perlen orange'],
  ['hugo', 'Hugo', 'Spritz', 'ballon', '#d9e8a0', '#eff6c9', 'eis perlen minze'],
  ['lillet', 'Lillet Wild Berry', 'Spritz', 'ballon', '#ee5c80', '#ff96a8', 'eis perlen beere'],
  ['limoncello', 'Limoncello Spritz', 'Spritz', 'ballon', '#fbe03e', '#fff08a', 'eis perlen minze'],
  ['mische', 'Mische', 'Longdrinks', 'becher', '#f0609a', '#ff9ac0', 'eis halm'],
  ['skinny', 'Skinny Bitch', 'Longdrinks', 'longdrink', '#cfe6ea', '#eaf6f7', 'eis perlen limette'],
  ['wodkao', 'Wodka-O', 'Longdrinks', 'longdrink', '#ff9d14', '#ffbd3f', 'eis halm'],
  ['wodkae', 'Wodka Energy', 'Longdrinks', 'longdrink', '#e8bf1c', '#f6dc58', 'eis perlen'],
  ['wodkalemon', 'Wodka Lemon', 'Longdrinks', 'longdrink', '#eee9a4', '#faf7d0', 'eis perlen limette'],
  ['colakorn', 'Cola-Korn', 'Longdrinks', 'longdrink', '#3a170a', '#6a3014', 'eis perlen'],
  ['whiskycola', 'Whisky-Cola', 'Longdrinks', 'tumbler', '#45190a', '#7d3813', 'eis'],
  ['cuba', 'Cuba Libre', 'Longdrinks', 'longdrink', '#3d180b', '#6e3317', 'eis limette'],
  ['gintonic', 'Gin Tonic', 'Longdrinks', 'ballon', '#cde3ee', '#e9f5fa', 'eis perlen limette'],
  ['berliner', 'Berliner Luft', 'Longdrinks', 'shot', '#d5f3ec', '#effcf8', ''],
  ['mule', 'Moscow Mule', 'Cocktails', 'kupfer', '#e6cf8c', '#f5e6b5', 'eis limette minze'],
  ['mojito', 'Mojito', 'Cocktails', 'longdrink', '#b9d98a', '#e2f0c4', 'eis minze halm'],
  ['caipi', 'Caipirinha', 'Cocktails', 'tumbler', '#cbdd8d', '#e5efb9', 'eis limette'],
  ['colada', 'Piña Colada', 'Cocktails', 'hurricane', '#f6e7b4', '#fff8df', 'orange halm'],
  ['beach', 'Sex on the Beach', 'Cocktails', 'hurricane', '#e92f3d', '#ffa534', 'eis orange halm'],
  ['sunrise', 'Tequila Sunrise', 'Cocktails', 'longdrink', '#dc2036', '#ffbe2e', 'eis orange'],
  ['espresso', 'Espresso Martini', 'Cocktails', 'martini', '#28120a', '#4a2413', 'schaumbraun kaffee'],
  ['wasser', 'Wasser', 'Ohne Alkohol', 'longdrink', '#a5dcf0', '#d3f0f9', 'perlen'],
  ['cola', 'Cola', 'Ohne Alkohol', 'longdrink', '#2f1208', '#5a2710', 'eis perlen'],
  ['apfel', 'Apfelschorle', 'Ohne Alkohol', 'longdrink', '#eebd44', '#f9da80', 'perlen'],
  ['osaft', 'Orangensaft', 'Ohne Alkohol', 'longdrink', '#ff9717', '#ffb63a', 'halm'],
  ['mate', 'Mate', 'Ohne Alkohol', 'flasche', '#d88f22', '#eeb04a', 'perlen'],
  ['bier0', 'Alkoholfreies Bier', 'Ohne Alkohol', 'krug', '#f0ae2c', '#fdcc58', 'schaum perlen'],
  ['anders', 'Etwas anderes', 'Eigenes', 'longdrink', '#ff5fa2', '#ff9cc6', 'eis perlen'],
].map(([id, name, cat, glass, c1, c2, x]) => ({ id, name, cat, glass, c1, c2, x: x.split(' ') }));

// Gläser im Feld 100 x 170. d = Innenraum, y = [oben, unten], s = Stiel, h = Henkel, r = Randpunkt für Deko
const stem = (a, b = 158) => `M50 ${a}V${b}M30 ${b}H70`, handle = (x, y, b) => `M${x} ${y}h9q13 0 13 13V${b - 13}q0 13-13 13h-10`;
const GLASSES = {
  krug: { d: 'M14 24H70V150Q70 158 62 158H22Q14 158 14 150Z', y: [24, 158], h: handle(70, 48, 128), r: [70, 24] },
  tulpe: { d: 'M27 12C22 62 32 106 46 126H54C68 106 78 62 73 12Z', y: [12, 126], s: stem(126), r: [73, 12] },
  weizen: { d: 'M27 8C20 52 40 92 35 158H65C60 92 80 52 73 8Z', y: [8, 158], r: [73, 8] },
  stange: { d: 'M33 10L36 158H64L67 10Z', y: [10, 158], r: [67, 10] },
  pint: { d: 'M21 12L31 158H69L79 12Z', y: [12, 158], r: [79, 12] },
  rot: { d: 'M25 18C10 68 22 106 50 108C78 106 90 68 75 18Z', y: [18, 108], s: stem(108), r: [75, 18] },
  weiss: { d: 'M31 18C20 64 28 100 50 102C72 100 80 64 69 18Z', y: [18, 102], s: stem(102), r: [69, 18] },
  floete: { d: 'M37 8C31 58 36 108 50 114C64 108 69 58 63 8Z', y: [8, 114], s: stem(114), r: [63, 8] },
  ballon: { d: 'M21 28C4 72 20 116 50 118C80 116 96 72 79 28Z', y: [28, 118], s: stem(118), r: [79, 28] },
  longdrink: { d: 'M26 14L30 158H70L74 14Z', y: [14, 158], r: [74, 14] },
  tumbler: { d: 'M16 66L22 158H78L84 66Z', y: [66, 158], r: [84, 66] },
  shot: { d: 'M28 80L35 158H65L72 80Z', y: [80, 158], r: [72, 80] },
  martini: { d: 'M7 30L50 98L93 30Z', y: [30, 98], s: stem(98), r: [93, 30] },
  hurricane: { d: 'M27 12C18 52 42 66 37 88C28 118 36 136 50 138C64 136 72 118 63 88C58 66 82 52 73 12Z', y: [12, 138], s: stem(138), r: [73, 12] },
  tasse: { d: 'M14 56L20 158H66L72 56Z', y: [56, 158], h: handle(71, 74, 130), r: [72, 56] },
  kupfer: { d: 'M14 58C12 100 18 140 24 158H64C70 140 76 100 74 58Z', y: [58, 158], h: handle(74, 74, 128), r: [74, 58], o: '#f08a4b' },
  becher: { d: 'M18 34L30 158H70L82 34Z', y: [34, 158], r: [82, 34], o: '#ff5a3c' },
  bierflasche: { d: 'M42 4H58V40C58 58 74 62 74 84V150Q74 158 66 158H34Q26 158 26 150V84C26 62 42 58 42 40Z', y: [4, 158], r: [58, 4], o: '#c9762b' },
  flasche: { d: 'M41 6H59V44C59 62 73 64 73 86V152Q73 158 67 158H33Q27 158 27 152V86C27 64 41 62 41 44Z', y: [6, 158], r: [59, 6] },
};
const drinkOf = d => DRINKS.find(x => x.id === (d && d.id)) || DRINKS[DRINKS.length - 1];
const drinkName = d => (d && d.name) || drinkOf(d).name;
// Extras, die man sich zum Getränk aussuchen kann: [Kürzel, Name]
const EXTRAS = [['', 'Ohne'], ['halm', 'Herz-Strohhalm'], ['rand', 'Glitzerrand'], ['schirm', 'Schirmchen'], ['schleife', 'Schleife'], ['kirsche', 'Kirschen']];
const EIS_HERZ = '<path d="M0 9C-15-1-13-13-6-13c3 0 5 2 6 5 1-3 3-5 6-5 7 0 9 12-6 22z"/>', EIS_STERN = '<path d="M0-12C1-3 3-1 12 0 3 1 1 3 0 12-1 3-3 1-12 0-3-1-1-3 0-12z"/>';
let glassNo = 0;
// Zeichnet ein Glas. level: 0 bis 1. Später mit setLevel(element, level) nachfüllen.
// Die Verläufe chrom, bonbon, kupfer, glas und licht stehen einmal für alle Gläser in app.js.
function glassSvg(d, level = .8) {
  const k = drinkOf(d), g = GLASSES[k.glass], [t, b] = g.y, H = b - t, id = 'gl' + (++glassNo), has = n => k.x.includes(n), foam = has('schaum') || has('schaumbraun'), [rx, ry] = g.r, extra = d && d.deko;
  const lx = +g.d.match(/^M([\d.]+)/)[1], cx = (lx + rx) / 2, hw = (rx - lx) / 2, metall = g.o === '#f08a4b' ? 'url(#kupfer)' : g.o === '#ff5a3c' ? 'url(#bonbon)' : 'url(#chrom)', flasche = k.glass.includes('flasche'), by = b + .5;
  const ice = [[35, 9, 14], [52, 14, -12], [43, 31, 28]].map(([x, y, a]) => `<g transform="rotate(${a} ${x + 8} ${t + y + 8})"><rect x="${x}" y="${t + y}" width="16" height="16" rx="4" fill="#fff" fill-opacity=".38" stroke="#fff" stroke-opacity=".75" stroke-width="1.2"/><path d="M${x + 4} ${t + y + 9}V${t + y + 5}H${x + 8}" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>`).join('');
  const bub = [[38, .35], [56, .5], [46, .7], [60, .8], [41, .9], [52, .28]].map(([x, y], i) => `<circle class="bub" style="animation-delay:${-i * .5}s" cx="${x}" cy="${t + H * y}" r="${2 + i % 2}" fill="#fff" fill-opacity=".45" stroke="#fff" stroke-width=".8"/>`).join('');
  const halm = extra === 'halm' ? `<path d="M${cx - 4} ${b - 14}L${rx - 9} ${ry - 9}" stroke="#fff" stroke-width="6.5" stroke-linecap="round"/><path d="M${cx - 4} ${b - 14}L${rx - 9} ${ry - 9}" stroke="#ff2f9e" stroke-width="6.5" stroke-dasharray="5 6"/><g transform="translate(${rx - 8} ${ry - 7}) scale(1.05)" fill="url(#bonbon)" stroke="#fff" stroke-width="1.6">${EIS_HERZ}</g>`
    : has('halm') ? `<path d="M${cx - 6} ${b - 16}L${rx - 12} ${ry - 8}l10-3" fill="none" stroke="#7a0048" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M${cx - 6} ${b - 16}L${rx - 12} ${ry - 8}l10-3" fill="none" stroke="#ff62bd" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>` : '';
  const scheibe = (c1, c2, c3) => `<g transform="translate(${rx - 1} ${ry + 3})"><circle r="13" fill="${c1}" stroke="#fff" stroke-width="1.4"/><circle r="9.6" fill="${c2}"/><path d="M0-9V9M-9 0H9M-6.4-6.4L6.4 6.4M6.4-6.4L-6.4 6.4" stroke="${c3}" stroke-width="1.6"/><path d="M-8-5A10 10 0 0 1-1-9.500" fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round" opacity=".9"/></g>`.replace(/(\.\d)00/g, '$1');
  const deko = extra === 'schirm' ? `<g transform="translate(${rx - 6} ${ry - 4}) rotate(24)"><path d="M0-6V44" stroke="#fff3c4" stroke-width="2.6" stroke-linecap="round"/><path d="M-23 2Q0-30 23 2Q17-3 11.500 2Q6-3 0 2Q-6-3-11.500 2Q-17-3-23 2Z" fill="url(#bonbon)" stroke="#fff" stroke-width="1.6"/><path d="M0-14Q-9-8-11.500 1M0-14Q9-8 11.500 1M0-14V1" stroke="#fff" stroke-width="1.500" fill="none"/></g>`.replace(/(\.\d)00/g, '$1')
    : extra === 'kirsche' ? `<g transform="translate(${lx + 3} ${ry + 2})"><path d="M2-2Q-3 8-7 14M2-2Q6 8 7 18" fill="none" stroke="#7fdc7a" stroke-width="2.4" stroke-linecap="round"/><g stroke="#fff" stroke-width="1.3" fill="#e0123c"><circle cx="-8" cy="20" r="8"/><circle cx="7" cy="25" r="8"/></g><g fill="#fff"><circle cx="-11" cy="17" r="2.3"/><circle cx="4" cy="22" r="2.3"/></g></g>` : '';
  const sy = g.s ? b + 9 : t + H * .72, schleife = extra === 'schleife' ? `<g transform="translate(${flasche ? 50 : cx} ${flasche ? 48 : sy})" stroke="#fff" stroke-width="1.6" stroke-linejoin="round" fill="url(#bonbon)"><path d="M-2 3L-13 21L-6 19L-2 24L2 5ZM2 3L13 21L6 19L2 24L-2 5Z"/><path d="M0 0C-10-13-24-12-23 0S-10 12 0 0C10-13 24-12 23 0S10 12 0 0Z"/><rect x="-5" y="-5.5" width="10" height="11" rx="4"/></g>` : '';
  const platz = extra !== 'halm' && extra !== 'schirm', deco = (platz && has('limette') ? scheibe('#4fb832', '#dcf7a4', '#86cf4c') : '') + (platz && has('orange') ? scheibe('#ff7d0a', '#ffcf6e', '#ff9d2e') : '')
    + (has('minze') ? `<g transform="translate(${cx + 4} ${ry - 2})" fill="#2fae5c" stroke="#d8ffe4" stroke-width="1"><ellipse cx="-8" cy="-3" rx="10" ry="5.5" transform="rotate(24)"/><ellipse cx="8" cy="-4" rx="10" ry="5.5" transform="rotate(-28)" fill="#55d07c"/><ellipse cy="-9" rx="5" ry="9"/></g>` : '');
  const label = has('etikett') ? `<rect x="27.5" y="96" width="45" height="38" fill="url(#bonbon)"/><path d="M27.5 97.500H72.500M27.500 132.500H72.500" stroke="#fff" stroke-width="3" stroke-dasharray=".1 4.500" stroke-linecap="round"/><g transform="translate(50 115) scale(1.15)" fill="#fff">${EIS_STERN}</g>`.replace(/(\.\d)00/g, '$1') : k.glass === 'flasche' ? `<rect x="28.5" y="100" width="43" height="30" fill="url(#chrom)"/><g transform="translate(50 115)" fill="#ff2f9e">${EIS_HERZ}</g>` : '';
  const top = (foam ? `<path d="M0 ${t + 13}V${t + 2}Q8 ${t - 5} 17 ${t + 1}T34 ${t + 1}T51 ${t + 1}T68 ${t + 1}T85 ${t + 1}T102 ${t + 1}V${t + 14}Q75 ${t + 20} 50 ${t + 14}T0 ${t + 14}Z" fill="${has('schaum') ? '#fff' : '#efcfa2'}"/><path d="M0 ${t + 12}Q25 ${t + 20} 50 ${t + 12}T100 ${t + 12}" fill="none" stroke="${has('schaum') ? '#cfe0ff' : '#c99a62'}" stroke-width="2.4"/>` : `<ellipse cx="50" cy="${t + 1.5}" rx="52" ry="3.4" fill="#fff" fill-opacity=".62"/>`)
    + (has('beere') ? `<circle cx="38" cy="${t + 9}" r="7" fill="#5b2f94" stroke="#fff" stroke-width=".8"/><circle cx="59" cy="${t + 11}" r="8" fill="#e01e58" stroke="#fff" stroke-width=".8"/><circle cx="36" cy="${t + 7}" r="1.8" fill="#fff"/><circle cx="56" cy="${t + 8}" r="2" fill="#fff"/>` : '')
    + (has('kaffee') ? `<g fill="#2c140a"><ellipse cx="44" cy="${t + 7}" rx="4" ry="2.6"/><ellipse cx="55" cy="${t + 7}" rx="4" ry="2.6"/></g>` : '');
  const kante = (p, w) => `<path d="${p}" class="ok" stroke-width="${w + 2.4}"/><path d="${p}" class="ol" stroke="${metall}" stroke-width="${w}"/>`;
  const rand = `<ellipse cx="${cx}" cy="${t}" rx="${hw + 1}" ry="${Math.max(2.2, hw * .11)}" class="ok" stroke-width="5.4"/><ellipse cx="${cx}" cy="${t}" rx="${hw + 1}" ry="${Math.max(2.2, hw * .11)}" class="ol" stroke="${metall}" stroke-width="3.2"/>`
    + (extra === 'rand' ? `<ellipse cx="${cx}" cy="${t}" rx="${hw + 1}" ry="${Math.max(2.2, hw * .11)}" class="ol" stroke="#ff4fb4" stroke-width="8" stroke-dasharray=".1 5.6"/><ellipse cx="${cx}" cy="${t}" rx="${hw + 1}" ry="${Math.max(2.2, hw * .11)}" class="ol" stroke="#fff" stroke-width="4.6" stroke-dasharray=".1 5.6" stroke-dashoffset="2.8"/><g fill="#fff"><g transform="translate(${lx} ${t - 7}) scale(.62)">${EIS_STERN}</g><g transform="translate(${rx - 4} ${t - 9}) scale(.42)">${EIS_STERN}</g></g>` : '');
  return `<svg class="gl" viewBox="0 -6 100 172" aria-hidden="true" data-h="${H}"><defs><clipPath id="${id}"><path d="${g.d}"/></clipPath><linearGradient id="${id}f" x1="0" y1="1" x2="0" y2="0"><stop offset=".1" stop-color="${k.c1}"/><stop offset=".9" stop-color="${k.c2}"/></linearGradient></defs>
${g.s ? kante(`M50 ${b}V157`, 4.4).replace(/url\(#chrom\)/g, '#dbe8ff') + `<ellipse cx="50" cy="158" rx="22" ry="4.6" fill="url(#chrom)" stroke="#0a1a6e" stroke-width="1.4"/>` : ''}${g.h ? kante(g.h, 7) : ''}<path d="${g.d}" fill="url(#glas)"/>
<g clip-path="url(#${id})">${halm}<rect class="pour" x="47" y="-10" width="6" height="176" fill="${k.c2}"/><g class="liq" style="transform:translateY(${(1 - level) * H + (level ? 0 : 24)}px)"><rect y="${t}" width="100" height="${H + 30}" fill="url(#${id}f)"${halm ? ' fill-opacity=".93"' : ''}/>${has('perlen') ? bub : ''}${has('eis') ? ice : ''}${top}</g><rect width="100" height="170" fill="url(#licht)"/>${g.s ? '' : `<rect y="${by - 9}" width="100" height="10" fill="${metall}"/><path d="M0 ${by - 10}H100" stroke="#0a1a6e" stroke-opacity=".5" stroke-width="1.4"/>`}${label}<path d="M${lx + hw * .34} ${t + 13}Q${lx + hw * .26} ${t + H * .42} ${lx + hw * .4} ${t + H * .66}" fill="none" stroke="#fff" stroke-width="${Math.max(3.4, hw * .17)}" stroke-linecap="round" opacity=".85"/><circle cx="${lx + hw * .48}" cy="${t + H * .76}" r="${Math.max(1.8, hw * .085)}" fill="#fff" opacity=".85"/></g>
${kante(g.d, 3.6)}${rand}${halm ? `<g>${halm.replace(/<path d="M[\d.-]+ [\d.-]+L/g, m => { const y0 = ry + 1, x0 = (cx - (extra === 'halm' ? 4 : 6)), x1 = extra === 'halm' ? rx - 9 : rx - 12, y1 = extra === 'halm' ? ry - 9 : ry - 8, yb = extra === 'halm' ? b - 14 : b - 16; return `<path d="M${(x0 + (x1 - x0) * (yb - y0) / (yb - y1)).toFixed(1)} ${y0}L` })}</g>` : ''}<g transform="translate(${rx - hw * .3} ${t + H * .22}) scale(${hw * .021 + .1})" fill="#fff">${EIS_STERN}</g>${deco}${deko}${schleife}</svg>`;
}
function setLevel(svg, level, pour) {
  const H = +svg.dataset.h; svg.querySelector('.liq').style.transform = `translateY(${(1 - level) * H + (level ? 0 : 24)}px)`;
  if (pour) { svg.classList.add('pouring'); clearTimeout(svg.pt); svg.pt = setTimeout(() => svg.classList.remove('pouring'), 430); }
}
