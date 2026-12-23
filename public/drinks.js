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
let glassNo = 0;
// Zeichnet ein Glas. level: 0 bis 1. Später mit setLevel(element, level) nachfüllen.
function glassSvg(d, level = .8) {
  const k = drinkOf(d), g = GLASSES[k.glass], [t, b] = g.y, H = b - t, id = 'gl' + (++glassNo), has = n => k.x.includes(n), foam = has('schaum') || has('schaumbraun'), [rx, ry] = g.r;
  const ice = [[34, 8, 14], [52, 13, -12], [43, 30, 28]].map(([x, y, a]) => `<rect x="${x}" y="${t + y}" width="15" height="15" rx="3" transform="rotate(${a} ${x + 7} ${t + y + 7})" fill="#fff" opacity=".42"/>`).join('');
  const bub = [[38, .35], [56, .5], [46, .7], [60, .8], [41, .9], [52, .28]].map(([x, y], i) => `<circle class="bub" style="animation-delay:${-i * .5}s" cx="${x}" cy="${t + H * y}" r="1.9" fill="#fff" opacity=".7"/>`).join('');
  const deco = (has('halm') ? `<path d="M${rx - 24} ${ry + 60}L${rx - 8} ${ry - 12}l9-3" fill="none" stroke="#ff5a3c" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>` : '')
    + (has('limette') ? `<g transform="translate(${rx - 2} ${ry + 2})"><circle r="11" fill="#5fae3a"/><circle r="8.5" fill="#d9f0a3"/><path d="M0-8V8M-8 0H8M-6-6L6 6M6-6L-6 6" stroke="#8ccb55" stroke-width="1.5"/></g>` : '')
    + (has('orange') ? `<g transform="translate(${rx - 2} ${ry + 2})"><circle r="12" fill="#f77f12"/><circle r="9.3" fill="#ffc25c"/><path d="M0-9V9M-9 0H9M-6-6L6 6M6-6L-6 6" stroke="#f79a2e" stroke-width="1.5"/></g>` : '')
    + (has('minze') ? `<g transform="translate(${rx - 24} ${ry - 1})" fill="#3f9e4d"><ellipse cx="-6" cy="-3" rx="9" ry="5" transform="rotate(24)"/><ellipse cx="7" cy="-4" rx="9" ry="5" transform="rotate(-28)" fill="#58b860"/><ellipse cy="-8" rx="4.5" ry="8"/></g>` : '');
  const label = has('etikett') ? '<rect x="27" y="98" width="46" height="34" fill="#fff6e2"/><path d="M27 103H73M27 127H73" stroke="#d42a37" stroke-width="3"/><path d="M50 107l2.600 5.300 5.800.800-4.200 4.100 1 5.800-5.200-2.700-5.200 2.700 1-5.800-4.200-4.100 5.800-.800z" fill="#c9762b"/>'.replace(/(\.\d)00/g, '$1') : '';
  const top = (foam ? `<path d="M0 ${t + 13}V${t + 2}Q8 ${t - 4} 17 ${t + 1}T34 ${t + 1}T51 ${t + 1}T68 ${t + 1}T85 ${t + 1}T102 ${t + 1}V${t + 13}Q75 ${t + 18} 50 ${t + 13}T0 ${t + 13}Z" fill="${has('schaum') ? '#fffaf0' : '#e2bd8c'}"/>` : `<rect y="${t}" width="100" height="3" fill="#fff" opacity=".5"/>`)
    + (has('beere') ? `<circle cx="38" cy="${t + 9}" r="6" fill="#4b2a72"/><circle cx="59" cy="${t + 11}" r="7" fill="#c21c45"/>` : '')
    + (has('kaffee') ? `<g fill="#2c140a"><ellipse cx="44" cy="${t + 7}" rx="4" ry="2.6"/><ellipse cx="55" cy="${t + 7}" rx="4" ry="2.6"/></g>` : '');
  return `<svg class="gl" viewBox="0 -6 100 172" aria-hidden="true" data-h="${H}"><defs><clipPath id="${id}"><path d="${g.d}"/></clipPath><linearGradient id="${id}f" x1="0" y1="1" x2="0" y2="0"><stop offset=".1" stop-color="${k.c1}"/><stop offset=".9" stop-color="${k.c2}"/></linearGradient></defs>
<path d="${g.d}" fill="#fff" fill-opacity=".09"/>${g.s ? `<path d="${g.s}" class="ol"/>` : ''}${g.h ? `<path d="${g.h}" class="ol" ${g.o ? `style="stroke:${g.o}"` : ''}/>` : ''}
<g clip-path="url(#${id})"><rect class="pour" x="47" y="-10" width="6" height="176" fill="${k.c2}"/><g class="liq" style="transform:translateY(${(1 - level) * H + (level ? 0 : 24)}px)"><rect y="${t}" width="100" height="${H + 30}" fill="url(#${id}f)"/>${has('perlen') ? bub : ''}${has('eis') ? ice : ''}${top}</g><path d="M${100 - rx + 9} ${ry + 6}V${b - 12}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".28"/></g>${label}
<path d="${g.d}" class="ol" ${g.o ? `style="stroke:${g.o}"` : ''}/>${deco}</svg>`;
}
function setLevel(svg, level, pour) {
  const H = +svg.dataset.h; svg.querySelector('.liq').style.transform = `translateY(${(1 - level) * H + (level ? 0 : 24)}px)`;
  if (pour) { svg.classList.add('pouring'); clearTimeout(svg.pt); svg.pt = setTimeout(() => svg.classList.remove('pouring'), 430); }
}
