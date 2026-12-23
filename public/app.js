{
const COL = ['#ff7a59', '#ffc145', '#ff9ec4', '#7ad7e0', '#f4ecd8', '#c9a2ff', '#ff6d8a', '#9fd8a4', '#ffa95e', '#9db8ff', '#e6e05c', '#d8b49a'];
const $ = i => document.getElementById(i), W = ms => new Promise(r => setTimeout(r, ms));
const E = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const sips = n => n + (n === 1 ? ' Schluck' : ' Schlücke'), fmt = (n, u) => u === 'Jahr' ? String(n).replace('.', ',') : n.toLocaleString('de-DE', { maximumFractionDigits: 4 });
const withUnit = (n, u) => fmt(n, u) + (u && u !== 'Jahr' ? ' ' + u : '');
const store = { get(k) { try { return localStorage.getItem(k) } catch (e) { return null } }, set(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v) } catch (e) { } } };
const parts = location.pathname.split('/').filter(Boolean);
let code = (parts[0] === 'r' ? parts[1] : parts[0]) || ''; code = window.DEMO ? '' : code.toUpperCase();
let token = code ? store.get('wt:' + code) : null, S = null, es = null, key = '', sel = null, run = 0, shown = '', menu = false, rules = false, skin = false, zeig = false, spaeter = '', prost = '', wasHost = null, sure = false, ends = 0, lastBeep = -1;
let sound = false; // startet immer stumm, damit Spotify und Co. weiterlaufen
const by = id => S.players.find(p => p.id === id), me = () => by(S.me), isHost = () => !!S.me && S.me === S.host, name = id => { const p = by(id); return p ? p.name : 'Jemand' };
const col = id => { const p = by(id); return COL[p ? p.color : 0] };

/* ---------- Ton ---------- */
// Solange stumm ist, wird gar kein Audio geöffnet. Sonst könnte das Handy andere Musik anhalten.
let ac; function wake() { if (!sound) return; try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume() } catch (e) { } }
function tone(f, at = 0, len = .6, vol = .25, type = 'triangle') { if (!sound || !ac || ac.state !== 'running') return; const t = ac.currentTime + at; for (const [m, v] of [[1, vol], [2.76, vol * .3]]) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f * m; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + .05) } }
const SC = [0, 2, 4, 7, 9], ding = k => tone(523 * 2 ** ((SC[k % 5] + 12 * Math.min(2, Math.floor(k / 5))) / 12));
function roll(s) { for (let t = 0; t < s; t += .055) tone(95 + Math.random() * 12, t, .07, .05 + .2 * t / s, 'sine') }
function fan() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .13, .5));[523, 784, 1047, 1319].forEach(f => tone(f, .56, 1.6, .16)) }
function party(n) { if (WINTER) feuerwerk(n); for (let i = 0; i < 60; i++) { const e = document.createElement('i'); e.className = 'conf'; e.style.cssText = `left:${Math.random() * 100}vw;background:${COL[i % 12]};animation-delay:${Math.random() * .9}s`; document.body.append(e); setTimeout(() => e.remove(), 4200) } }
const tonKnopf = () => `<button class="ton ${sound ? 'an' : ''}" data-a="ton" aria-label="${sound ? 'Ton ausschalten' : 'Ton einschalten'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/>${sound ? '<path d="M16 9q2.5 3 0 6M18.5 6.5q5 5.500 0 11"/>' : '<path d="M16.5 9.500l5 5M21.5 9.500l-5 5"/>'}</svg></button>`.replace(/\.500/g, '.5');
/* Verbindung: online zum Server, in der Demo direkt zur Spiellogik im Browser */
const DEMO = window.DEMO || null;
/* Saison: vom 1. Dezember bis 6. Januar automatisch Weihnachten und Silvester. 'an' oder 'aus' erzwingt es. */
const SAISON = 'auto', heute = new Date(), WINTER = SAISON === 'an' || SAISON === 'auto' && (heute.getMonth() === 11 || heute.getMonth() === 0 && heute.getDate() < 7);
const JAHR = heute.getMonth() === 0 ? heute.getFullYear() : heute.getFullYear() + 1;
const HAT = WINTER ? '<svg class="hat" viewBox="0 0 100 70" aria-hidden="true"><path d="M22 64L50 8L78 64Q50 72 22 64Z" fill="#ffcf4a"/><path d="M36 36L50 8L55 18L31 46ZM26 56L64 36L70 48L38 67Q28 66 22 64Z" fill="#e0314b"/><g stroke="#fff6da" stroke-width="3.5" stroke-linecap="round"><path d="M50 9V1M50 9L42 3M50 9L58 3M50 9L41 10M50 9L59 10"/></g></svg>' : '';
const mitHut = svg => WINTER ? `<div class="hut">${HAT}${svg}</div>` : svg;
if (WINTER) {
  document.body.classList.add('saison'); const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = '#0b1030';
  const L = ['#ffd166', '#fff3c4', '#ffb347'], d = document.createElement('div'); d.id = 'deko'; d.setAttribute('aria-hidden', 'true');
  d.innerHTML = Array.from({ length: 32 }, (_, i) => `<svg viewBox="0 0 64 34"><path d="M0 3Q32 21 64 3" fill="none" stroke="#4a5699" stroke-width="2"/><g class="b">${i % 2 ? `<circle cx="32" cy="20" r="10" fill="${L[i % 3]}" opacity=".25"/><circle cx="32" cy="20" r="5.5" fill="${L[i % 3]}"/>` : '<path d="M32 10l3.2 7 7.600.700-5.800 5 1.800 7.500-6.800-4-6.800 4 1.800-7.500-5.800-5 7.600-.700z" fill="#ffd166"/>'.replace(/(\.\d)00/g, '$1')}</g></svg>`).join('');
  $('head').before(d);
  /* Skyline mit beleuchteten Fenstern */
  const st = document.createElement('div'); st.id = 'stadt'; st.setAttribute('aria-hidden', 'true'); const H = [70, 110, 84, 150, 96, 62, 128, 88, 172, 104, 74, 138, 92, 118, 66, 146];
  st.innerHTML = `<svg viewBox="0 0 800 200" preserveAspectRatio="xMidYMax slice">${H.map((h, i) => `<rect x="${i * 50}" y="${200 - h}" width="${46 + i % 3 * 4}" height="${h}" fill="${i % 2 ? '#161e50' : '#121943'}"/>` + Array.from({ length: Math.floor(h / 20) * 3 }, (_, k) => (k * 7 + i * 5) % 4 ? '' : `<rect x="${i * 50 + 8 + k % 3 * 13}" y="${210 - h + Math.floor(k / 3) * 19}" width="6" height="8" fill="#ffd166" opacity="${.35 + (k + i) % 3 * .2}"/>`).join('')).join('')}<path d="M417 28V-6" stroke="#161e50" stroke-width="5"/></svg>`;
  document.body.append(st);
  const n = document.createElement('div'); n.id = 'schnee'; n.setAttribute('aria-hidden', 'true');
  n.innerHTML = Array.from({ length: 16 }, () => { const g = 2 + Math.random() * 4; return `<i style="left:${Math.random() * 100}vw;width:${g}px;height:${g}px;opacity:${.25 + Math.random() * .5};--dx:${Math.random() * 80 - 40}px;animation-duration:${9 + Math.random() * 11}s;animation-delay:-${Math.random() * 20}s"></i>` }).join('');
  document.body.append(n);
}
/* Feuerwerk auf Leinwand: hinten dauerhaft und dezent, vorne groß bei Auflösung und Sieg */
const RUHE = matchMedia('(prefers-reduced-motion:reduce)').matches, FARBEN = ['#ffd166', '#ff5d73', '#fff3c4', '#7cc4ff', '#8ef0b4', '#d59bff', '#ffb347'];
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
      x.globalAlpha = a < .35 && Math.random() < .35 ? 0 : a; x.strokeStyle = p.c; x.lineWidth = vorne ? 2.8 : 2; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(p.x - p.vx * .055, p.y - p.vy * .055); x.stroke(); neu.push(p);
    }
    P = neu.concat(rest); rest = []; if (P.length) requestAnimationFrame(bild); else { on = false; x.clearRect(0, 0, cv.width, cv.height) }
  }
  let rest = [];
  return { rakete(o = {}) { if (RUHE || document.hidden || P.length > 900) return; const w = cv.width, h = cv.height, x1 = (o.x ?? .1 + Math.random() * .8) * w; (on ? rest : P).push({ rakete: 1, x0: x1 + (Math.random() - .5) * w * .25, y0: h, x1, y1: (o.y ?? .08 + Math.random() * .34) * h, t: -(o.warte || 0), l: vorne ? .75 : 1.1, c: FARBEN[Math.floor(Math.random() * FARBEN.length)], ton: o.ton }); if (!on) { on = true; last = performance.now(); requestAnimationFrame(bild) } } };
}
const HINTEN = WINTER ? Himmel(false) : null, VORNE = WINTER ? Himmel(true) : null;
function pfeifen(at) { if (!sound || !ac || ac.state !== 'running') return; const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(500, t); o.frequency.exponentialRampToValueAtTime(1900, t + .7); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.045, t + .1); g.gain.exponentialRampToValueAtTime(.0001, t + .74); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .8) }
let rausch = null; function knall() { if (!sound || !ac || ac.state !== 'running') return; const t = ac.currentTime; if (!rausch) { rausch = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = rausch.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1 } const b = ac.createBufferSource(), fi = ac.createBiquadFilter(), g = ac.createGain(); b.buffer = rausch; fi.type = 'lowpass'; fi.frequency.setValueAtTime(1500, t); fi.frequency.exponentialRampToValueAtTime(120, t + .7); g.gain.setValueAtTime(.3, t); g.gain.exponentialRampToValueAtTime(.0001, t + .85); b.connect(fi).connect(g).connect(ac.destination); b.start(t); b.stop(t + .9) }
function feuerwerk(n = 5, takt = .38) { if (!VORNE || RUHE) return; for (let i = 0; i < n; i++) { const w = i * takt, laut = i % 2 === 0; VORNE.rakete({ warte: w, ton: laut }); if (laut) pfeifen(w) } }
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
function gone(m) { if (es) es.close(); es = null; if (token) store.set('wt:' + code, null); token = null; S = null; menu = rules = skin = false; wasHost = null; key = ''; run++; code = ''; url('/'); home(); toast(m || 'Diese Runde gibt es nicht mehr.') }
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

/* ---------- Startseite ---------- */
function home(err) {
  $('over').innerHTML = ''; $('head').innerHTML = '<span></span>' + tonKnopf();
  const inv = !!code;
  $('app').innerHTML = `<div class="home"><div class="cups">${(WINTER ? ['flaschenbier', 'sekt', 'aperol', 'sekt'] : ['pils', 'aperol', 'rotwein', 'rosesecco']).map((id, i) => i ? glassSvg({ id }, .82) : mitHut(glassSvg({ id }, .82))).join('')}</div>
<div><h1>Wer trinkt?</h1><p class="soft" style="margin-top:8px">${inv ? 'Du bist zur Runde ' + E(code) + ' eingeladen.' : 'Abstimmen, schätzen, Schlücke verdienen. Wer zuerst ausgetrunken hat, gewinnt.'}</p></div>${uhr()}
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
    const r = await post(path, { code, name: n, drink }); if (!r.ok) { toast(r.error || 'Das hat nicht geklappt.'); return }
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
<div class="cats">${cats.map(c => `<button data-c="${E(c)}">${E(c)}</button>`).join('')}</div><div class="grid" id="sd2"></div><div class="end"><button class="go" id="sk1">${label}</button>${back ? '<button id="sk0" style="border:0;background:none">Zurück</button>' : ''}</div>`;
  const q = s => box.querySelector(s);
  function show(id, jump) {
    cur = { id, name: id === 'anders' ? own : '' }; const d = drinkOf(cur);
    q('#sg').innerHTML = glassSvg(cur, 0); q('#sn').textContent = drinkName(cur); q('#so').hidden = id !== 'anders';
    const g = q('#sg').firstChild; void g.getBoundingClientRect(); setLevel(g, .86, true);
    if (jump || !q('#sd2').children.length || q('.cats .on').dataset.c !== d.cat) { q('#sd2').innerHTML = DRINKS.filter(x => x.cat === d.cat).map(x => `<button data-d="${x.id}">${glassSvg(x)}<span>${E(x.name)}</span></button>`).join('') }
    box.querySelectorAll('.cats button').forEach(b => { b.classList.toggle('on', b.dataset.c === d.cat); if (b.dataset.c === d.cat) b.parentNode.scrollLeft = b.offsetLeft - b.parentNode.offsetLeft - 60 });
    box.querySelectorAll('.grid button').forEach(b => { b.classList.toggle('sel', b.dataset.d === id); b.setAttribute('aria-pressed', b.dataset.d === id) });
  }
  const step = n => { const i = DRINKS.findIndex(d => d.id === cur.id); show(DRINKS[(i + n + DRINKS.length) % DRINKS.length].id); tone(660, 0, .15, .15) };
  q('#sl').onclick = () => step(-1); q('#sr').onclick = () => step(1);
  q('.cats').onclick = e => { const b = e.target.closest('button'); if (b) show(DRINKS.find(d => d.cat === b.dataset.c).id, true) };
  q('.grid').onclick = e => { const b = e.target.closest('button'); if (b) { show(b.dataset.d); tone(660, 0, .15, .15) } };
  q('#si').oninput = e => { own = e.target.value; cur.name = own; q('#sn').textContent = drinkName(cur) };
  q('#sk1').onclick = () => { store.set('wt-drink', JSON.stringify(cur)); done(cur) }; if (back) q('#sk0').onclick = back;
  show(cur.id, true);
}
const mini = p => `<span class="mini">${glassSvg(p.drink)}</span>`;

/* ---------- Spielansichten ---------- */
const link = () => location.origin + '/r/' + code;
function qr() { try { const q = qrcode(0, 'M'); q.addData(link()); q.make(); return q.createSvgTag({ cellSize: 4, margin: 12, scalable: true }) } catch (e) { return '' } }
const tags = () => S.players.map(p => `<div class="tag ${p.away ? 'away' : ''}" style="--c:${COL[p.color]}">${mini(p)}<div>${E(p.name)}${p.id === S.me ? ' (du)' : ''}<small>${E(drinkName(p.drink))}</small>${p.id === S.host ? '<small>Host</small>' : ''}${p.away ? '<small>gerade weg</small>' : ''}</div></div>`).join('');
const opt = (k, v, l) => `<button data-a="set" data-v='${JSON.stringify({ [k]: v })}' class="${S.set[k] === v ? 'on' : ''}">${l}</button>`;
const ICON = {
  standard: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 64c0-14 9-20 22-20s22 6 22 20z" fill="#5f8fd6"/><path d="M26 40h12v8q-6 6-12 0z" fill="#e8b58f"/><ellipse cx="32" cy="27" rx="14" ry="17" fill="#f6cba6"/><path d="M17 26C15 8 28 5 35 8c10-1 14 8 12 18-2-7-6-10-12-10-7 2-14 1-18 10z" fill="#6b4226"/><circle cx="26.5" cy="28" r="2" fill="#3a2015"/><circle cx="37.5" cy="28" r="2" fill="#3a2015"/><path d="M27 36h10" stroke="#a0522d" stroke-width="2.2" stroke-linecap="round"/></svg>',
  spicy: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M44 17C56 27 53 45 36 54 26 59 13 59 6 53c14 1 21-6 24-17 2-9 6-18 14-19z" fill="#e8251f"/><path d="M44 21c5 8 3 19-7 26-5 4-10 6-15 6 14-4 19-15 19-31z" fill="#ff7a5c"/><path d="M33 20c3-7 15-8 19 0-4-1-6 3-9 3s-6-4-10-3z" fill="#3f9e4d"/><path d="M43 15c0-5 2-9 7-11" fill="none" stroke="#3f9e4d" stroke-width="4" stroke-linecap="round"/></svg>' };
const mood = () => `<div class="mood">${[['standard', 'Standard', 'Lustig und harmlos'], ['spicy', 'Spicy', '']].map(([v, l, t]) => `<button data-a="set" data-v='{"mood":"${v}"}' aria-pressed="${S.set.mood === v}" class="${v} ${S.set.mood === v ? 'on' : ''}">${ICON[v]}<b>${l}</b>${t ? `<small>${t}</small>` : ''}</button>`).join('')}</div>`;
const dots = () => `<div class="dots">${S.q.parts.filter(by).map(id => `<span class="${S.q.done.includes(id) ? 'ok' : ''}" style="--c:${col(id)}">${E(name(id))}</span>`).join('')}</div>`;
const V = {
  lobby: () => uhr() + `<div class="lobby"><div class="card join">${DEMO ? '<p>Hier stehen online der Link und der QR-Code zum Beitreten.</p>' : qr() + '<p>Link schicken oder Code scannen lassen</p>'}<div class="big code">${S.code}</div>${DEMO ? '' : `<p class="soft url">${E(link())}</p><button data-a="share" class="on">Link teilen</button>`}</div>
<div><h2 id="ct"></h2><div class="names" id="nms"></div><button data-a="skin" style="margin-top:12px;width:100%">Mein Getränk wechseln</button><div id="opts"></div></div></div><div class="end" id="end"></div>`,
  ask: () => {
    const q = S.q, top = `<div class="time"><i id="tm"></i>${WINTER ? '<b id="fk"><svg viewBox="-20 -20 40 40">' + Array.from({ length: 12 }, (_, i) => `<path d="M0-4V${i % 2 ? -18 : -12}" transform="rotate(${i * 30})"/>`).join('') + '<circle r="5"/></svg></b>' : ''}</div><p class="soft">${q.kind === 'vote' ? 'Frage ' : 'Schätzfrage '}${S.round}</p><h1 class="${q.pic ? 'kurz' : ''}">${E(q.text)}</h1>`, bild = q.pic || q.hint ? `<div class="bild">${BILD(q.pic)}<p>${E(q.hint || '')}</p></div>` : '';
    if (!q.parts.includes(S.me)) return top + '<div class="wait"><p>Du bist ab der nächsten Runde dabei.</p></div>';
    if (q.mine !== null) return top + `<div class="wait"><h2>Abgeschickt!</h2><div id="w"></div></div>`;
    return top + (q.kind === 'vote' ? `<div class="pick" id="pk">${q.parts.filter(id => id !== S.me && by(id)).map(id => `<button data-a="pick" data-v="${id}" style="--c:${col(id)}">${mini(by(id))}<span>${E(name(id))}</span></button>`).join('')}</div>`
      : `<div class="num"><input id="gv" inputmode="decimal" autocomplete="off" placeholder="?" aria-label="Deine Schätzung">${q.unit !== 'Jahr' ? `<span>${E(q.unit)}</span>` : ''}</div>${bild}`)
      + `<div class="end"><button class="go off" id="sd" data-a="send">Abschicken</button></div>`;
  },
  count: () => `<div class="wait"><p class="soft">${E(S.q.text)}</p><div class="big cd" id="cd3">3</div></div>`,
  reveal: () => `<h1 class="soft" style="font-size:20px">${E(S.q.text)}</h1><div id="show"></div><div id="res" style="display:grid;gap:18px"></div><div class="end" id="end"></div>`,
  win: () => `<div class="wait sieg">${by(S.winner) ? '<div class="wing">' + mitHut(glassSvg(by(S.winner).drink, .04)) + '</div>' : ''}<h1>${E(name(S.winner))} hat ausgetrunken!</h1>${bilanz(true)}<p class="big" style="font-size:26px">${S.me === S.winner ? 'Du hast gewonnen!' : 'Du musst jetzt exen!'}</p><p class="exen">${(o => S.me === S.winner ? `<b>${E(und(o))}</b> ${o.length === 1 ? 'muss' : 'müssen'} jetzt den Rest exen!` : o.length ? `<b>${E(und(o))}</b> ${o.length === 1 ? 'ext' : 'exen'} mit.` : '')(S.players.filter(p => p.id !== S.winner && p.id !== S.me).map(p => p.name))}</p>${bilanz()}<p class="soft">Zu viel drin oder genug gehabt? Dann mit Wasser anstoßen.</p></div><div class="end frei" id="end"></div>`,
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
    $('ct').textContent = S.players.length + (S.players.length === 1 ? ' Person ist da' : ' Leute sind da'); $('nms').innerHTML = tags();
    if (isHost()) $('opts').innerHTML = `<div class="opt"><h2>Modus</h2>${mood()}<h2>Was wird gespielt?</h2><div class="row">${opt('mix', 'mix', 'Gemischt')}${opt('mix', 'vote', 'Nur abstimmen')}${opt('mix', 'guess', 'Nur schätzen')}</div><h2>Zeit pro Frage</h2><div class="row">${opt('time', 15, '15 s')}${opt('time', 30, '30 s')}${opt('time', 60, '60 s')}</div></div>`; else $('opts').innerHTML = `<p class="soft" style="margin-top:14px">Modus: <b>${S.set.mood === 'spicy' ? 'Spicy' : 'Standard'}</b></p>`;
    const n = S.players.filter(p => !p.away).length;
    $('end').innerHTML = isHost() ? (n === 2 ? '<p class="soft">Zu zweit gibt es nur Schätzfragen. Abstimmen geht ab 3.</p>' : '') + `<button class="go ${n < 2 ? 'off' : ''}" data-a="start">${n < 2 ? 'Warten auf Mitspieler' : 'Spiel starten'}</button>` : hostWait('startet gleich das Spiel.');
  },
  ask() { if ($('w')) $('w').innerHTML = `<p style="margin-bottom:12px">${S.q.done.length} von ${S.q.parts.length} fertig</p>` + dots() },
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
    if (S.phase === 'ask' && !old.startsWith('ask|' + S.round)) { tone(660, 0, .3); tone(880, .12, .4) }
    if (S.phase === 'reveal') S.q.kind === 'vote' ? glasses() : line();
    if (S.phase === 'win') { fan(); party(14) }
  }
  $('head').innerHTML = `<strong class="soft">${S.code}</strong><span class="row" style="flex-wrap:nowrap">${tonKnopf()}<button data-a="rules">Regeln</button>${isHost() && ['ask', 'count', 'reveal'].includes(S.phase) ? '<button data-a="pause">Pause</button>' : ''}<button data-a="menu">Menü</button></span>`;
  U[S.phase](); over();
  if (wasHost !== null && wasHost !== S.host && S.me && S.players.length > 1) toast(isHost() ? 'Du bist jetzt der Host!' : name(S.host) + ' ist jetzt der Host.');
  wasHost = S.host;
}
const RULES = `<div class="veil"><div class="sheet"><h1>So geht’s</h1><ol class="rules">
<li><b>Hol dir ein Getränk.</b> Ziel: Dein Glas ist als Erstes leer.</li>
<li><b>Trinken darfst du nur, was du dir verdienst.</b> Nach jeder Frage steht auf deinem Handy, wie viele Schlücke du bekommst.</li>
<li><b>Abstimmen:</b> Tippe an, auf wen die Frage passt. Du trinkst so viele Schlücke, wie du Stimmen bekommst, höchstens 5. Hast du die Person mit den meisten Stimmen gewählt, trinkst du 1 Schluck extra.</li>
<li><b>Schätzen:</b> Wer am nächsten dran ist, trinkt am meisten.</li>
<li><b>Extra-Drink:</b> Genau richtig geschätzt, oder alle anderen haben dich gewählt (mindestens 3)? Dann schenkst du jemandem einen Extra-Drink. Der muss leer sein, bevor die Person gewinnen kann. Wasser zählt auch.</li>
<li><b>Glas leer?</b> Drück nach einer Auflösung auf „Mein Glas ist leer“. Du gewinnst, alle anderen exen ihren Rest.</li></ol>
<p class="soft">Zwei Runden nichts bekommen? Gehst du auch in der dritten leer aus, gibt es 2 Schlücke. Nehmt nichts Starkes, weil am Ende geext wird. Wasser und Aussteigen gehen immer.</p>
<button class="go" data-a="rules">Alles klar</button></div></div>`;
/* Extra-Drink: großes Fenster für die Person, die verschenkt, und für die, die ihn bekommt */
function geschenk(m) {
  const R = S.res, von = R.giftBy.filter(id => by(id) && R.gifts[id] === m.id), k = 'r' + S.round;
  if (R.giftBy.includes(m.id) && !R.gifts[m.id] && spaeter !== k) {
    $('over').innerHTML = `<div class="veil"><h1>${R.giftWhy}!</h1><p class="big" style="font-size:21px">Wer bekommt deinen Extra-Drink?</p><div class="gab">${S.players.filter(p => p.id !== m.id).map(p => `<button data-a="gift" data-v="${p.id}" style="--c:${COL[p.color]}">${mini(p)}<span>${E(p.name)}</span></button>`).join('')}</div><button data-a="spaeter">Erst das Ergebnis ansehen</button></div>`; return true;
  }
  const pk = k + von.join();
  if (von.length && prost !== pk) {
    const neu = $('over').dataset.k !== pk; $('over').dataset.k = pk;
    $('over').innerHTML = `<div class="veil"><div class="wing">${glassSvg(m.drink, .9)}</div><h1>Extra-Drink für dich!</h1><p class="big" style="font-size:21px">${E(und(von.map(name)))} ${von.length > 1 ? 'schenken' : 'schenkt'} dir ${von.length > 1 ? von.length + ' Extra-Drinks' : 'einen Extra-Drink'}.</p><p>Trink ihn, wann du willst. Aber erst wenn er leer ist, kannst du gewinnen. Wasser zählt auch.</p><button class="go" data-a="prost" data-v="${pk}">Prost!</button></div>`;
    if (neu) { [523, 659, 880].forEach((f, i) => tone(f, i * .12, .5)); try { navigator.vibrate && navigator.vibrate([90, 60, 90]) } catch (e) { } } return true;
  }
  return false;
}
function over() {
  if (skin) return;
  const m = me();
  if (rules) $('over').innerHTML = RULES;
  else if (menu && m) $('over').innerHTML = `<div class="veil"><div class="sheet"><h2>Menü</h2>${m && S.players.map(p => `<div class="li"><b>${E(p.name)}${p.id === S.host ? ' (Host)' : ''}</b><span class="soft">${sips(shown || S.phase !== 'reveal' ? p.sips : 0).replace(/^0 Schlücke$/, '')}${p.away ? ' weg' : ''}</span>${isHost() && p.id !== S.me ? `<button data-a="host" data-v="${p.id}">Zum Host</button><button data-a="kick" data-v="${p.id}">Raus</button>` : ''}</div>`).join('')}
<button data-a="skin">Mein Getränk wechseln</button>${S.phase === 'lobby' || DEMO ? '' : '<button data-a="share">Link teilen</button>'}${isHost() && S.phase !== 'lobby' ? '<b>Modus ab der nächsten Frage</b>' + mood() : ''}${isHost() && S.phase === 'ask' ? '<button data-a="skip">Frage überspringen</button>' : ''}${isHost() && S.phase !== 'lobby' ? '<button data-a="lobby">Spiel beenden, zurück zur Lobby</button>' : ''}<button data-a="leave">Runde verlassen</button><button class="go" data-a="menu">Schließen</button></div></div>`;
  else if (sure && m && !S.paused && S.phase === 'reveal') $('over').innerHTML = `<div class="veil"><h1>${m.extra ? 'Was ist leer?' : 'Ist dein Glas wirklich leer?'}</h1><div class="beides"><div>${glassSvg(m.drink, .04)}<b>Dein Glas</b></div>${m.extra ? `<span class="big">+</span><div>${glassSvg(m.drink, .04)}<b>${m.extra === 1 ? 'Dein Extra-Drink' : 'Deine ' + m.extra + ' Extra-Drinks'}</b></div>` : ''}</div>${m.extra ? `<button class="go gold" data-a="extra">${m.extra > 1 ? 'Nur ein Extra-Drink' : 'Nur der Extra-Drink'}<small>Du spielst normal weiter</small></button>${m.sips ? `<button class="go" data-a="empty">Alles leer!<small>Du gewinnst, alle anderen exen</small></button>` : ''}<button data-a="unsure">Noch nichts</button>` : '<p>Dann gewinnst du, und alle anderen exen ihren Rest.</p><button class="go" data-a="empty">Ja, ich hab ausgetrunken!</button><button data-a="unsure">Nein, noch nicht</button>'}</div>`;
  else if (S.paused) $('over').innerHTML = `<div class="veil"><div class="big" style="font-size:clamp(48px,14vw,120px)">Pause</div>${isHost() ? '<button class="go" data-a="pause">Weiterspielen</button><button data-a="menu">Menü</button>' : hostWait('macht gleich weiter.')}</div>`;
  else if (zeig && m && S.phase === 'reveal' && geschenk(m)) return;
  else $('over').innerHTML = '';
}
/* Zeitbalken und Countdown */
setInterval(() => {
  if (!S || S.paused) return; const left = Math.max(0, ends - Date.now());
  if (S.phase === 'ask' && $('tm')) { const an = Math.min(1, left / (S.set.time * 1000)); $('tm').style.transform = `scaleX(${an})`; if ($('fk')) $('fk').style.left = an * 100 + '%'; const s = Math.ceil(left / 1000); if (s <= 5 && s > 0 && s !== lastBeep) { lastBeep = s; tone(440, 0, .12, .15) } }
  if (S.phase === 'count' && $('cd3')) { const s = Math.min(3, Math.max(1, Math.ceil((left - 300) / 1000))); if (s !== lastBeep) { lastBeep = s; const e = $('cd3'); e.textContent = s; e.style.animation = 'none'; void e.offsetWidth; e.style.animation = ''; tone([0, 880, 700, 560][s], 0, .35, .3); if (WINTER) for (const q of [.16, .84]) VORNE.rakete({ x: q, y: .16 + Math.random() * .2 }) } }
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
async function line() {
  const my = run, R = S.res, u = R.unit, A = R.answer, rows = R.rows.filter(x => by(x.id)).sort((a, b) => a.v - b.v);
  $('show').innerHTML = `<div class="line"><div class="trk"><div class="ans hid" id="an"><span>${E(withUnit(A, u))}</span></div>${rows.map((x, i) => `<div class="g" style="--c:${col(x.id)}"><b class="hid" id="b${i}"></b><u id="u${i}"></u><i class="hid" id="d${i}"></i></div>`).join('') || '<p>Niemand hat rechtzeitig geantwortet.</p>'}</div></div>`;
  const all = [A, ...rows.map(x => x.v)], lo = Math.min(...all), hi = Math.max(...all), pad = (hi - lo) * .08 || Math.max(1, Math.abs(A) * .05);
  function put(a, b, ans) {
    const pos = v => (v - a) / (b - a) * 100, z = pos(A); $('an').style.left = z + '%'; $('an').firstChild.style.setProperty('--p', z);
    rows.forEach((x, i) => { const r = pos(x.v), p = Math.max(0, Math.min(100, r)); $('d' + i).style.left = p + '%'; const t = $('b' + i); t.style.left = p + '%'; t.style.transform = `translateX(${-p}%)`; t.textContent = (r < 0 ? '← ' : '') + name(x.id) + ': ' + fmt(x.v, u) + (r > 100 ? ' →' : ''); if (ans) { $('u' + i).style.left = Math.min(p, z) + '%'; $('u' + i).style.width = Math.abs(p - z) + '%' } else { $('u' + i).style.left = p + '%'; $('u' + i).style.width = 0 } });
  }
  put(lo - pad, hi + pad); await W(500);
  for (let i = 0; i < rows.length; i++) { if (my !== run) return; $('b' + i).classList.remove('hid'); $('d' + i).classList.remove('hid'); ding(i); await W(420) }
  roll(1.3); await W(1400); if (my !== run) return;
  $('an').classList.remove('hid'); tone(1047, 0, .9, .35); put(lo - pad, hi + pad, true); await W(1900); if (my !== run) return;
  const near = R.rows[Math.min(2, R.rows.length - 1)], rad = near ? Math.max(near.d * 1.35, (R.rows[0].d || 0) * 2, Math.abs(A) * .002, .5) : 0;
  if (rad && rad * 2.4 < hi - lo) { put(A - rad, A + rad, true); await W(1900); if (my !== run) return }
  if (rows.length) { fan(); party() } await W(700); if (my === run) finish();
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
      setLevel(c.querySelector('.gl'), x.n / max * .92, true); const n = c.querySelector('.sz b'); n.textContent = x.n; n.className = 'plopp'; c.querySelector('.sz i').textContent = x.n === 1 ? 'Schluck' : 'Schlücke'; c.classList.remove('leer', 'vor'); ding(k2++);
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
    return `<div class="col ${n ? '' : 'leer'} ${anim && n !== x.n ? 'vor' : ''} ${x.id === S.me ? 'ich' : ''}" id="s-${x.id}"><div class="sz"><b>${n}</b><i>${n === 1 ? 'Schluck' : 'Schlücke'}</i></div>${glassSvg(by(x.id).drink, n / max * .92)}<div class="nm">${x.id === S.me ? 'Du' : E(name(x.id))}</div><small>${vote ? st + (st === 1 ? ' Stimme' : ' Stimmen') : off(x) || 'keine Antwort'}</small>${plus.map(p => `<small class="plus">${p}</small>`).join('')}</div>`
  }).join('')}</div>`;
}
function result(anim) {
  const R = S.res, m = me(), vote = R.kind === 'vote', g = R.give.find(x => x.id === S.me);
  const best = (vote ? R.top : R.rows.filter(x => x.d === R.rows[0].d).map(x => x.id)).filter(by), many = best.length > 1;
  const title = !best.length ? (vote ? 'Niemand hat abgestimmt' : 'Niemand hat geschätzt') : E(und(best.map(name))) + (vote ? (many ? ' wurden' : ' wurde') + ' am meisten gewählt!' : (many ? ' waren' : ' war') + ' am nächsten dran!');
  const sub = vote ? (best.length ? `mit ${many ? 'je ' : ''}${R.max} ${R.max === 1 ? 'Stimme' : 'Stimmen'}` : '') : 'Richtig: ' + E(withUnit(R.answer, R.unit));
  const off = x => { const r = !vote && R.rows.find(y => y.id === x.id); return r ? (r.d ? fmt(r.d, '') + (R.unit === 'Jahr' ? (r.d === 1 ? ' Jahr' : ' Jahre') : ' ' + E(R.unit)) + ' daneben' : 'genau richtig!') : '' };
  const gifts = R.giftBy.filter(by).map(id => R.gifts[id] ? `<p><b>${E(name(id))}</b> schenkt <b>${E(name(R.gifts[id]))}</b> einen Extra-Drink.</p>` : id === S.me ? `<div class="card"><h2>${R.giftWhy}! Wem schenkst du einen Extra-Drink?</h2><p class="soft" style="margin-top:6px">Wasser zählt auch.</p><div class="row" style="margin-top:12px">${S.players.filter(p => p.id !== S.me).map(p => `<button data-a="gift" data-v="${p.id}">${E(p.name)}</button>`).join('')}</div></div>` : `<p>${R.giftWhy}! <b>${E(name(id))}</b> verschenkt gerade einen Extra-Drink …</p>`).join('');
  $('res').innerHTML = `<div class="ansage ${anim ? 'anim' : ''}"><div class="top1"><h1>${title}</h1><p>${sub}</p></div>
${chart(anim, off)}</div>` + gifts
    + (m && m.sips ? `<button data-a="sure">Mein Glas ist leer</button>` : '')
    + (vote ? '' : `<button data-a="nochmal" style="border:0;background:none">${$('show').hidden ? 'Zahlenstrahl nochmal ansehen' : 'Wieder ausblenden'}</button>`);
  $('end').innerHTML = (g ? `<div class="ichtrink ${anim ? 'spaet' : ''}">${g.n ? `Du trinkst <b>${sips(g.n)}</b>` : 'Du bleibst trocken'}${m && m.extra ? `<div class="offen"><span>+ ${m.extra === 1 ? '1 Extra-Drink' : m.extra + ' Extra-Drinks'} offen</span><button data-a="sure">Leer? Abhaken</button></div>` : ''}</div>` : '') + (isHost() ? '<button class="go" data-a="next">Nächste Frage</button>' : hostWait('startet die nächste Frage.'));
}

/* ---------- Eingaben ---------- */
const num = s => { s = s.trim().replace(/\s/g, ''); if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, ''); s = s.replace(',', '.'); return /^-?\d+(\.\d+)?$/.test(s) ? Number(s) : NaN };
const A = {
  ton() { sound = !sound; if (sound) { wake(); setTimeout(() => { tone(660, 0, .25); tone(990, .12, .4) }, 80) } else { try { ac && ac.close() } catch (e) { } ac = null; rausch = null } document.querySelectorAll('.ton').forEach(b => { b.outerHTML = tonKnopf() }); toast(sound ? 'Ton ist an' : 'Ton ist aus') },
  nochmal() { $('show').hidden = !$('show').hidden; result(); if (!$('show').hidden) scrollTo(0, 0) },
  async extra() { const n = me().extra; sure = false; over(); if (await act('extra')) toast(n > 1 ? 'Abgehakt! Noch ' + (n - 1) + ' offen.' : 'Extra-Drink abgehakt!') },
  spaeter() { spaeter = 'r' + S.round; over() }, prost(v) { prost = v; over() },
  menu() { menu = !menu; over() }, rules() { rules = !rules; S ? over() : ($('over').innerHTML = rules ? RULES : '') }, sure() { sure = true; over() }, unsure() { sure = false; over() }, async empty() { sure = false; over(); await act('empty', 'alles') },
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

window.APP = { sicht(t) { token = t; key = ''; shown = ''; wasHost = null; menu = rules = skin = zeig = false; spaeter = prost = ''; run++; $('over').innerHTML = ''; connect() }, stand: () => S, toast };
if (token) { $('app').innerHTML = '<div class="wait"><p>Verbinde …</p></div>'; connect() } else home();
}
