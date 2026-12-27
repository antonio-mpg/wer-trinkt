{
const COL = ['#ff7a59', '#ffc145', '#ff9ec4', '#7ad7e0', '#f4ecd8', '#c9a2ff', '#ff6d8a', '#9fd8a4', '#ffa95e', '#9db8ff', '#e6e05c', '#d8b49a'];
const $ = i => document.getElementById(i), W = ms => new Promise(r => setTimeout(r, ms));
const E = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const sips = n => n + (n === 1 ? ' Schluck' : ' Schlücke'), fmt = (n, u) => u === 'Jahr' ? String(n).replace('.', ',') : n.toLocaleString('de-DE', { maximumFractionDigits: 4 });
const EINZAHL = { Tage: 'Tag', Stunden: 'Stunde', Minuten: 'Minute', Sekunden: 'Sekunde', Monate: 'Monat', Jahre: 'Jahr', Hotdogs: 'Hotdog', Rollen: 'Rolle', Herzen: 'Herz', 'Zähne': 'Zahn', Millionen: 'Million', Zutaten: 'Zutat', Buchstaben: 'Buchstabe', 'Anläufe': 'Anlauf', Babys: 'Baby', Menschen: 'Mensch', Leute: 'Person', Tore: 'Tor', 'Köpfe': 'Kopf', Frauen: 'Frau', 'Männer': 'Mann', Kondome: 'Kondom', Fasern: 'Faser', Spermien: 'Spermium', Stellungen: 'Stellung' };
const einheit = (n, u) => n === 1 && EINZAHL[u] || u;
const withUnit = (n, u) => fmt(n, u) + (u && u !== 'Jahr' ? ' ' + einheit(n, u) : '');
const store = { get(k) { try { return localStorage.getItem(k) } catch (e) { return null } }, set(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v) } catch (e) { } } };
const parts = location.pathname.split('/').filter(Boolean);
let code = (parts[0] === 'r' ? parts[1] : parts[0]) || ''; code = window.DEMO ? '' : code.toUpperCase();
let token = code ? store.get('wt:' + code) : null, S = null, es = null, key = '', sel = null, run = 0, shown = '', menu = false, rules = false, modi = false, vt = { k: '', m: {} }, vtSpaeter = '', bekam = '', skin = false, zeig = false, spaeter = '', prost = '', wasHost = null, sure = false, ends = 0, lastBeep = -1;
let sound = false; // startet immer stumm, damit Spotify und Co. weiterlaufen
const by = id => S.players.find(p => p.id === id), me = () => by(S.me), isHost = () => !!S.me && S.me === S.host, name = id => { const p = by(id); return p ? p.name : 'Jemand' };
const col = id => { const p = by(id); return COL[p ? p.color : 0] };

/* ---------- Ton ---------- */
// Solange stumm ist, wird gar kein Audio geöffnet. Sonst könnte das Handy andere Musik anhalten.
let ac; function wake() { if (!sound) return; try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; /* sonst bleibt das iPhone im Stumm-Modus still */ ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume() } catch (e) { } }
function tone(f, at = 0, len = .6, vol = .25, type = 'triangle') { if (!sound || !ac || ac.state !== 'running') return; const t = ac.currentTime + at; for (const [m, v] of [[1, vol], [2.76, vol * .3]]) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f * m; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + .05) } }
const SC = [0, 2, 4, 7, 9], ding = k => tone(523 * 2 ** ((SC[k % 5] + 12 * Math.min(2, Math.floor(k / 5))) / 12));
function roll(s) { for (let t = 0; t < s; t += .055) tone(95 + Math.random() * 12, t, .07, .05 + .2 * t / s, 'sine') }
function fan() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .13, .5));[523, 784, 1047, 1319].forEach(f => tone(f, .56, 1.6, .16)) }
function party(n) { if (WINTER) feuerwerk(n); for (let i = 0; i < 60; i++) { const e = document.createElement('i'); e.className = 'conf'; e.style.cssText = `left:${Math.random() * 100}vw;background:${COL[i % 12]};animation-delay:${Math.random() * .9}s`; document.body.append(e); setTimeout(() => e.remove(), 4200) } }
const tonKnopf = () => `<button class="ton ${sound ? 'an' : ''}" data-a="ton" aria-label="${sound ? 'Ton ausschalten' : 'Ton einschalten'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/>${sound ? '<path d="M16 9q2.5 3 0 6M18.5 6.5q5 5.500 0 11"/>' : '<path d="M16.5 9.500l5 5M21.5 9.500l-5 5"/>'}</svg></button>`.replace(/\.500/g, '.5');
/* Spielmodi */
const SPIELE = {
  ex: ['Auf Ex', 'Du trinkst, was du dir verdienst. Wer zuerst ein leeres Glas hat, gewinnt, und alle anderen exen ihren Rest.', 'Abstimmen, schätzen, Schlücke verdienen. Wer zuerst ausgetrunken hat, gewinnt.', '<path d="M20 10H44L40 54H24Z" fill="none" stroke="#fffaf0" stroke-width="3.5" stroke-linejoin="round"/><path d="M25 44H39L38.3 51H25.7Z" fill="#f2a516"/>'],
  klassisch: ['Klassisch', 'Du verteilst, was du dir verdienst. Wer Schlücke abbekommt, trinkt. Gespielt wird, solange ihr wollt.', 'Abstimmen, schätzen, Schlücke verteilen.', '<path d="M32 30L12 14M32 30L52 14M32 30V52" fill="none" stroke="#fffaf0" stroke-width="3.5" stroke-linecap="round"/><circle cx="32" cy="30" r="8" fill="#ffd166"/><circle cx="11" cy="13" r="6.5" fill="#ff7a59"/><circle cx="53" cy="13" r="6.5" fill="#7ad7e0"/><circle cx="32" cy="54" r="6.5" fill="#9fd8a4"/>'] };
let wahl = SPIELE[store.get('wt-spiel')] ? store.get('wt-spiel') : 'ex';
const modiKnopf = '<button data-a="modi">Spielmodi</button>', spielart = () => S ? S.set.spiel : wahl;
function MODI() {
  const darf = !S || isHost(), jetzt = spielart();
  return `<div class="veil"><div class="sheet"><h1>Spielmodi</h1>${Object.entries(SPIELE).map(([k, [n, t, , bild]]) => `<button class="modus ${k === jetzt ? 'on' : ''}" data-a="${darf ? 'spielart' : 'nurhost'}" data-v="${k}" aria-pressed="${k === jetzt}"><svg viewBox="0 0 64 64" aria-hidden="true">${bild}</svg><span><b>${n}</b>${t}</span></button>`).join('')}<p class="soft">${darf ? S && S.phase !== 'lobby' ? 'Ein Wechsel gilt ab der nächsten Frage.' : 'In beiden Modi kommen dieselben Fragen.' : `Wechseln kann nur ${E(name(S.host))}.`}</p><button class="go" data-a="modi">Schließen</button></div></div>`;
}
/* Verbindung: online zum Server, in der Demo direkt zur Spiellogik im Browser */
const DEMO = window.DEMO || null;
/* Saison: vom 1. Dezember bis 6. Januar automatisch Weihnachten und Silvester. 'an' oder 'aus' erzwingt es. */
const SAISON = 'auto', heute = new Date(), WINTER = SAISON === 'an' || SAISON === 'auto' && (heute.getMonth() === 11 || heute.getMonth() === 0 && heute.getDate() < 7);
const JAHR = heute.getMonth() === 0 ? heute.getFullYear() : heute.getFullYear() + 1;
const HAT = WINTER ? '<svg class="hat" viewBox="0 0 100 70" aria-hidden="true"><path d="M22 64L50 8L78 64Q50 72 22 64Z" fill="#ffcf4a"/><path d="M36 36L50 8L55 18L31 46ZM26 56L64 36L70 48L38 67Q28 66 22 64Z" fill="#e0314b"/><g stroke="#fff6da" stroke-width="3.5" stroke-linecap="round"><path d="M50 9V1M50 9L42 3M50 9L58 3M50 9L41 10M50 9L59 10"/></g></svg>' : '';
/* Setzt den Partyhut mittig und gerade auf den Rand, egal welches Glas */
function mitHut(d, level) {
  const svg = glassSvg(d, level); if (!WINTER) return svg;
  const g = GLASSES[drinkOf(d).glass], rechts = g.r[0], links = g.h ? 14 : 100 - rechts, b = Math.min(74, Math.max(52, (rechts - links) * 1.15 / .56)), oben = g.r[1] + 9 - b * .7 * .93;
  return `<div class="hut">${svg}<div class="hat" style="width:${b}%;left:${(links + rechts) / 2 - b / 2}%;top:${oben / 172 * 100}%">${HAT}</div></div>`;
}
if (WINTER) document.body.classList.add('saison');
/* Look der Seite: Herz- und Sternchengirlande, Chrom-Skyline, Seifenblasen und Glitzer. Reine Deko. */
const KUSS = '<path d="M2 14C6 8 11 4 13.500 5C14.800 5.500 15.300 6.500 16 6.500S17.200 5.500 18.500 5C21 4 26 8 30 14C25 13.200 20 14 16 14.800C12 14 7 13.200 2 14Z"/><path d="M4 16C8 16 12 17.200 16 17.200S24 16 28 16C25.500 23 21 26.500 16 26.500S6.500 23 4 16Z"/>'.replace(/(\.\d)00/g, '$1');
const HERZ = '<path d="M16 28C2 18 3 5 11 5c3 0 4 2 5 4 1-2 2-4 5-4 8 0 9 13-5 23z"/>', FUNKEL = '<path d="M16 0C17 11 21 15 32 16 21 17 17 21 16 32 15 21 11 17 0 16 11 15 15 11 16 0z"/>';
{
  const neu = (id, html) => { const d = document.createElement('div'); d.id = id; d.setAttribute('aria-hidden', 'true'); d.innerHTML = html; return d }, z = (a, b) => a + Math.random() * (b - a);
  document.body.insertAdjacentHTML('afterbegin', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="chrom" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#a9c8ff"/><stop offset=".5" stop-color="#4f7fe0"/><stop offset=".8" stop-color="#e4f0ff"/><stop offset="1" stop-color="#8fb4ff"/></linearGradient><radialGradient id="bonbon" cx=".35" cy=".25" r=".9"><stop offset="0" stop-color="#ffe3f4"/><stop offset=".3" stop-color="#ff7cc8"/><stop offset="1" stop-color="#e00a83"/></radialGradient><linearGradient id="kupfer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6cf"/><stop offset=".45" stop-color="#ffa066"/><stop offset=".52" stop-color="#b8501c"/><stop offset="1" stop-color="#ffc79a"/></linearGradient><linearGradient id="glas" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".3" stop-color="#cfe4ff" stop-opacity=".1"/><stop offset=".75" stop-color="#9cc4ff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity=".3"/></linearGradient><linearGradient id="licht" x1="0" y1="0" x2="1" y2="0"><stop offset=".12" stop-color="#fff" stop-opacity=".3"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#2a0050" stop-opacity="0"/><stop offset=".92" stop-color="#2a0050" stop-opacity=".34"/></linearGradient><linearGradient id="lippen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6a86"/><stop offset=".5" stop-color="#e3002f"/><stop offset="1" stop-color="#a30024"/></linearGradient><linearGradient id="turm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2c4fd0"/><stop offset=".35" stop-color="#8fb8ff"/><stop offset=".5" stop-color="#3d63dd"/><stop offset="1" stop-color="#16248c"/></linearGradient></defs></svg>');
  $('head').before(neu('deko', Array.from({ length: 32 }, (_, i) => `<svg viewBox="0 0 64 34"><path d="M0 3Q32 21 64 3" fill="none" stroke="#bcd6ff" stroke-width="3" stroke-dasharray=".1 5" stroke-linecap="round"/><g class="b" transform="translate(21 9) scale(.7)">${i % 2 ? `<g fill="url(#bonbon)"><g class="herz">${HERZ}</g><g class="kuss" fill="url(#lippen)">${KUSS}</g></g><ellipse cx="10.500" cy="10" rx="2.500" ry="1.800" fill="#fff" opacity=".9"/>`.replace(/(\.\d)00/g, '$1') : `<g fill="url(#chrom)">${FUNKEL}</g>`}</g></svg>`).join('')));
  const H = [70, 110, 84, 150, 96, 62, 128, 88, 172, 104, 74, 138, 92, 118, 66, 146];
  document.body.append(neu('stadt', `<svg viewBox="0 0 800 200" preserveAspectRatio="xMidYMax slice">${H.map((h, i) => { const x = i * 50, b = 44 + i % 3 * 3, o = 200 - h, art = i % 4; return `<path d="${art === 0 ? `M${x} 200V${o + 22}Q${x} ${o} ${x + b / 2} ${o}T${x + b} ${o + 22}V200Z` : art === 1 ? `M${x} 200V${o + 18}H${x + 7}V${o + 8}H${x + 15}V${o}H${x + b - 15}V${o + 8}H${x + b - 7}V${o + 18}H${x + b}V200Z` : art === 2 ? `M${x} 200V${o + 26}L${x + b / 2} ${o}L${x + b} ${o + 26}V200Z` : `M${x} 200V${o}H${x + b}V200Z`}" fill="url(#turm)"/>${art !== 3 ? `<path d="M${x + b / 2} ${o + 2}V${o - 14}" stroke="#a9c8ff" stroke-width="2"/>` : ''}` + Array.from({ length: Math.floor((h - 26) / 13) }, (_, k) => `<path d="M${x + 6} ${o + 32 + k * 13}H${x + b - 6}" stroke="${(k + i) % 4 ? '#0f1c78' : '#7ff0ff'}" stroke-width="5" stroke-dasharray="${5 + (k + i) % 3} 3" opacity="${(k + i) % 4 ? .75 : .8}"/>`).join('') }).join('')}</svg>`));
  document.body.append(neu('blasen', Array.from({ length: 13 }, (_, i) => { const g = z(8, i % 4 ? 22 : 44); return `<i style="left:${z(0, 97)}vw;width:${g}px;height:${g}px;--dx:${z(-50, 50)}px;animation-duration:${z(13, 26)}s;animation-delay:-${z(0, 26)}s"></i>` }).join('')));
  document.body.append(neu('glitzer', [[5, 17, 20], [90, 24, 26], [14, 44, 13], [94, 52, 16], [3, 68, 24], [80, 74, 14], [48, 12, 12], [66, 38, 10], [30, 82, 18], [96, 88, 22]].map(([x, y, g], i) => `<svg viewBox="0 0 32 32" style="left:${x}%;top:${y}%;width:${g}px;animation-delay:-${i * .7}s" fill="#fff">${FUNKEL}</svg>`).join('')));
}
/* Dicke Chrom-Schrift mit pinkem Rand und Strasssteinen, für Logo und Countdown */
const CHROMSCHRIFT = (t, x, y, g, mitte) => { const a = `x="${x}" y="${y}" font-size="${g}"${mitte ? ' text-anchor="middle"' : ''}`, w = g * .1; return `<g font-family="Kopf,Outfit,sans-serif" stroke-linejoin="round" stroke-linecap="round"><text ${a} fill="none" stroke="#0a1a6e" stroke-width="${w * 4}">${t}</text><text ${a} fill="none" stroke="#e3108a" stroke-width="${w * 3.2}">${t}</text><text ${a} fill="none" stroke="#fff" stroke-width="${w * 2.3}" stroke-dasharray=".1 ${w * 2.32}" opacity=".95">${t}</text><text ${a} fill="none" stroke="#0a1a6e" stroke-width="${w * .9}">${t}</text><text ${a} fill="url(#chrom)">${t}</text></g>` };
const LOGO = () => `<h1 class="logo" aria-label="Wer trinkt?"><svg viewBox="0 0 340 172" aria-hidden="true"><defs><clipPath id="lg"><text x="18" y="70" font-size="62" font-family="Kopf,Outfit,sans-serif">Wer</text><text x="18" y="142" font-size="62" font-family="Kopf,Outfit,sans-serif">trinkt</text></clipPath></defs><g transform="skewX(-7) translate(12 0)">${CHROMSCHRIFT('Wer', 18, 70, 62)}${CHROMSCHRIFT('trinkt', 18, 142, 62)}<g clip-path="url(#lg)"><rect class="streif" x="-90" y="0" width="46" height="170" fill="#fff" opacity=".85" transform="skewX(-20)"/></g><g fill="none" stroke-linecap="round" stroke-linejoin="round">${[['#0a1a6e', 40], ['#e3108a', 33], ['#0a1a6e', 21], ['url(#chrom)', 14]].map(([f, w]) => `<path d="M262 90C262 68 306 66 306 90C306 106 284 106 284 122" stroke="${f}" stroke-width="${w}"/>`).join('')}</g><g class="punkt"><g transform="translate(284 153) scale(1.35)"><g transform="translate(-16 -16)" fill="url(#bonbon)" stroke="#fff" stroke-width="2.4" paint-order="stroke">${HERZ}<ellipse cx="10.5" cy="10" rx="2.6" ry="1.9" fill="#fff" stroke="none"/></g></g></g></g><g fill="#fff"><g class="blitz" transform="translate(150 6) scale(.9)">${FUNKEL}</g><g class="blitz zwei" transform="translate(308 44) scale(.7)">${FUNKEL}</g><g class="blitz drei" transform="translate(2 82) scale(.55)">${FUNKEL}</g></g></svg></h1>`;
const ZAHL = z => `<svg viewBox="0 0 300 300" aria-hidden="true"><g class="ring">${Array.from({ length: 12 }, (_, i) => `<g transform="rotate(${i * 30} 150 150) translate(150 26) scale(${i % 2 ? .8 : 1.15}) translate(-16 -16)" fill="${i % 2 ? 'url(#bonbon)' : '#fff'}">${i % 2 ? HERZ : FUNKEL}</g>`).join('')}</g><g class="zahl">${CHROMSCHRIFT(z, 150, 208, 160, true)}</g></svg>`;
/* Feuerwerk auf Leinwand: hinten dauerhaft und dezent, vorne groß bei Auflösung und Sieg */
const RUHE = matchMedia('(prefers-reduced-motion:reduce)').matches, FARBEN = ['#ff6ec7', '#7ff0ff', '#fff3c4', '#7cc4ff', '#c8ff7a', '#d59bff', '#ff9ad5'];
const FORM = { stern: new Path2D('M0-16C1-5 5-1 16 0 5 1 1 5 0 16-1 5-5 1-16 0-5-1-1-5 0-16z'), herz: new Path2D('M0 12C-14 2-13-11-5-11c3 0 4 2 5 4 1-2 2-4 5-4 8 0 9 13-5 23z') };
function Himmel(vorne) {
  const cv = document.createElement('canvas'), x = cv.getContext('2d'); let P = [], on = false, last = 0; cv.className = 'himmel ' + (vorne ? 'vorne' : 'hinten'); cv.setAttribute('aria-hidden', 'true'); document.body.append(cv);
  const size = () => { cv.width = innerWidth; cv.height = innerHeight }; size(); addEventListener('resize', size);
  function knallen(p) {
    const c = p.c, n = vorne ? 64 : 38, art = Math.floor(Math.random() * 4), v = (vorne ? 210 : 130) * (.8 + Math.random() * .5);
    for (let i = 0; i < n; i++) { const w = i / n * 6.283, k = art === 0 ? 1 : art === 1 ? (i % 2 ? 1 : .55) : art === 2 ? .3 + Math.random() * .8 : .75 + .35 * Math.sin(w * 5); rest.push({ x: p.x, y: p.y, vx: Math.cos(w) * v * k, vy: Math.sin(w) * v * k, t: 0, l: art === 2 ? 1.9 : 1.35, c: art === 1 && i % 2 ? FARBEN[(FARBEN.indexOf(c) + 2) % FARBEN.length] : c, g: art === 2 ? 95 : 60 }) }
    rest.push({ blitz: 1, x: p.x, y: p.y, t: 0, l: .28, c });
  }
  function bild(now) {
    const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; x.clearRect(0, 0, cv.width, cv.height); x.lineCap = 'round';
    const neu = []; for (const p of P) {
      p.t += dt; if (p.t < 0) { neu.push(p); continue }
      if (p.rakete) { const q = p.t / p.l; if (q >= 1) { knallen({ x: p.x1, y: p.y1, c: p.c }); if (p.ton) knall(); continue } const e = 1 - (1 - q) ** 2, px = p.x0 + (p.x1 - p.x0) * e + Math.sin(p.t * 22) * 1.5, py = p.y0 + (p.y1 - p.y0) * e; x.globalAlpha = .9; x.strokeStyle = '#ffd89a'; x.lineWidth = vorne ? 3 : 2; x.beginPath(); x.moveTo(px, py); x.lineTo(px - (p.x1 - p.x0) * .03, py + 26 * (1 - q) + 6); x.stroke(); neu.push(p); continue }
      const a = 1 - p.t / p.l; if (a <= 0) continue;
      if (p.blitz) { x.globalAlpha = a * .5; x.fillStyle = '#fff'; x.beginPath(); x.arc(p.x, p.y, (vorne ? 46 : 26) * (1 - a * .5), 0, 7); x.fill(); neu.push(p); continue }
      const b = .16 ** dt; p.vx *= b; p.vy = p.vy * b + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.form) { x.save(); x.globalAlpha = Math.min(1, a * 1.6); x.translate(p.x, p.y); x.rotate(p.w + p.t * 2); const g = p.gr * (.45 + a * .55); x.scale(g, g); x.fillStyle = p.c; x.fill(p.form); x.restore(); neu.push(p); continue }
      x.globalAlpha = a < .35 && Math.random() < .35 ? 0 : a; x.strokeStyle = p.c; x.lineWidth = vorne ? 2.8 : 2; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(p.x - p.vx * .055, p.y - p.vy * .055); x.stroke(); neu.push(p);
    }
    P = neu.concat(rest); rest = []; if (P.length) requestAnimationFrame(bild); else { on = false; x.clearRect(0, 0, cv.width, cv.height) }
  }
  let rest = [];
  const los = () => { if (!on) { on = true; last = performance.now(); requestAnimationFrame(bild) } };
  return { platzen(px, py) { if (RUHE || P.length > 1400) return; knallen({ x: px, y: py, c: FARBEN[Math.floor(Math.random() * FARBEN.length)] }); los() },
    funke(px, py, vx, vy) { if (RUHE || P.length > 1400) return; rest.push({ x: px, y: py, vx, vy, t: 0, l: .35 + Math.random() * .4, c: ['#ffd166', '#fff3c4', '#ff9a4a'][Math.floor(Math.random() * 3)], g: 120 }); los() },
    glitzer(px, py, n = 1, kraft = 40) { if (RUHE || P.length > 1400) return; for (let i = 0; i < n; i++) { const w = Math.random() * 6.283, v = kraft * (.4 + Math.random()), herz = Math.random() < .38; rest.push({ x: px + (Math.random() - .5) * 14, y: py + (Math.random() - .5) * 14, vx: Math.cos(w) * v, vy: Math.sin(w) * v - 12, t: 0, l: .6 + Math.random() * .6, g: 70, form: herz ? FORM.herz : FORM.stern, gr: .3 + Math.random() * .45, w: herz ? -.4 : Math.random() * 6, c: herz ? ['#ff6ec7', '#ff9ad5', '#ff3fa8'][Math.floor(Math.random() * 3)] : ['#fff', '#fff', '#cfe6ff', '#ffd1ee'][Math.floor(Math.random() * 4)] }) } los() },
    rakete(o = {}) { if (RUHE || document.hidden || P.length > 900) return; const w = cv.width, h = cv.height, x1 = (o.x ?? .1 + Math.random() * .8) * w; (on ? rest : P).push({ rakete: 1, x0: x1 + (Math.random() - .5) * w * .25, y0: h, x1, y1: (o.y ?? .08 + Math.random() * .34) * h, t: -(o.warte || 0), l: vorne ? .75 : 1.1, c: FARBEN[Math.floor(Math.random() * FARBEN.length)], ton: o.ton }); los() } };
}
const HINTEN = WINTER ? Himmel(false) : null, VORNE = Himmel(true);
/* Glitzerspur aus Sternen und Herzchen an Finger oder Maus. In der Saison fliegt dazu die kleine Rakete, und Antippen freier Flächen macht Feuerwerk. */
if (!RUHE) {
  const R = document.createElement('div'); R.id = 'zeiger'; R.setAttribute('aria-hidden', 'true');
  if (WINTER) R.innerHTML = '<svg viewBox="-12 -26 24 52"><path d="M4 8V25" stroke="#c9a06a" stroke-width="2" stroke-linecap="round"/><path d="M-7-10H7V13H-7Z" fill="#e0314b"/><path d="M-7-4L7-9V-3L-7 2ZM-7 8L7 3V9L-7 13Z" fill="#fff3c4"/><path d="M-9-9L0-25L9-9Z" fill="#ffcf4a"/></svg>';
  document.body.append(R);
  let x = 0, strecke = 0, y = 0, zx = 0, zy = 0, w = 0, an = false, zuletzt = 0, vor = 0, start = null;
  const ziel = (px, py) => { zx = px; zy = py; zuletzt = performance.now(); if (!an) { an = true; x = px; y = py + 30; vor = zuletzt; R.classList.add('da'); requestAnimationFrame(flug) } };
  function flug(now) {
    const dt = Math.min(.05, (now - vor) / 1000); vor = now; const k = 1 - Math.exp(-9 * dt), dx = (zx - x) * k, dy = (zy - y) * k; x += dx; y += dy;
    const tempo = Math.hypot(dx, dy); if (tempo > .6) { const soll = Math.atan2(dx, -dy); w += Math.atan2(Math.sin(soll - w), Math.cos(soll - w)) * Math.min(1, dt * 14) }
    R.style.transform = `translate(${x}px,${y}px) rotate(${w}rad)`;
    if (tempo > .6 && WINTER) for (let i = 0; i < 2; i++) VORNE.funke(x - Math.sin(w) * 19, y + Math.cos(w) * 19, -Math.sin(w) * 90 + (Math.random() - .5) * 90, Math.cos(w) * 90 + (Math.random() - .5) * 90);
    strecke += tempo; if (strecke > 13) { strecke = 0; VORNE.glitzer(WINTER ? x - Math.sin(w) * 24 : x, WINTER ? y + Math.cos(w) * 24 : y, 1, 34) }
    if (now - zuletzt > 650) { an = false; R.classList.remove('da') } else requestAnimationFrame(flug);
  }
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') ziel(e.clientX, e.clientY) }, { passive: true });
  addEventListener('touchmove', e => { const t = e.touches[0]; if (t) ziel(t.clientX, t.clientY - 34) }, { passive: true });
  addEventListener('pointerdown', e => { start = { x: e.clientX, y: e.clientY, t: performance.now() } }, { passive: true });
  addEventListener('pointercancel', () => { start = null }, { passive: true });
  addEventListener('pointerup', e => {
    if (!start || Math.hypot(e.clientX - start.x, e.clientY - start.y) > 14 || performance.now() - start.t > 700) return; start = null;
    if (e.target.closest && e.target.closest('button,a,input,select,textarea,label,summary,#demo')) return; if (WINTER) { VORNE.platzen(e.clientX, e.clientY); knall() } else { VORNE.glitzer(e.clientX, e.clientY, 22, 190); tone(1568, 0, .3, .1) }
  }, { passive: true });
}
function pfeifen(at) { if (!sound || !ac || ac.state !== 'running') return; const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(500, t); o.frequency.exponentialRampToValueAtTime(1900, t + .7); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.045, t + .1); g.gain.exponentialRampToValueAtTime(.0001, t + .74); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .8) }
let rausch = null; function knall() { if (!sound || !ac || ac.state !== 'running') return; const t = ac.currentTime; if (!rausch) { rausch = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = rausch.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1 } const b = ac.createBufferSource(), fi = ac.createBiquadFilter(), g = ac.createGain(); b.buffer = rausch; fi.type = 'lowpass'; fi.frequency.setValueAtTime(1500, t); fi.frequency.exponentialRampToValueAtTime(120, t + .7); g.gain.setValueAtTime(.3, t); g.gain.exponentialRampToValueAtTime(.0001, t + .85); b.connect(fi).connect(g).connect(ac.destination); b.start(t); b.stop(t + .9) }
function feuerwerk(n = 5, takt = .38) { if (!WINTER || RUHE) return; for (let i = 0; i < n; i++) { const w = i * takt, laut = i % 2 === 0; VORNE.rakete({ warte: w, ton: laut }); if (laut) pfeifen(w) } }
/* Dauerfeuerwerk im Hintergrund. Während einer Frage nur selten, damit es nicht ablenkt. */
if (WINTER) (function weiter() { if (!S || !S.paused) HINTEN.rakete(); const p = S ? S.phase : 'start'; setTimeout(weiter, (p === 'win' ? 420 : p === 'ask' || p === 'count' ? 3800 : 1300) * (.7 + Math.random() * .7)) })();
/* Zeit bis Mitternacht an Silvester */
const uhr = () => WINTER ? '<p class="uhr"></p>' : ''; let jahr = null;
function tick() {
  const n = new Date(), neu = n.getMonth() === 0, z = new Date(n.getFullYear() + 1, 0, 1) - n, t = Math.floor(z / 864e5), p = x => String(Math.floor(x)).padStart(2, '0');
  if (WINTER && jahr !== null && jahr !== n.getFullYear()) { feuerwerk(40, .25); toast('Frohes neues Jahr!') } jahr = n.getFullYear();
  const h = neu ? '<b>Frohes neues Jahr!</b>' : t ? `Noch <b>${t} ${t === 1 ? 'Tag' : 'Tage'} und ${p(z / 36e5 % 24)}:${p(z / 6e4 % 60)}:${p(z / 1e3 % 60)}</b> bis <b class="jahr">${JAHR}</b>` : `Noch <b>${p(z / 36e5)}:${p(z / 6e4 % 60)}:${p(z / 1e3 % 60)}</b> bis <b class="jahr">${JAHR}</b>`;
  document.querySelectorAll('.uhr').forEach(e => { e.innerHTML = h });
}
if (WINTER) setInterval(tick, 1000);
let tt; function toast(m) { $('toast').textContent = m; $('toast').classList.add('show'); clearTimeout(tt); tt = setTimeout(() => $('toast').classList.remove('show'), 3200) }
/* Bildschirm anlassen, solange das Spiel offen ist */
let lock; async function awake() { try { if (!lock || lock.released) lock = await navigator.wakeLock.request('screen') } catch (e) { } }

/* ---------- Verbindung ---------- */
async function post(url, o) { if (DEMO) return DEMO.post(url, o); const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(o) }); const j = await r.json().catch(() => ({})); return { ok: r.ok, status: r.status, ...j } }
async function act(a, v) { try { const r = await post('/api/do', { code, token, a, v }); if (r.status === 404) return gone(r.error); if (!r.ok && a !== 'ping') toast(r.error || 'Das hat nicht geklappt.'); return r.ok } catch (e) { if (a !== 'ping') toast('Keine Verbindung. Versuch es gleich nochmal.') } }
function gone(m) { if (es) es.close(); es = null; if (token) store.set('wt:' + code, null); token = null; S = null; menu = rules = modi = skin = false; wasHost = null; key = ''; run++; code = ''; url('/'); home(); toast(m || 'Diese Runde gibt es nicht mehr.') }
function connect() {
  if (es) es.close();
  es = DEMO ? DEMO.events(code, token) : new EventSource('/api/events?code=' + code + '&token=' + token);
  es.onmessage = e => { const d = JSON.parse(e.data); if (d.gone) return gone('Du bist nicht mehr in dieser Runde.'); S = d; ends = Date.now() + S.left; draw() };
  es.onerror = () => { if (es && es.readyState === 2) { es = null; check() } };
}
async function check() { await act('ping'); if (token) setTimeout(() => { if (!es && token) connect() }, 1500) }
setInterval(() => { if (token && S) act('ping') }, 5000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { awake(); if (token) { connect(); act('ping') } } });

const url = u => { if (!DEMO) history.replaceState(null, '', u) };

/* Merkt sich auf diesem Handy, welche Fragen schon dran waren, damit sie in neuen Runden nicht wiederkommen */
const kenn = t => { let h = 5381; for (let i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) >>> 0; return h.toString(36) };
const gekannt = () => { try { const l = JSON.parse(store.get('wt-kennt')); return Array.isArray(l) ? l : [] } catch (e) { return [] } };
const merken = t => { const k = kenn(t); store.set('wt-kennt', JSON.stringify([...gekannt().filter(x => x !== k), k].slice(-600))) };

/* ---------- Startseite ---------- */
function home(err) {
  document.body.classList.remove('heiss');
  $('over').innerHTML = ''; $('head').innerHTML = '<span></span><span class="row">' + tonKnopf() + (code ? '' : modiKnopf) + '</span>';
  const inv = !!code;
  $('app').innerHTML = `<div class="home"><div class="cups">${(WINTER ? ['flaschenbier', 'sekt', 'aperol', 'sekt'] : ['pils', 'aperol', 'rotwein', 'rosesecco']).map((id, i) => i ? glassSvg({ id }, .82) : mitHut({ id }, .82)).join('')}</div>
<div>${LOGO()}<p class="soft" id="unter" style="margin-top:8px">${inv ? 'Du bist zur Runde ' + E(code) + ' eingeladen.' : SPIELE[wahl][2]}</p></div>${uhr()}
<form id="f"><label for="nm">Dein Name</label><input id="nm" maxlength="14" autocomplete="off" placeholder="Muss nicht dein echter sein" value="${E(store.get('wt-name') || '')}">
${inv ? '<button class="go">Mitspielen</button>' : '<button class="go">Runde erstellen</button>'}</form>
${inv ? '<button id="own">Lieber eine eigene Runde erstellen</button>' : `<form id="j"><label for="cd">Oder Code eingeben</label><div class="row" style="flex-wrap:nowrap"><input id="cd" maxlength="4" autocomplete="off" autocapitalize="characters" placeholder="ABCD" style="text-transform:uppercase"><button style="min-height:56px">Beitreten</button></div></form>`}
<button data-a="rules">Regeln lesen</button><p class="soft">Klappt genauso gut mit alkoholfreien Getränken. Aussteigen geht immer.</p></div>`;
  if (WINTER) tick();
  $('f').onsubmit = e => { e.preventDefault(); const n = $('nm').value.trim(); if (!n) { $('nm').focus(); return toast('Gib erst deinen Namen ein.') } wake(); $('app').innerHTML = '<div id="sk"></div>'; scrollTo(0, 0); skins($('sk'), d => enter(inv ? '/api/join' : '/api/create', n, d), 'Weiter zur Lobby', () => home()) };
  if ($('j')) $('j').onsubmit = e => { e.preventDefault(); const c = $('cd').value.trim().toUpperCase(); if (!/^[A-Z]{4}$/.test(c)) return toast('Der Code hat 4 Buchstaben.'); location.href = '/r/' + c };
  if ($('own')) $('own').onclick = () => { code = ''; url('/'); home() };
}
let busy = false;
async function enter(path, n, drink) {
  if (busy) return; busy = true; wake(); awake();
  try {
    const r = await post(path, { code, name: n, drink, spiel: wahl, kennt: gekannt() }); if (!r.ok) { toast(r.error || 'Das hat nicht geklappt.'); return }
    store.set('wt-name', n); code = r.code; token = r.token; store.set('wt:' + code, token);
    url('/r/' + code); connect();
  } catch (e) { toast('Keine Verbindung. Der Server wacht vielleicht gerade auf, versuch es gleich nochmal.') } finally { busy = false }
}

/* ---------- Getränk auswählen wie eine Spielfigur ---------- */
function skins(box, done, label, back) {
  let cur = null; try { cur = JSON.parse(store.get('wt-drink')) } catch (e) { } if (!cur || !cur.id) cur = { id: 'pils', name: '' };
  const cats = [...new Set(DRINKS.map(d => d.cat))]; let own = cur.name || '';
  box.className = 'skins';
  box.innerHTML = `<h1>Was trinkst du?</h1><div class="hero"><button id="sl" aria-label="Voriges Getränk">‹</button><div id="sg"></div><button id="sr" aria-label="Nächstes Getränk">›</button></div><div class="big" id="sn" aria-live="polite"></div>
<div id="so" hidden><label for="si">Wie heißt dein Getränk?</label><input id="si" maxlength="14" autocomplete="off" placeholder="Zum Beispiel Eierlikör" value="${E(own)}"></div>
<div class="cats extras" id="se" role="group" aria-label="Extra am Glas">${EXTRAS.map(([k, n]) => `<button data-x="${k}">${n}</button>`).join('')}</div>
<div class="cats sorte">${cats.map(c => `<button data-c="${E(c)}">${E(c)}</button>`).join('')}</div><div class="grid" id="sd2"></div><div class="end"><button class="go" id="sk1">${label}</button>${back ? '<button id="sk0" style="border:0;background:none">Zurück</button>' : ''}</div>`;
  const q = s => box.querySelector(s);
  function show(id, jump) {
    cur = { id, name: id === 'anders' ? own : '', deko: cur.deko || '' }; box.querySelectorAll('#se button').forEach(b => { const an = b.dataset.x === cur.deko; b.classList.toggle('on', an); b.setAttribute('aria-pressed', an) }); const d = drinkOf(cur);
    q('#sg').innerHTML = glassSvg(cur, 0); q('#sn').textContent = drinkName(cur); q('#so').hidden = id !== 'anders';
    const g = q('#sg').firstChild; void g.getBoundingClientRect(); setLevel(g, .86, true);
    if (jump || !q('#sd2').children.length || q('.sorte .on').dataset.c !== d.cat) { q('#sd2').innerHTML = DRINKS.filter(x => x.cat === d.cat).map(x => `<button data-d="${x.id}">${glassSvg(x)}<span>${E(x.name)}</span></button>`).join('') }
    box.querySelectorAll('.sorte button').forEach(b => { b.classList.toggle('on', b.dataset.c === d.cat); if (b.dataset.c === d.cat) b.parentNode.scrollLeft = b.offsetLeft - b.parentNode.offsetLeft - 60 });
    box.querySelectorAll('.grid button').forEach(b => { b.classList.toggle('sel', b.dataset.d === id); b.setAttribute('aria-pressed', b.dataset.d === id) });
  }
  const step = n => { const i = DRINKS.findIndex(d => d.id === cur.id); show(DRINKS[(i + n + DRINKS.length) % DRINKS.length].id); tone(660, 0, .15, .15) };
  q('#sl').onclick = () => step(-1); q('#sr').onclick = () => step(1);
  q('.sorte').onclick = e => { const b = e.target.closest('button'); if (b) show(DRINKS.find(d => d.cat === b.dataset.c).id, true) };
  q('.grid').onclick = e => { const b = e.target.closest('button'); if (b) { show(b.dataset.d); tone(660, 0, .15, .15) } };
  q('#se').onclick = e => { const b = e.target.closest('button'); if (b) { cur.deko = b.dataset.x; show(cur.id); tone(880, 0, .15, .15) } };
  q('#si').oninput = e => { own = e.target.value; cur.name = own; q('#sn').textContent = drinkName(cur) };
  q('#sk1').onclick = () => { store.set('wt-drink', JSON.stringify(cur)); done(cur) }; if (back) q('#sk0').onclick = back;
  show(cur.id, true);
}
const mini = p => `<span class="mini">${glassSvg(p.drink)}</span>`;

/* ---------- Spielansichten ---------- */
const link = () => location.origin + '/r/' + code;
function qr() { try { const q = qrcode(0, 'M'); q.addData(link()); q.make(); return q.createSvgTag({ cellSize: 4, margin: 12, scalable: true }) } catch (e) { return '' } }
/* Alle Gläser auf einer Theke. id: vorne an die Elementnamen, level und text je Person */
function theke(leute, id, level, text) {
  const je = leute.length < 6 ? 5 : Math.ceil(leute.length / Math.ceil(leute.length / 5)), reihen = []; for (let i = 0; i < leute.length; i += je) reihen.push(leute.slice(i, i + je));
  return `<div class="theke" style="--je:${Math.min(je, Math.max(4, leute.length))}">${reihen.map(r => `<div class="brett">${r.map((p, k) => `<div class="platz ${k % 2 ? 'li' : 're'} ${p.away ? 'away' : ''}" id="${id}${p.id}" style="--c:${COL[p.color]}"><div class="glas">${glassSvg(p.drink, level(p))}</div><b class="${p.id !== S.me && p.name.length > 7 ? 'lang' : ''}">${p.id === S.me ? 'Du' : E(p.name)}</b>${text(p)}</div>`).join('')}</div>`).join('')}</div>`;
}
const STERN = '<svg class="stern" viewBox="0 0 32 32" aria-hidden="true">' + FUNKEL + '</svg>';
/* Lobby: Wer neu dazukommt, rutscht ins Bild, dann stoßen alle an */
let tisch = null;
function lobbyTheke() {
  const box = $('nms'), sig = S.players.map(p => [p.id, p.name, p.drink.id, p.drink.name, p.drink.deko, p.away, p.id === S.host].join()).join('|'); if (box.dataset.sig === sig) return; box.dataset.sig = sig;
  const neu = S.players.filter(p => tisch ? !tisch.includes(p.id) : p.id === S.me); tisch = S.players.map(p => p.id);
  box.innerHTML = theke(S.players, 'l-', () => .84, p => `<small>${E(drinkName(p.drink))}</small>${p.away ? '<small>gerade weg</small>' : p.id === S.host ? '<small class="host">Host</small>' : ''}`);
  if (!neu.length) return; neu.forEach(p => $('l-' + p.id).classList.add('neu'));
  if (S.players.length < 2) return; box.firstChild.classList.add('prost'); box.querySelectorAll('.platz.re:not(:last-child) .glas').forEach(g => g.insertAdjacentHTML('beforeend', STERN));
  [1568, 2093, 2637].forEach((f, i) => tone(f, .72 + i * .03, .5, .12));
}
/* Warten nach dem Abschicken: volle Gläser sind fertig, wackelnde überlegen noch */
function warteTheke() {
  const L = S.q.parts.map(by).filter(Boolean), box = $('w'), sig = L.map(p => p.id).join(), fertig = p => S.q.done.includes(p.id), da = box.dataset.sig === sig;
  if (!da) { box.dataset.sig = sig; box.innerHTML = '<p class="aufwen" id="wt"></p>' + theke(L, 'w-', () => 0, () => '<small></small>'); void box.offsetWidth }
  let neu = 0; for (const p of L) { const e = $('w-' + p.id), f = fertig(p); if (f && !e.classList.contains('fertig')) { setLevel(e.querySelector('.gl'), .86, true); neu++ } e.classList.toggle('fertig', f); e.classList.toggle('denkt', !f && !p.away); e.classList.toggle('away', !f && p.away); e.querySelector('small').textContent = f ? 'fertig' : p.away ? 'gerade weg' : 'überlegt' }
  if (neu && da) tone(784, 0, .25, .16);
  const o = L.filter(p => !fertig(p) && !p.away); $('wt').innerHTML = !o.length ? 'Gleich geht’s los.' : o.length === 1 ? `Alle warten auf <b>${E(o[0].name)}</b>!` : `Noch <b>${o.length}</b> überlegen`;
}
const opt = (k, v, l) => `<button data-a="set" data-v='${JSON.stringify({ [k]: v })}' class="${S.set[k] === v ? 'on' : ''}">${l}</button>`;
const ICON = {
  standard: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 64c0-14 9-20 22-20s22 6 22 20z" fill="#5f8fd6"/><path d="M26 40h12v8q-6 6-12 0z" fill="#e8b58f"/><ellipse cx="32" cy="27" rx="14" ry="17" fill="#f6cba6"/><path d="M17 26C15 8 28 5 35 8c10-1 14 8 12 18-2-7-6-10-12-10-7 2-14 1-18 10z" fill="#6b4226"/><circle cx="26.5" cy="28" r="2" fill="#3a2015"/><circle cx="37.5" cy="28" r="2" fill="#3a2015"/><path d="M27 36h10" stroke="#a0522d" stroke-width="2.2" stroke-linecap="round"/></svg>',
  spicy: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M4 31C10 19 20 10 27 12C29.500 12.800 31 15 32 15S34.500 12.800 37 12C44 10 54 19 60 31C50 28.500 41 30 32 32C23 30 14 28.500 4 31Z" fill="url(#lippen)" stroke="#fff" stroke-width="1.600"/><path d="M8 35C16 34.500 24 37 32 37S48 34.500 56 35C51 48 42 54 32 54S13 48 8 35Z" fill="url(#lippen)" stroke="#fff" stroke-width="1.600"/><path d="M17 20.500Q22 16 26 16.500M20 43Q25 47 31 47.500" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/><path d="M52 6C52.600 10 54 11.400 58 12 54 12.600 52.600 14 52 18 51.400 14 50 12.600 46 12 50 11.400 51.400 10 52 6z" fill="#fff"/></svg>'.replace(/(\.\d)00/g, '$1') };
const mood = () => `<div class="mood">${[['standard', 'Family', 'Lustig und harmlos'], ['spicy', '18+', '']].map(([v, l, t]) => `<button data-a="set" data-v='{"mood":"${v}"}' aria-pressed="${S.set.mood === v}" class="${v} ${S.set.mood === v ? 'on' : ''}">${ICON[v]}<b>${l}</b>${t ? `<small>${t}</small>` : ''}</button>`).join('')}</div>`;
const V = {
  lobby: () => uhr() + `<div class="lobby"><div class="card join">${DEMO ? '<p>Hier stehen online der Link und der QR-Code zum Beitreten.</p>' : qr() + '<p>Link schicken oder Code scannen lassen</p>'}<div class="big code">${S.code}</div>${DEMO ? '' : `<p class="soft url">${E(link())}</p><button data-a="share" class="on">Link teilen</button>`}</div>
<div><h2 id="ct"></h2><div class="names" id="nms"></div><button data-a="skin" style="margin-top:12px;width:100%">Mein Getränk wechseln</button><div id="opts"></div></div></div><div class="end" id="end"></div>`,
  ask: () => {
    const q = S.q, top = `<div class="time"><i id="tm"></i>${WINTER ? '<b id="fk"><svg viewBox="-20 -20 40 40">' + Array.from({ length: 12 }, (_, i) => `<path d="M0-4V${i % 2 ? -18 : -12}" transform="rotate(${i * 30})"/>`).join('') + '<circle r="5"/></svg></b>' : ''}</div><p class="soft">${q.kind === 'vote' ? 'Frage ' : 'Schätzfrage '}${S.round}</p><h1 class="${q.pic ? 'kurz' : ''}">${E(q.text)}</h1>`, bild = q.pic || q.hint ? `<div class="bild"><div class="leiste" aria-hidden="true"><i></i><i></i><i></i></div>${BILD(q.pic)}<p>${E(q.hint || '')}</p></div>` : '';
    if (!q.parts.includes(S.me)) return top + '<div class="wait"><p>Du bist ab der nächsten Runde dabei.</p></div>';
    if (q.mine !== null) return top + `<div class="wait"><h2>Abgeschickt!</h2><div id="w" aria-live="polite"></div></div>`;
    return top + (q.kind === 'vote' ? `<div class="pick ${(n => n > 12 ? 'viele' : n > 6 ? 'mehr' : '')(q.parts.filter(id => id !== S.me && by(id)).length)}" id="pk">${q.parts.filter(id => id !== S.me && by(id)).map(id => `<button data-a="pick" data-v="${id}" style="--c:${col(id)}"><span class="krug">${glassSvg(by(id).drink, .84)}${STERN}</span><span>${E(name(id))}</span></button>`).join('')}</div>`
      : `<div class="num"><input id="gv" inputmode="decimal" autocomplete="off" placeholder="?" aria-label="Deine Schätzung">${q.unit !== 'Jahr' ? `<span>${E(q.unit)}</span>` : ''}</div>${bild}`)
      + `<div class="end"><button class="go off" id="sd" data-a="send">Abschicken</button></div>`;
  },
  count: () => `<div class="wait"><p class="soft">${E(S.q.text)}</p><div class="cd" id="cd3" aria-live="assertive"></div></div>`,
  reveal: () => `<h1 class="soft" style="font-size:20px">${E(S.q.text)}</h1><div id="show"></div><div id="res" style="display:grid;gap:18px"></div><div class="end" id="end"></div>`,
  win: () => `<div class="lichter" aria-hidden="true"><i></i><i></i></div><div class="wait sieg"><div class="buehne"><div class="kugel" aria-hidden="true"></div>${by(S.winner) ? '<div class="wing">' + mitHut(by(S.winner).drink, .04) + '</div>' : ''}<div class="podest" aria-hidden="true"><b>1</b></div></div><h1>${E(name(S.winner))} hat ausgetrunken!</h1>${bilanz(true)}<p class="big" style="font-size:26px">${S.me === S.winner ? 'Du hast gewonnen!' : 'Du musst jetzt exen!'}</p><p class="exen">${(o => S.me === S.winner ? `<b>${E(und(o))}</b> ${o.length === 1 ? 'muss' : 'müssen'} jetzt den Rest exen!` : o.length ? `<b>${E(und(o))}</b> ${o.length === 1 ? 'ext' : 'exen'} mit.` : '')(S.players.filter(p => p.id !== S.winner && p.id !== S.me).map(p => p.name))}</p>${bilanz()}<p class="soft">Zu viel drin oder genug gehabt? Dann mit Wasser anstoßen.</p></div><div class="end frei" id="end"></div>`,
};
/* Endstand: wie viele Schlücke der Gewinner gebraucht hat und wie viele die anderen hatten */
const plusExtra = p => p.got ? ` + ${p.got} Extra-Drink${p.got > 1 ? 's' : ''}` : '';
function bilanz(erster) {
  const w = by(S.winner); if (!w) return '';
  if (erster) return `<div class="geschafft"><small>Glas leer nach</small><b>${w.sips} ${w.sips === 1 ? 'Schluck' : 'Schlücken'}</b>${w.got ? `<small>${plusExtra(w).slice(1)}</small>` : ''}</div>`;
  const o = S.players.filter(p => p.id !== w.id).sort((a, b) => b.sips - a.sips); if (!o.length) return '';
  return `<div class="bilanz"><h2>Und die anderen</h2>${o.map(p => `<div class="${p.id === S.me ? 'me' : ''}">${mini(p)}<span>${E(p.name)}${p.id === S.me ? ' (du)' : ''}${p.sips > w.sips ? `<small>Mehr als ${E(w.name)}, aber nicht leer geworden!</small>` : ''}</span><b>${sips(p.sips)}${plusExtra(p) ? `<small>${plusExtra(p)}</small>` : ''}</b></div>`).join('')}</div>`;
}
const hostWait = t => `<p class="soft">${E(name(S.host))} ${t}</p>`;
const U = {
  lobby() {
    $('ct').textContent = S.players.length + (S.players.length === 1 ? ' Person ist da' : ' Leute sind da'); lobbyTheke();
    if (isHost()) $('opts').innerHTML = `<div class="opt"><h2>Spielmodus</h2><button data-a="modi" class="jetzt"><b>${SPIELE[S.set.spiel][0]}</b><span>Ändern</span></button><h2>Fragen</h2>${mood()}<h2>Was wird gespielt?</h2><div class="row">${opt('mix', 'mix', 'Gemischt')}${opt('mix', 'vote', 'Nur abstimmen')}${opt('mix', 'guess', 'Nur schätzen')}</div><h2>Zeit pro Frage</h2><div class="row">${opt('time', 15, '15 s')}${opt('time', 30, '30 s')}${opt('time', 60, '60 s')}</div></div>`; else $('opts').innerHTML = `<p class="soft" style="margin-top:14px">Spielmodus: <b>${SPIELE[S.set.spiel][0]}</b><br>Fragen: <b>${S.set.mood === 'spicy' ? '18+' : 'Family'}</b></p>`;
    const n = S.players.filter(p => !p.away).length;
    $('end').innerHTML = isHost() ? (n === 2 ? '<p class="soft">Zu zweit gibt es nur Schätzfragen. Abstimmen geht ab 3.</p>' : '') + `<button class="go ${n < 2 ? 'off' : ''}" data-a="start">${n < 2 ? 'Warten auf Mitspieler' : 'Spiel starten'}</button>` : hostWait('startet gleich das Spiel.');
  },
  ask() { if ($('w')) warteTheke() },
  count() { },
  reveal() { if (shown === 'r' + S.round) result() },
  win() { $('end').innerHTML = isHost() ? '<button class="go" data-a="lobby">Neues Spiel</button><button data-a="oops">War ein Versehen, weiterspielen</button>' : hostWait('entscheidet, wie es weitergeht.') },
};
function draw() {
  if (S.phase !== 'reveal' && S.phase !== 'win') shown = '';
  const k = [S.phase, S.round, S.q && S.q.text, S.phase === 'ask' && S.q.mine !== null, S.phase === 'ask' && S.q.parts.includes(S.me), S.phase === 'win' && S.winner].join('|');
  if (k !== key) {
    document.querySelectorAll('.conf').forEach(c => c.remove()); const old = key; key = k; run++; sel = null; lastBeep = -1; sure = false; zeig = false;
    $('app').innerHTML = V[S.phase](); scrollTo(0, 0); if (WINTER) tick();
    if (S.phase === 'ask') merken(S.q.text);
    if (S.phase === 'ask' && !old.startsWith('ask|' + S.round)) { tone(660, 0, .3); tone(880, .12, .4) }
    if (S.phase === 'reveal') S.q.kind === 'vote' ? glasses() : line();
    if (S.phase === 'win') { fan(); party(14) }
  }
  document.body.classList.toggle('heiss', S.set.mood === 'spicy');
  $('head').innerHTML = `<span class="row kopf">${tonKnopf()}${modiKnopf}<button data-a="rules">Regeln</button>${isHost() && ['ask', 'count', 'reveal'].includes(S.phase) ? '<button data-a="pause" class="ton" aria-label="Pause"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke-width="4"/></svg></button>' : ''}<button data-a="menu">Menü</button></span>`;
  U[S.phase](); over();
  if (wasHost !== null && wasHost !== S.host && S.me && S.players.length > 1) toast(isHost() ? 'Du bist jetzt der Host!' : name(S.host) + ' ist jetzt der Host.');
  wasHost = S.host;
}
const RULES = () => spielart() === 'klassisch' ? `<div class="veil"><div class="sheet"><h1>So geht’s: Klassisch</h1><ol class="rules">
<li><b>Hol dir ein Getränk.</b> Ist es leer, füllst du einfach nach.</li>
<li><b>Was du dir verdienst, verteilst du.</b> Tippe an, wer deine Schlücke trinken muss. Du kannst alle einer Person geben oder sie aufteilen.</li>
<li><b>Abstimmen:</b> Tippe an, auf wen die Frage passt. Du verteilst so viele Schlücke, wie du Stimmen bekommst, höchstens 5. Hast du die Person mit den meisten Stimmen gewählt, verteilst du 1 Schluck mehr.</li>
<li><b>Schätzen:</b> Wer am nächsten dran ist, verteilt am meisten.</li>
<li><b>Extra-Drink:</b> Haben dich bei einer Abstimmung alle anderen gewählt (mindestens 3)? Dann verschenkst du zusätzlich einen Extra-Drink.</li>
<li><b>Schluss</b> ist, wenn der Host das Spiel im Menü beendet. Dort siehst du auch, wer wie viel getrunken hat.</li></ol>
<p class="soft">Wasser zählt immer, und Aussteigen geht jederzeit.</p>
<button class="go" data-a="rules">Alles klar</button></div></div>` : `<div class="veil"><div class="sheet"><h1>So geht’s: Auf Ex</h1><ol class="rules">
<li><b>Hol dir ein Getränk.</b> Ziel: Dein Glas ist als Erstes leer.</li>
<li><b>Trinken darfst du nur, was du dir verdienst.</b> Nach jeder Frage steht auf deinem Handy, wie viele Schlücke du bekommst.</li>
<li><b>Abstimmen:</b> Tippe an, auf wen die Frage passt. Du trinkst so viele Schlücke, wie du Stimmen bekommst, höchstens 5. Hast du die Person mit den meisten Stimmen gewählt, trinkst du 1 Schluck extra.</li>
<li><b>Schätzen:</b> Wer am nächsten dran ist, trinkt am meisten.</li>
<li><b>Extra-Drink:</b> Haben dich bei einer Abstimmung alle anderen gewählt (mindestens 3)? Dann schenkst du jemandem einen Extra-Drink. Der muss leer sein, bevor die Person gewinnen kann. Wasser zählt auch.</li>
<li><b>Glas leer?</b> Drück nach einer Auflösung auf „Mein Glas ist leer“. Du gewinnst, alle anderen exen ihren Rest.</li></ol>
<p class="soft">Zwei Runden nichts bekommen? Gehst du auch in der dritten leer aus, gibt es 2 Schlücke. Nehmt nichts Starkes, weil am Ende geext wird. Wasser und Aussteigen gehen immer.</p>
<button class="go" data-a="rules">Alles klar</button></div></div>`;
/* Klassisch: verdiente Schlücke an andere verteilen. Jeder Tipp auf einen Namen gibt einen Schluck. */
const meinRest = () => { const t = S.res && S.res.teilen && S.res.teilen[S.me]; return !t || t.an ? 0 : t.n - Object.entries(vt.m).reduce((s, [id, n]) => s + (by(id) ? n : 0), 0) };
function verteilen(m) {
  const t = S.res.teilen && S.res.teilen[m.id], k = 'r' + S.round, L = S.players.filter(p => p.id !== m.id); if (!t || t.an || vtSpaeter === k || !L.length) return false;
  if (vt.k !== k) vt = { k, m: {} }; const rest = meinRest();
  $('over').innerHTML = `<div class="veil"><h1>Verteil ${sips(t.n)}!</h1><p class="big" style="font-size:21px">${rest ? `Noch ${rest} übrig. Wer soll trinken?` : 'Alles verteilt. Passt das so?'}</p><div class="gab">${L.map(p => `<button data-a="vt" data-v="${p.id}" style="--c:${COL[p.color]}">${mini(p)}<span>${E(p.name)}</span>${vt.m[p.id] ? `<em>${vt.m[p.id]}</em>` : ''}</button>`).join('')}</div><button class="go ${rest ? 'off' : ''}" data-a="vtok">Verteilen</button>${rest < t.n ? '<button data-a="vtneu">Nochmal von vorn</button>' : '<button data-a="vtspaeter">Erst das Ergebnis ansehen</button>'}</div>`; return true;
}
const kriegt = id => Object.entries(S.res.teilen).filter(([v, t]) => by(v) && t.an && t.an[id]).map(([v, t]) => [v, t.an[id]]), summe = l => l.reduce((s, x) => s + x[1], 0);
/* Wer trinkt wie viel und von wem */
function trinkliste() {
  const L = S.players.map(p => [p, kriegt(p.id)]).filter(x => x[1].length).sort((a, b) => summe(b[1]) - summe(a[1]));
  return L.length ? `<div class="bilanz"><h2>Wer trinkt?</h2>${L.map(([p, l]) => `<div class="${p.id === S.me ? 'me' : ''}">${mini(p)}<span>${p.id === S.me ? 'Du' : E(p.name)}<small>von ${E(und(l.map(([v, n]) => (v === S.me ? 'dir' : name(v)) + ' ' + n)))}</small></span><b>${sips(summe(l))}</b></div>`).join('')}</div>` : '';
}
function klassischUnten(m, anim) {
  const T = S.res.teilen, t = T[S.me], l = kriegt(S.me), n = summe(l), wer = Object.keys(T).filter(id => id !== S.me && by(id) && !T[id].an), k = 'r' + S.round + ':' + n;
  if (n && bekam !== k) { bekam = k; [523, 784].forEach((f, i) => tone(f, i * .12, .4)); try { navigator.vibrate && navigator.vibrate(90) } catch (e) { } }
  return (t && !t.an ? `<button class="go gold" data-a="vtauf">${sips(t.n)} verteilen</button>` : '') + `<div class="ichtrink ${anim ? 'spaet' : ''}">${n ? `Du trinkst <b>${sips(n)}</b>` : wer.length ? 'Noch trinkst du nichts' : 'Du bleibst trocken'}${wer.length ? `<small>${E(und(wer.map(name)))} ${wer.length > 1 ? 'verteilen' : 'verteilt'} noch</small>` : ''}${offen(m)}</div>`;
}
const offen = m => m && m.extra ? `<div class="offen"><span>+ ${m.extra === 1 ? '1 Extra-Drink' : m.extra + ' Extra-Drinks'} offen</span><button data-a="sure">Leer? Abhaken</button></div>` : '';
/* Extra-Drink: großes Fenster für die Person, die verschenkt, und für die, die ihn bekommt */
function geschenk(m) {
  const R = S.res, von = R.giftBy.filter(id => by(id) && R.gifts[id] === m.id), k = 'r' + S.round;
  if (R.giftBy.includes(m.id) && !R.gifts[m.id] && spaeter !== k) {
    $('over').innerHTML = `<div class="veil"><h1>${R.giftWhy}!</h1><p class="big" style="font-size:21px">Wer bekommt deinen Extra-Drink?</p><div class="gab">${S.players.filter(p => p.id !== m.id).map(p => `<button data-a="gift" data-v="${p.id}" style="--c:${COL[p.color]}">${mini(p)}<span>${E(p.name)}</span></button>`).join('')}</div><button data-a="spaeter">Erst das Ergebnis ansehen</button></div>`; return true;
  }
  const pk = k + von.join();
  if (von.length && prost !== pk) {
    const neu = $('over').dataset.k !== pk; $('over').dataset.k = pk;
    $('over').innerHTML = `<div class="veil"><div class="wing">${glassSvg(m.drink, .9)}</div><h1>Extra-Drink für dich!</h1><p class="big" style="font-size:21px">${E(und(von.map(name)))} ${von.length > 1 ? 'schenken' : 'schenkt'} dir ${von.length > 1 ? von.length + ' Extra-Drinks' : 'einen Extra-Drink'}.</p><p>Trink ihn, wann du willst. ${R.teilen ? '' : 'Aber erst wenn er leer ist, kannst du gewinnen. '}Wasser zählt auch.</p><button class="go" data-a="prost" data-v="${pk}">Prost!</button></div>`;
    if (neu) { [523, 659, 880].forEach((f, i) => tone(f, i * .12, .5)); try { navigator.vibrate && navigator.vibrate([90, 60, 90]) } catch (e) { } } return true;
  }
  return false;
}
function over() {
  if (skin) return;
  const m = me();
  if (rules) $('over').innerHTML = RULES();
  else if (modi) $('over').innerHTML = MODI();
  else if (menu && m) $('over').innerHTML = `<div class="veil"><div class="sheet"><h2>Menü</h2><p class="soft">Code der Runde: <b>${S.code}</b></p>${m && S.players.map(p => `<div class="li"><b>${E(p.name)}${p.id === S.host ? ' (Host)' : ''}</b><span class="soft">${sips(shown || S.phase !== 'reveal' ? p.sips : 0).replace(/^0 Schlücke$/, '')}${p.away ? ' weg' : ''}</span>${isHost() && p.id !== S.me ? `<button data-a="host" data-v="${p.id}">Zum Host</button><button data-a="kick" data-v="${p.id}">Raus</button>` : ''}</div>`).join('')}
<button data-a="skin">Mein Getränk wechseln</button>${S.phase === 'lobby' || DEMO ? '' : '<button data-a="share">Link teilen</button>'}${isHost() && S.phase !== 'lobby' ? '<b>Welche Fragen ab jetzt?</b>' + mood() : ''}${isHost() && S.phase === 'ask' ? '<button data-a="skip">Frage überspringen</button>' : ''}${isHost() && S.phase !== 'lobby' ? '<button data-a="lobby">Spiel beenden, zurück zur Lobby</button>' : ''}<button data-a="leave">Runde verlassen</button><button class="go" data-a="menu">Schließen</button></div></div>`;
  else if (sure && m && !S.paused && S.phase === 'reveal') $('over').innerHTML = `<div class="veil"><h1>${m.extra ? 'Was ist leer?' : 'Ist dein Glas wirklich leer?'}</h1><div class="beides"><div>${glassSvg(m.drink, .04)}<b>Dein Glas</b></div>${m.extra ? `<span class="big">+</span><div>${glassSvg(m.drink, .04)}<b>${m.extra === 1 ? 'Dein Extra-Drink' : 'Deine ' + m.extra + ' Extra-Drinks'}</b></div>` : ''}</div>${m.extra ? `<button class="go gold" data-a="extra">${m.extra > 1 ? 'Nur ein Extra-Drink' : 'Nur der Extra-Drink'}<small>Du spielst normal weiter</small></button>${m.sips && !S.res.teilen ? `<button class="go" data-a="empty">Alles leer!<small>Du gewinnst, alle anderen exen</small></button>` : ''}<button data-a="unsure">Noch nichts</button>` : '<p>Dann gewinnst du, und alle anderen exen ihren Rest.</p><button class="go" data-a="empty">Ja, ich hab ausgetrunken!</button><button data-a="unsure">Nein, noch nicht</button>'}</div>`;
  else if (S.paused) $('over').innerHTML = `<div class="veil"><div class="big" style="font-size:clamp(48px,14vw,120px)">Pause</div>${isHost() ? '<button class="go" data-a="pause">Weiterspielen</button><button data-a="menu">Menü</button>' : hostWait('macht gleich weiter.')}</div>`;
  else if (zeig && m && S.phase === 'reveal' && (verteilen(m) || geschenk(m))) return;
  else $('over').innerHTML = '';
}
/* Zeitbalken und Countdown */
setInterval(() => {
  if (!S || S.paused) return; const left = Math.max(0, ends - Date.now());
  if (S.phase === 'ask' && $('tm')) { const an = Math.min(1, left / (S.set.time * 1000)); $('tm').style.transform = `scaleX(${an})`; if ($('fk')) $('fk').style.left = an * 100 + '%'; const s = Math.ceil(left / 1000); if (s <= 5 && s > 0 && s !== lastBeep) { lastBeep = s; tone(440, 0, .12, .15) } }
  if (S.phase === 'count' && $('cd3')) { const s = Math.min(3, Math.max(1, Math.ceil((left - 300) / 1000))); if (s !== lastBeep) { lastBeep = s; const e = $('cd3'); e.innerHTML = ZAHL(s); e.setAttribute('aria-label', s); tone([0, 880, 700, 560][s], 0, .35, .3); if (WINTER) for (const q of [.16, .84]) VORNE.rakete({ x: q, y: .16 + Math.random() * .2 }) } }
}, 100);

/* Auflösung: Abstimmung */
async function glasses() {
  const my = run, R = S.res, rows = R.rows.filter(x => by(x.id)), el = x => $('c-' + x.id);
  $('show').innerHTML = `<div class="stage" style="--k:${rows.length > 5 ? Math.ceil(rows.length / Math.ceil(rows.length / 5)) : rows.length}">${rows.map(x => `<div class="col" id="c-${x.id}"><div class="n">0</div>${glassSvg(by(x.id).drink, 0)}<div class="nm">${E(name(x.id))}</div></div>`).join('')}</div>`;
  roll(.8); await W(900); let before = rows.length;
  for (let k = 1; k <= R.max; k++) {
    if (my !== run) return; const up = rows.filter(x => x.n >= k);
    if (k > 1 && up.length < before && before <= 3) { roll(1.2); await W(1300); if (my !== run) return }
    rows.forEach(x => el(x).classList.toggle('out', !up.includes(x)));
    up.forEach(x => { setLevel(el(x).querySelector('.gl'), k / R.max * .94, true); el(x).querySelector('.n').textContent = k });
    ding(k - 1); await W(up.length <= 2 ? 750 : 520); before = up.length;
  }
  if (my !== run) return; rows.filter(x => R.top.includes(x.id)).forEach(x => { el(x).classList.remove('out'); el(x).classList.add('win') });
  if (R.max) { fan(); party() } await W(1100); if (my === run) finish();
}
/* Auflösung: Schätzfrage. Erst alle Tipps, dann die Antwort, dann Zoom auf die Antwort. */
/* Tempo der Schätz-Auflösung: Sekunden zwischen zwei Tipps. Bei vielen Mitspielern etwas schneller, damit alle Tipps zusammen höchstens knapp 10 Sekunden brauchen. */
const TAKT = n => Math.min(1.4, 9.8 / Math.max(1, n));
/* Trommelschlag zu jedem Tipp, jedes Mal etwas höher */
function dum(i) { if (!sound || !ac || ac.state !== 'running') return; const t = ac.currentTime, f = 120 + Math.min(i, 9) * 9; for (const [art, m, v, l] of [['sine', 1, .75, .34], ['triangle', 2, .28, .16]]) { const o = ac.createOscillator(), g = ac.createGain(); o.type = art; o.frequency.setValueAtTime(f * m * 2.2, t); o.frequency.exponentialRampToValueAtTime(f * m, t + .07); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + l); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + l) } }
async function line() {
  const weitweg = ausreisser(); if (weitweg) { const my = run; await fahrt(my, weitweg); if (my === run) { fan(); party(); finish() } return }
  const my = run, R = S.res, u = R.unit, A = R.answer, rows = R.rows.filter(x => by(x.id)).sort((a, b) => a.v - b.v);
  $('show').innerHTML = `<div class="line"><div class="trk"><div class="ans hid" id="an"><span>${E(withUnit(A, u))}</span></div>${rows.map((x, i) => `<div class="g" style="--c:${col(x.id)}"><b class="hid" id="b${i}"></b><u id="u${i}"></u><i class="hid" id="d${i}"></i></div>`).join('') || '<p>Niemand hat rechtzeitig geantwortet.</p>'}</div></div>`;
  const all = [A, ...rows.map(x => x.v)], lo = Math.min(...all), hi = Math.max(...all), pad = (hi - lo) * .08 || Math.max(1, Math.abs(A) * .05);
  function put(a, b, ans) {
    const pos = v => (v - a) / (b - a) * 100, z = pos(A); $('an').style.left = z + '%'; $('an').firstChild.style.setProperty('--p', z);
    rows.forEach((x, i) => { const r = pos(x.v), p = Math.max(0, Math.min(100, r)); $('d' + i).style.left = p + '%'; const t = $('b' + i); t.style.left = p + '%'; t.style.transform = `translateX(${-p}%)`; t.textContent = (r < 0 ? '← ' : '') + name(x.id) + ': ' + fmt(x.v, u) + (r > 100 ? ' →' : ''); if (ans) { $('u' + i).style.left = Math.min(p, z) + '%'; $('u' + i).style.width = Math.abs(p - z) + '%' } else { $('u' + i).style.left = p + '%'; $('u' + i).style.width = 0 } });
  }
  put(lo - pad, hi + pad); await W(800);
  for (let i = 0; i < rows.length; i++) { if (my !== run) return; for (const k of ['b', 'd']) { $(k + i).classList.remove('hid'); $(k + i).classList.add('zack') } dum(i); await W(TAKT(rows.length) * 1000) }
  await W(300); roll(1.5); await W(1700); if (my !== run) return;
  $('an').classList.remove('hid'); tone(1047, 0, .9, .35); put(lo - pad, hi + pad, true); await W(2700); if (my !== run) return;
  const near = R.rows[Math.min(2, R.rows.length - 1)], rad = near ? Math.max(near.d * 1.35, (R.rows[0].d || 0) * 2, Math.abs(A) * .002, .5) : 0;
  if (rad && rad * 2.4 < hi - lo) { put(A - rad, A + rad, true); await W(2300); if (my !== run) return }
  if (rows.length) { fan(); party() } await W(700); if (my !== run) return;
  finish();
}
/* Liegt genau eine Person komplett daneben: erst die Tipps, die nah beieinander sind, dann die Lösung, dann rast der Zahlenstrahl zu der Person und zoomt raus.
   mal: ab dem Wievielfachen (65 statt 13 ist 5-mal), jahre: Grenze bei Jahreszahlen, abstand: so viel weiter weg als die zweitweiteste Person */
const DANEBEN = { mal: 5, jahre: 60, abstand: 2 };
function ausreisser() {
  const R = S.res, A = R.answer, L = R.rows.filter(y => by(y.id)).sort((a, b) => b.d - a.d), x = L[0]; if (L.length < 2 || A <= 0) return null;
  const weit = R.unit === 'Jahr' ? x.d >= DANEBEN.jahre : x.v >= A * DANEBEN.mal || x.v <= A / DANEBEN.mal;
  return weit && x.d >= L[1].d * DANEBEN.abstand ? { x, d2: L[1].d } : null;
}
async function fahrt(my, { x }) {
  const R = S.res, A = R.answer, u = R.unit, jahr = u === 'Jahr', L = R.rows.filter(y => by(y.id)).sort((a, b) => a.v - b.v), hoch = x.v > A, ich = x.id === S.me, B = 360, sp = Math.min(36, 230 / L.length), fs = Math.max(11, Math.min(16, sp * .5)), oben = 58, unten = oben + sp * L.length + 8, H = unten + 34;
  const nah = L.filter(y => y !== x), nl = Math.min(A, ...nah.map(y => y.v)), nh = Math.max(A, ...nah.map(y => y.v)), W = Math.max(x.d / 12, (nh - nl) * 1.4), Wr = Math.min(W, x.d / 5), cn = (nl + nh) / 2, folge = hoch ? nah : [...nah].reverse(), lo = Math.min(A, L[0].v), hi = Math.max(A, L[L.length - 1].v), voll = (hi - lo) * 1.16, mitte = (lo + hi) / 2;
  const faktor = x.v > A ? x.v / A : x.v > 0 ? A / x.v : 0, rund = z => fmt(z < 10 ? Math.round(z * 10) / 10 : Math.round(z), '');
  const wieweit = jahr ? [fmt(x.d, '') + ' Jahre', hoch ? 'zu spät' : 'zu früh'] : !faktor ? ['0', 'Das war mal gar nichts.'] : [rund(faktor) + '-mal', hoch ? 'so viel wie die richtige Antwort' : 'so viel wäre richtig gewesen'];
  $('show').innerHTML = `<div class="fahrt"><h2 id="fh">Das habt ihr getippt</h2><div id="fz">?</div><svg viewBox="0 0 ${B} ${H}" aria-hidden="true"><g id="ft"></g><path d="M0 ${unten}H${B}" stroke="#dce9ff" stroke-width="3"/><path id="fw" stroke="${col(x.id)}" stroke-width="5" stroke-linecap="round" opacity="0"/><g id="fa" opacity="0"><path d="M0 30V${unten + 6}" stroke="#fff" stroke-width="4"/><g id="fr"><rect id="frr" y="2" height="30" rx="9" fill="#fff"/><text y="23" font-size="16" font-weight="700" fill="#10201b" text-anchor="middle">Richtig: ${E(withUnit(A, u))}</text></g></g>${L.map((y, k) => `<g id="fp${k}" style="opacity:0"><path d="M0 0V${unten - oben - k * sp - sp * .55}" stroke="${col(y.id)}" stroke-width="2" opacity=".5"/><circle r="${fs * .5}" fill="${col(y.id)}"/><text y="${-fs * .72}" font-size="${fs}" font-weight="700" fill="${col(y.id)}" stroke="#07104f" stroke-width="5" stroke-linejoin="round" paint-order="stroke" text-anchor="middle">${y.id === S.me ? 'Du' : E(name(y.id))}: ${E(fmt(y.v, u))}</text></g>`).join('')}</svg><div class="wieweit" id="fe"><b>${wieweit[0]}</b><span>${wieweit[1]}</span></div></div>`;
  const el = $('show').firstChild, rb = ('Richtig: ' + withUnit(A, u)).length * 8.6 + 22, rr = $('frr'); rr.setAttribute('width', rb); rr.setAttribute('x', -rb / 2);
  const klemm = (p, w) => Math.max(w / 2 + 3, Math.min(B - w / 2 - 3, p)) - p, weich = q => q <= 0 ? 0 : q >= 1 ? 1 : q * q * (3 - 2 * q);
  function zeig(m, span) {
    const pos = v => (v - m) / span * B + B / 2, roh = span / 4, e = 10 ** Math.floor(Math.log10(roh)), st = Math.max(jahr ? 1 : 0, [1, 2, 5, 10].map(k => k * e).find(k => k >= roh)); let g = '';
    for (let n = Math.ceil((m - span * .6) / st), z = 0; n * st <= m + span * .6 && z < 12; n++, z++) { const v = +(n * st).toPrecision(12), p = pos(v); if (v < 0 && lo >= 0) continue; g += `<path d="M${p} ${oben - 6}V${unten + 7}" stroke="#5f8dff" stroke-width="2"/><text x="${p}" y="${unten + 24}" font-size="13" fill="#dce9ff" text-anchor="middle">${fmt(v, u)}</text>` }
    $('ft').innerHTML = g;
    L.forEach((y, k) => { const p = pos(y.v), G = $('fp' + k), da = p > -20 && p < B + 20; G.style.display = da ? '' : 'none'; if (da) { G.setAttribute('transform', `translate(${p} ${oben + k * sp + sp * .55})`); G.lastChild.setAttribute('x', klemm(p, G.lastChild.textContent.length * fs * .58)) } });
    const p = pos(A), da = p > -20 && p < B + 20; $('fa').style.display = da ? '' : 'none'; $('fa').setAttribute('transform', `translate(${p} 0)`); $('fr').setAttribute('transform', `translate(${klemm(p, rb)} 0)`);
    $('fw').setAttribute('d', `M${pos(x.v)} ${unten}H${p}`);
  }
  /* Ablauf in Sekunden: nahe Tipps einzeln, Lösung, langsam los und immer schneller zur Person, stehen, rauszoomen, stehen */
  const takt = TAKT(nah.length), vor = .8, fast = vor + takt * nah.length, los = fast + 1.6, ab = los + 2.3, an = ab + 2, raus = an + 1.2, zoom = 1.2, ganz = raus + zoom + 1.6; let trommel = false;
  const tb = .8, a = 1 / (tb ** 3 + tb * tb * (1 - tb)), weg = q => q <= tb ? a * q ** 3 : 1 - a * tb * tb * (1 - q) ** 3 / (1 - tb) ** 2, sag = (h, z, k = '') => { $('fh').textContent = h; $('fz').textContent = z; $('fz').className = k; $('fz').style.fontSize = Math.min(46, 290 / (.72 * Math.max(z.length, stufe === 2 ? fmt(x.v, u).length : 0))) + 'px' };
  let start = performance.now(), klick = 0, stufe = 0, da = 0, flink = false; if (RUHE) start -= (raus + zoom) * 1000; el.onclick = () => { flink = true };
  await new Promise(fertig => (function bild(jetzt) {
    if (my !== run) return fertig(); const s = flink ? ganz + 1 : Math.max(0, jetzt - start) / 1000, q = Math.min(1, Math.max(0, (s - ab) / (an - ab))), p = weg(q), z = weich((s - raus) / zoom);
    const span = z ? Wr * (voll / Wr) ** z : W * (Wr / W) ** weich(q * 1.6), m = z ? x.v + (mitte - x.v) * (voll > Wr ? (span - Wr) / (voll - Wr) : z) : cn + (x.v - cn) * p; zeig(m, span);
    while (da < folge.length && s >= vor + da * takt) { const y = folge[da], G = $('fp' + L.indexOf(y)); G.style.opacity = 1; G.querySelector('circle').setAttribute('class', 'zack'); if (!flink) { sag(y.id === S.me ? 'Du sagst' : name(y.id) + ' sagt', fmt(y.v, u)); $('fz').className = ''; void $('fz').offsetWidth; $('fz').className = 'zack'; dum(da) } da++ }
    if (s >= fast && !trommel && stufe < 1) { trommel = true; sag('Und richtig ist', '…'); if (!flink) roll(1.5) }
    if (s >= los && stufe < 1) { stufe = 1; $('fa').setAttribute('opacity', 1); sag('Richtig ist', fmt(A, u), 'plopp da'); [784, 1047].forEach((f, i) => tone(f, i * .1, .6, .3)) }
    if (s >= ab && stufe < 2) { stufe = 2; $('fp' + L.indexOf(x)).style.opacity = 1; sag(ich ? 'Und wo bist du?' : `Und wo ist ${name(x.id)}?`, fmt(A, u)) }
    if (s >= ab && s < an) { const v = A + (x.v - A) * p; $('fz').textContent = fmt(jahr || x.d >= 20 ? Math.round(v) : +v.toFixed(1), u); const n = Math.floor(p * x.d / Wr * 2); if (n !== klick) { klick = n; tone(300 + 600 * p, 0, .06, .1) } }
    if (s >= an && stufe < 3) { stufe = 3; sag(ich ? 'Da bist du ja!' : `Da ist ${name(x.id)}!`, fmt(x.v, u), 'plopp'); tone(196, 0, .5, .3) }
    if (s >= raus && stufe < 4) { stufe = 4; $('fw').setAttribute('opacity', 1); sag((ich ? 'Du liegst' : name(x.id) + ' liegt') + ' komplett daneben!', `${fmt(x.v, u)} statt ${fmt(A, u)}`, 'lang'); if (ich) try { navigator.vibrate && navigator.vibrate([60, 60, 60, 60, 200]) } catch (e) { } }
    if (s >= raus + zoom * .7) $('fe').classList.add('da');
    s >= ganz ? fertig() : requestAnimationFrame(bild);
  })(start));
}
/* Große Ansage: wer gewonnen hat und wer wie viel trinkt */
const und = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' und ' + a[a.length - 1];
function finish() {
  shown = 'r' + S.round; $('show').hidden = true; result(true); over(); scrollTo(0, 0); setTimeout(() => { if (shown === 'r' + S?.round) { zeig = true; over() } }, 4200);
  const my = run, R = S.res, max = Math.max(1, ...R.give.map(x => x.n)); tone(784, 0, .5); tone(1047, .12, .7);
  /* Erst die Stimmen im Glas, dann wird der Bonus dazugegossen */
  let k = 0, k2 = 0; cols().forEach(x => {
    const a = basis(x); if (a === x.n) return;
    setTimeout(() => {
      const c = $('s-' + x.id); if (my !== run || !c) return;
      setLevel(c.querySelector('.gl'), x.n / max * .92, true); const n = c.querySelector('.sz b'); n.textContent = x.n; n.className = 'plopp'; c.querySelector('.sz i').textContent = R.teilen ? 'verteilen' : x.n === 1 ? 'Schluck' : 'Schlücke'; c.classList.remove('leer', 'vor'); ding(k2++);
    }, 1500 + k++ * 550);
  });
}
/* Gläser als Balkendiagramm: Füllhöhe = Schlücke */
const stimmen = id => { const r = S.res.kind === 'vote' && S.res.rows.find(y => y.id === id); return r ? r.n : 0 };
const basis = x => Math.min(x.n, stimmen(x.id), 5);
const cols = () => S.res.kind === 'vote' ? S.res.rows.map(r => S.res.give.find(x => x.id === r.id)).filter(x => x && by(x.id)) : S.res.give.filter(x => by(x.id));
function chart(anim, off) {
  const L = cols(), max = Math.max(1, ...L.map(x => x.n)), vote = S.res.kind === 'vote';
  return `<div class="stage saft" style="--k:${L.length > 5 ? Math.ceil(L.length / Math.ceil(L.length / 5)) : L.length}">${L.map(x => {
    const n = anim ? basis(x) : x.n, st = stimmen(x.id), plus = [x.why.includes('richtig getippt') && '+1 Tipp', x.why.includes('Durst-Regel') && '+2 Durst'].filter(Boolean);
    return `<div class="col ${n ? '' : 'leer'} ${anim && n !== x.n ? 'vor' : ''} ${x.id === S.me ? 'ich' : ''}" id="s-${x.id}"><div class="sz"><b>${n}</b><i>${S.res.teilen ? 'verteilen' : n === 1 ? 'Schluck' : 'Schlücke'}</i></div>${glassSvg(by(x.id).drink, n / max * .92)}<div class="nm">${x.id === S.me ? 'Du' : E(name(x.id))}</div><small>${vote ? st + (st === 1 ? ' Stimme' : ' Stimmen') : off(x) || 'keine Antwort'}</small>${plus.map(p => `<small class="plus">${p}</small>`).join('')}</div>`
  }).join('')}</div>`;
}
function result(anim) {
  const R = S.res, m = me(), vote = R.kind === 'vote', g = R.give.find(x => x.id === S.me);
  const best = (vote ? R.top : R.rows.filter(x => x.d === R.rows[0].d).map(x => x.id)).filter(by), many = best.length > 1;
  const title = !best.length ? (vote ? 'Niemand hat abgestimmt' : 'Niemand hat geschätzt') : E(und(best.map(name))) + (vote ? (many ? ' wurden' : ' wurde') + ' am meisten gewählt!' : (many ? ' waren' : ' war') + ' am nächsten dran!');
  const sub = vote ? (best.length ? `mit ${many ? 'je ' : ''}${R.max} ${R.max === 1 ? 'Stimme' : 'Stimmen'}` : '') : 'Richtig: ' + E(withUnit(R.answer, R.unit));
  const off = x => { const r = !vote && R.rows.find(y => y.id === x.id); return r ? (r.d ? fmt(r.d, '') + (R.unit === 'Jahr' ? (r.d === 1 ? ' Jahr' : ' Jahre') : ' ' + E(einheit(r.d, R.unit))) + ' daneben' : 'genau richtig!') : '' };
  const gifts = R.giftBy.filter(by).map(id => R.gifts[id] ? `<p><b>${E(name(id))}</b> schenkt <b>${E(name(R.gifts[id]))}</b> einen Extra-Drink.</p>` : id === S.me ? `<div class="card"><h2>${R.giftWhy}! Wem schenkst du einen Extra-Drink?</h2><p class="soft" style="margin-top:6px">Wasser zählt auch.</p><div class="row" style="margin-top:12px">${S.players.filter(p => p.id !== S.me).map(p => `<button data-a="gift" data-v="${p.id}">${E(p.name)}</button>`).join('')}</div></div>` : `<p>${R.giftWhy}! <b>${E(name(id))}</b> verschenkt gerade einen Extra-Drink …</p>`).join('');
  $('res').innerHTML = `<div class="ansage ${anim ? 'anim' : ''}"><div class="top1"><h1>${title}</h1><p>${sub}</p></div>
${chart(anim, off)}</div>` + (R.teilen ? trinkliste() : '') + gifts
    + (m && m.sips && !R.teilen ? `<button data-a="sure">Mein Glas ist leer</button>` : '')
    + (vote ? '' : `<button data-a="nochmal" style="border:0;background:none">${$('show').hidden ? 'Zahlenstrahl nochmal ansehen' : 'Wieder ausblenden'}</button>`);
  $('end').innerHTML = (R.teilen ? klassischUnten(m, anim) : g ? `<div class="ichtrink ${anim ? 'spaet' : ''}">${g.n ? `Du trinkst <b>${sips(g.n)}</b>` : 'Du bleibst trocken'}${offen(m)}</div>` : '') + (isHost() ? '<button class="go" data-a="next">Nächste Frage</button>' : hostWait('startet die nächste Frage.'));
}

/* ---------- Eingaben ---------- */
const num = s => { s = s.trim().replace(/\s/g, ''); if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, ''); s = s.replace(',', '.'); return /^-?\d+(\.\d+)?$/.test(s) ? Number(s) : NaN };
const A = {
  ton() { sound = !sound; if (sound) { wake(); setTimeout(() => { tone(660, 0, .25); tone(990, .12, .4) }, 80) } else { try { ac && ac.close(); if (navigator.audioSession) navigator.audioSession.type = 'auto' } catch (e) { } ac = null; rausch = null } document.querySelectorAll('.ton').forEach(b => { b.outerHTML = tonKnopf() }); toast(sound ? 'Ton ist an' : 'Ton ist aus') },
  nochmal() { $('show').hidden = !$('show').hidden; result(); if (!$('show').hidden) scrollTo(0, 0) },
  async extra() { const n = me().extra; sure = false; over(); if (await act('extra')) toast(n > 1 ? 'Abgehakt! Noch ' + (n - 1) + ' offen.' : 'Extra-Drink abgehakt!') },
  spaeter() { spaeter = 'r' + S.round; over() }, prost(v) { prost = v; over() },
  modi() { modi = !modi; menu = rules = false; S ? over() : ($('over').innerHTML = modi ? MODI() : '') },
  nurhost() { toast('Den Spielmodus wechselt der Host.') },
  spielart(v) { modi = false; if (!S) { wahl = v; store.set('wt-spiel', v); $('over').innerHTML = ''; if ($('unter')) $('unter').textContent = SPIELE[v][2] } else { over(); if (v === S.set.spiel) return; act('set', { spiel: v }) } toast('Spielmodus: ' + SPIELE[v][0] + (S && S.phase !== 'lobby' ? ' ab der nächsten Frage' : '')) },
  vt(v) { if (meinRest() < 1) return toast('Du hast schon alles verteilt.'); vt.m[v] = (vt.m[v] || 0) + 1; tone(660 + 60 * vt.m[v], 0, .15, .15); over() },
  vtneu() { vt.m = {}; over() }, vtspaeter() { vtSpaeter = vt.k; over() }, vtauf() { vtSpaeter = ''; zeig = true; over() },
  async vtok(v, b) { if (meinRest() > 0) { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); return toast('Verteil erst alle Schlücke.') } await act('verteil', Object.fromEntries(Object.entries(vt.m).filter(([id]) => by(id)))) },
  menu() { menu = !menu; over() }, rules() { rules = !rules; S ? over() : ($('over').innerHTML = rules ? RULES() : '') }, sure() { sure = true; over() }, unsure() { sure = false; over() }, async empty() { sure = false; over(); await act('empty', 'alles') },
  async share() { try { if (navigator.share) return await navigator.share({ title: 'Wer trinkt?', text: 'Spiel mit! Code ' + code, url: link() }); await navigator.clipboard.writeText(link()); toast('Link kopiert') } catch (e) { if (e.name !== 'AbortError') toast(link()) } },
  skin() { menu = false; skin = true; $('over').innerHTML = '<div class="veil top"><div id="sk"></div></div>'; const zu = () => { skin = false; over() }; skins($('sk'), d => { zu(); act('drink', d) }, 'Das trinke ich', zu) },
  set(v) { act('set', JSON.parse(v)) },
  pick(v) { sel = v; $('pk').classList.add('any'); $('pk').querySelectorAll('button').forEach(b => { b.classList.toggle('sel', b.dataset.v === v); b.setAttribute('aria-pressed', b.dataset.v === v) }); $('sd').classList.remove('off') },
  async send(v, b) {
    const val = S.q.kind === 'vote' ? sel : num($('gv').value);
    if (val === null || Number.isNaN(val)) { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); try { navigator.vibrate && navigator.vibrate(80) } catch (e) { } return toast(S.q.kind === 'vote' ? 'Erst einen Namen antippen!' : 'Gib erst eine Zahl ein!') }
    await act('answer', val);
  },
  async leave() { menu = false; await act('leave'); if (token) gone('Du hast die Runde verlassen.') },
  start(v, b) { if (b.classList.contains('off')) return toast('Schick erst den Link rum.'); act('start') },
  host(v) { menu = false; act('host', v) }, lobby() { menu = false; act('lobby') }, skip() { menu = false; act('skip') },
};
document.addEventListener('click', e => { wake(); const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a; A[a] ? A[a](b.dataset.v, b) : act(a, b.dataset.v) });
document.addEventListener('input', e => { if (e.target.id === 'gv') $('sd').classList.toggle('off', Number.isNaN(num(e.target.value))) });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'gv') $('sd').click() });

window.APP = { sicht(t) { token = t; key = ''; shown = ''; wasHost = null; menu = rules = modi = skin = zeig = false; spaeter = prost = vtSpaeter = bekam = ''; vt = { k: '', m: {} }; run++; $('over').innerHTML = ''; connect() }, stand: () => S, toast };
if (token) { $('app').innerHTML = '<div class="wait"><p>Verbinde …</p></div>'; connect() } else home();
}
