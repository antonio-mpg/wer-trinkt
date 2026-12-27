// Spielregeln und Ablauf. Läuft auf dem Server und genauso in der Demo.
((root, node) => {
const CR = node ? require('crypto').webcrypto : root.crypto;
const { FAMILY, AB18, GUESSES, GUESSES18 } = node ? require('./fragen.js') : root.FRAGEN;
const AWAY = 10000;        // so lange darf jemand weg sein, bevor er als abwesend gilt und der Host wechselt
const SILENT = 15000;      // so lange ohne Lebenszeichen heißt: Handy schläft
const COUNTDOWN = 3600;
const MAX_VOTE_SIPS = 5;   // mehr Schlücke gibt es für Stimmen nie, auch bei 9 Leuten
const MAX_PLAYERS = 20, MAX_ROOMS = 1000;
const ALLE = GUESSES.concat(GUESSES18), SPIELE = ['ex', 'klassisch'];   // ex: selbst trinken und zuerst leer sein, klassisch: Schlücke verteilen
const rooms = new Map();

const rnd = n => { const a = new Uint32Array(1); CR.getRandomValues(a); return a[0] % n; };
const key = () => Array.from(CR.getRandomValues(new Uint8Array(12)), b => b.toString(16).padStart(2, '0')).join('');
const find = (r, id) => r.players.find(p => p.id === id);
const present = r => r.players.filter(p => !p.away);

function newCode() {
  const L = 'ABCDEFGHJKMNPQRSTUVWXYZ';
  for (;;) { const c = Array.from({ length: 4 }, () => L[rnd(L.length)]).join(''); if (!rooms.has(c)) return c; }
}
function newRoom() {
  const r = { code: newCode(), players: [], host: null, phase: 'lobby', paused: false, round: 0,
    set: { spiel: 'ex', mood: 'standard', mix: 'mix', time: 30 }, used: { standard: [], spicy: [], guess: [] }, q: null, ends: 0, left: 0, res: null, winner: null, colors: 0, touched: Date.now() };
  rooms.set(r.code, r); return r;
}
function cleanDrink(d) {
  const id = d && /^[a-z0-9]{1,16}$/.test(d.id) ? d.id : 'anders';
  return { id, name: id === 'anders' && d ? cleanName(d.name) : '', deko: d && ['halm', 'rand', 'schirm', 'schleife', 'kirsche'].includes(d.deko) ? d.deko : '' };
}
function addPlayer(r, name, drink, kennt) {
  let n = name, i = 2;
  while (r.players.some(p => p.name.toLowerCase() === n.toLowerCase())) n = name + ' ' + i++;
  const p = { id: key().slice(0, 8), token: key(), name: n, drink: cleanDrink(drink), kennt: merke(kennt), color: r.colors++ % 12, sips: 0, extra: 0, got: 0, dry: 0, conns: new Set(), seen: Date.now(), off: Date.now(), away: false };
  r.players.push(p); if (!r.host) r.host = p.id; return p;
}
function cleanName(s) { return String(s || '').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e]/g, '').replace(/\s+/g, ' ').trim().slice(0, 14); }

/* ---------- Was jedes Gerät sehen darf ---------- */
function view(r, p) {
  const q = r.q, now = Date.now();
  return {
    code: r.code, me: p.id, host: r.host, phase: r.phase, paused: r.paused, round: r.round, set: r.set, winner: r.winner,
    left: r.paused ? r.left : Math.max(0, r.ends - now),
    players: r.players.map(x => ({ id: x.id, name: x.name, color: x.color, drink: x.drink, sips: x.sips, extra: x.extra, got: x.got, away: x.away })),
    q: q && { kind: q.kind, text: q.text, unit: q.unit, pic: q.pic, hint: q.hint, parts: q.parts, done: Object.keys(q.ans), mine: p.id in q.ans ? q.ans[p.id] : null },
    res: r.phase === 'reveal' || r.phase === 'win' ? r.res : null,
  };
}
const write = (c, o) => c.write('data: ' + JSON.stringify(o) + '\n\n');
function push(r) {
  for (const p of r.players) for (const c of p.conns) write(c, view(r, p));
}

/* ---------- Spielablauf ---------- */
// Kurze Kennung einer Frage. Die Handys merken sich damit, was sie schon gespielt haben (gleiche Funktion in app.js).
const kenn = t => { let h = 5381; for (let i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) >>> 0; return h.toString(36); };
function merke(list) { const l = (Array.isArray(list) ? list : []).filter(x => typeof x === 'string' && /^[a-z0-9]{1,8}$/.test(x)).slice(-600); return new Map(l.map((x, i) => [x, (i + 1) / l.length])); }
// Nimmt zuerst Fragen, die niemand in der Runde kennt. Kennen alle alles, kommen die, die am längsten her sind.
function pickIndex(r, kind, list, text, lieber) {
  let u = r.used[kind]; if (u.length >= list.length) u = r.used[kind] = u.slice(-1);
  const da = present(r), frei = [];
  for (let i = 0; i < list.length; i++) if (!u.includes(i)) { const k = kenn(text(list[i])); frei.push({ i, w: da.reduce((s, p) => s + (p.kennt.has(k) ? 1 + p.kennt.get(k) : 0), 0) }); }
  frei.sort((a, b) => a.w - b.w);
  const neu = frei.filter(x => !x.w), gut = lieber ? neu.filter(x => lieber(x.i)) : [], topf = gut.length ? gut : neu.length ? neu : frei.slice(0, Math.max(5, Math.ceil(frei.length / 8))), w = topf[rnd(topf.length)];
  u.push(w.i); const k = kenn(text(list[w.i])); for (const p of da) p.kennt.set(k, 1); return w.i;
}
function ask(r, again) {
  const parts = present(r).map(p => p.id);
  if (parts.length < 2) return 'Ihr braucht mindestens 2 Leute.';
  if (!again) r.round++;
  let kind = r.set.mix === 'mix' ? (r.round % 3 === 0 ? 'vote' : 'guess') : r.set.mix;
  if (parts.length < 3) kind = 'guess';
  if (kind === 'vote') { const list = r.set.mood === 'spicy' ? AB18 : FAMILY; r.q = { kind, text: list[pickIndex(r, r.set.mood, list, x => x)], parts, ans: {} }; }
  // In 18+ kommen beide Sorten, aber zwei von drei Schätzfragen sind wirklich 18+.
  else { const heiss = rnd(3) < 2, lieber = i => (i >= GUESSES.length) === heiss, list = r.set.mood === 'spicy' ? ALLE : GUESSES, [text, answer, unit, pic, hint] = list[pickIndex(r, kind, list, x => x[0], lieber)]; r.q = { kind, text, answer, unit, pic, hint, parts, ans: {} }; }
  r.res = null; r.winner = null; r.phase = 'ask'; r.paused = false; r.ends = Date.now() + r.set.time * 1000;
}
const scale = n => n >= 5 ? [3, 2, 1] : n >= 3 ? [3, 1] : [2];
function resolve(r) {
  const q = r.q, who = q.parts.map(id => find(r, id)).filter(Boolean), pay = scale(who.length), give = {};
  const add = (id, n, why) => { const g = give[id] = give[id] || { id, n: 0, why: [] }; g.n += n; g.why.push(why); };
  who.forEach(p => { give[p.id] = { id: p.id, n: 0, why: [] }; });
  const res = { kind: q.kind, spiel: r.set.spiel, giftBy: [], gifts: {} }, teilen = res.spiel === 'klassisch';
  // Bei Gleichstand teilen sich alle den Platz, der nächste Platz fällt dafür weg (1, 1, 3).
  const place = (list, better) => list.forEach(a => { const k = list.filter(b => better(b, a)).length; if (pay[k]) add(a.id, pay[k], 'Platz ' + (k + 1)); });
  if (q.kind === 'vote') {
    const rows = who.map(p => ({ id: p.id, n: Object.values(q.ans).filter(v => v === p.id).length })), max = Math.max(0, ...rows.map(x => x.n));
    // So viele Schlücke wie Stimmen, bei großen Runden gedeckelt.
    for (const x of rows) if (x.n) add(x.id, Math.min(x.n, MAX_VOTE_SIPS), x.n + (x.n === 1 ? ' Stimme' : ' Stimmen'));
    const top = max ? rows.filter(x => x.n === max).map(x => x.id) : [];
    for (const p of who) if (top.includes(q.ans[p.id])) add(p.id, 1, 'richtig getippt');
    const others = Object.keys(q.ans).filter(id => id !== top[0]);
    if (top.length === 1 && others.length >= 3 && others.every(id => q.ans[id] === top[0])) { res.giftBy = top; res.giftWhy = 'Einstimmig'; }
    Object.assign(res, { rows, max, top });
  } else {
    const d = v => Math.abs(v - q.answer), rows = who.filter(p => p.id in q.ans).map(p => ({ id: p.id, v: q.ans[p.id], d: +d(q.ans[p.id]).toFixed(4) }));
    place(rows, (b, a) => b.d < a.d);
    Object.assign(res, { rows: rows.sort((a, b) => a.d - b.d), answer: q.answer, unit: q.unit });
  }
  // Klassisch: Wer Schlücke verdient hat, verteilt sie an andere, statt selbst zu trinken.
  if (teilen) { res.teilen = {}; for (const p of who) if (give[p.id].n) res.teilen[p.id] = { n: give[p.id].n, an: null }; }
  else for (const p of who) {
    const g = give[p.id];
    if (!g.n && p.dry >= 2 && !p.away) add(p.id, 2, 'Durst-Regel');
    p.sips += g.n; p.dry = g.n ? 0 : p.dry + 1;
  }
  res.give = Object.values(give).sort((a, b) => b.n - a.n);
  r.res = res; r.phase = 'reveal'; r.ends = 0;
}
function toLobby(r) { r.phase = 'lobby'; r.paused = false; r.round = 0; r.q = r.res = r.winner = null; for (const p of r.players) p.sips = p.extra = p.got = p.dry = 0; }
function drop(r, p) {
  for (const c of p.conns) { write(c, { gone: true }); c.end(); }
  r.players = r.players.filter(x => x !== p);
  if (r.q) { r.q.parts = r.q.parts.filter(i => i !== p.id); delete r.q.ans[p.id]; if (r.phase !== 'reveal') for (const i in r.q.ans) if (r.q.ans[i] === p.id) delete r.q.ans[i]; }
  if (r.res && r.res.teilen && r.res.teilen[p.id] && !r.res.teilen[p.id].an) delete r.res.teilen[p.id];
  if (r.res) r.res.giftBy = r.res.giftBy.filter(i => i !== p.id);
  if (r.winner === p.id) r.phase = r.res ? 'reveal' : 'lobby';
  if (r.host === p.id) r.host = null;
  passHost(r);
}
// Host-Wechsel: immer an die Person, die am frühesten beigetreten und noch da ist.
function passHost(r) {
  const h = find(r, r.host); if (h && !h.away) return false;
  const n = r.players.find(p => !p.away) || (h ? null : r.players[0]);
  if (n && n.id !== r.host) { r.host = n.id; return true; }
  if (!r.players.length) r.host = null;
  return false;
}

const HOST = {
  start: r => r.phase === 'lobby' ? ask(r) : 'Läuft schon.',
  next: r => r.paused ? 'Erst weiterspielen.' : r.phase === 'reveal' ? ask(r) : 'Gerade nicht möglich.',
  skip: r => r.phase === 'ask' ? ask(r, true) : 'Gerade nicht möglich.',
  pause: r => {
    if (!['ask', 'count', 'reveal'].includes(r.phase)) return 'Gerade nicht möglich.';
    if (r.paused) { r.paused = false; r.ends = Date.now() + r.left; } else { r.left = Math.max(0, r.ends - Date.now()); r.paused = true; }
  },
  set: (r, v) => {
    if (v && ['standard', 'spicy'].includes(v.mood)) { r.set.mood = v.mood; return; }
    if (v && SPIELE.includes(v.spiel)) { r.set.spiel = v.spiel; return; }
    if (r.phase !== 'lobby' || !v) return 'Nur in der Lobby.';
    if (['mix', 'vote', 'guess'].includes(v.mix)) r.set.mix = v.mix;
    if ([15, 30, 60].includes(v.time)) r.set.time = v.time;
  },
  host: (r, v) => { const p = find(r, v); if (!p || p.away) return 'Die Person ist gerade nicht da.'; r.host = p.id; },
  kick: (r, v) => { const p = find(r, v); if (!p || p.id === r.host) return 'Geht nicht.'; drop(r, p); },
  lobby: r => { toLobby(r); },
  oops: r => { if (r.phase !== 'win') return 'Geht nicht.'; r.winner = null; const e = ask(r); if (e) toLobby(r); },
};
const ANY = {
  ping: () => {},
  drink: (r, v, p) => { p.drink = cleanDrink(v); },
  answer: (r, v, p) => {
    if (r.paused) return 'Gerade ist Pause.';
    if (r.phase !== 'ask') return 'Die Zeit ist um.';
    if (!r.q.parts.includes(p.id)) return 'Du bist ab der nächsten Runde dabei.';
    if (p.id in r.q.ans) return 'Du hast schon geantwortet.';
    if (r.q.kind === 'vote') { if (v === p.id || !r.q.parts.includes(v)) return 'Bitte jemand anderen wählen.'; r.q.ans[p.id] = v; }
    else { if (typeof v !== 'number' || !Number.isFinite(v) || Math.abs(v) > 1e9) return 'Bitte eine Zahl eingeben (höchstens 1 Milliarde).'; r.q.ans[p.id] = v; }
  },
  gift: (r, v, p) => {
    const t = find(r, v);
    if (r.phase !== 'reveal' || !r.res.giftBy.includes(p.id) || r.res.gifts[p.id] || !t || t === p) return 'Geht gerade nicht.';
    r.res.gifts[p.id] = t.id; t.extra++; t.got++;
  },
  verteil: (r, v, p) => {
    const t = r.phase === 'reveal' && r.res.teilen && r.res.teilen[p.id]; if (!t || t.an) return 'Geht gerade nicht.';
    if (r.paused) return 'Gerade ist Pause.';
    const L = Object.entries(v && typeof v === 'object' ? v : {}).filter(([, n]) => n);
    if (!L.length || L.some(([id, n]) => id === p.id || !find(r, id) || !Number.isInteger(n) || n < 1) || L.reduce((s, [, n]) => s + n, 0) !== t.n) return 'Verteil erst alle Schlücke.';
    t.an = Object.fromEntries(L); for (const [id, n] of L) find(r, id).sips += n;
  },
  extra: (r, v, p) => { if (p.extra) p.extra--; },
  empty: (r, v, p) => {
    if (r.res && r.res.spiel === 'klassisch') return 'Bei Klassisch gibt es keinen Sieger.';
    if (r.phase !== 'reveal') return 'Das geht direkt nach einer Auflösung.';
    if (r.paused) return 'Gerade ist Pause.';
    if (p.extra && v !== 'alles') return 'Erst den Extra-Drink austrinken.';
    if (!p.sips) return 'Du hast dir noch keinen Schluck verdient.';
    p.extra = 0; r.winner = p.id; r.phase = 'win';
  },
  leave: (r, v, p) => { drop(r, p); },
};

function tick() {
  const now = Date.now();
  for (const r of rooms.values()) {
    let ch = false;
    for (const p of r.players) {
      if (p.conns.size && now - p.seen < SILENT) p.off = 0; else if (!p.off) p.off = now;
      const a = !!p.off && now - p.off >= AWAY; if (a !== p.away) { p.away = a; ch = true; }
    }
    if (passHost(r)) ch = true;
    if (!r.paused) {
      if (r.phase === 'ask') {
        const wait = r.q.parts.some(id => { const p = find(r, id); return p && !p.away && !(id in r.q.ans); });
        const any = Object.keys(r.q.ans).length;
        if ((!wait && any) || now >= r.ends) { r.phase = 'count'; r.ends = now + COUNTDOWN; ch = true; }
      } else if (r.phase === 'count' && now >= r.ends) { resolve(r); ch = true; }
    }
    if (ch) push(r);
    if (r.players.some(p => p.conns.size)) r.touched = now;
    else if (now - r.touched > 45 * 60000) rooms.delete(r.code);
  }
}

const getRoom = c => rooms.get(String(c || '').toUpperCase());
const fail = (status, error) => ({ status, error });
function enter(b, create) {
  const name = cleanName(b.name); if (!name) return fail(400, 'Gib erst deinen Namen ein.');
  let r;
  if (create) { if (rooms.size >= MAX_ROOMS) return fail(503, 'Gerade laufen zu viele Runden.'); r = newRoom(); if (SPIELE.includes(b.spiel)) r.set.spiel = b.spiel; }
  else { r = getRoom(b.code); if (!r) return fail(404, 'Diese Runde gibt es nicht.'); if (r.players.length >= MAX_PLAYERS) return fail(409, 'Die Runde ist voll.'); }
  const p = addPlayer(r, name, b.drink, b.kennt); push(r); return { status: 200, code: r.code, token: p.token };
}
function act(b) {
  const r = getRoom(b.code), p = r && r.players.find(x => x.token === b.token);
  if (!p) return fail(404, 'Du bist nicht mehr in dieser Runde.');
  p.seen = Date.now();
  const h = Object.hasOwn(HOST, b.a) && HOST[b.a], a = Object.hasOwn(ANY, b.a) && ANY[b.a];
  if (h && p.id !== r.host) return fail(403, 'Das kann nur der Host.');
  if (!h && !a) return fail(400, 'Unbekannt.');
  const err = (h || a)(r, b.v, p); if (err) return fail(409, err);
  if (b.a !== 'ping') push(r);
  return { status: 200, ok: true };
}
function connect(r, p, conn) {
  p.conns.add(conn); p.seen = Date.now(); p.off = 0;
  if (p.away) { p.away = false; passHost(r); push(r); } else write(conn, view(r, p));
}
function disconnect(p, conn) { p.conns.delete(conn); if (!p.conns.size && !p.off) p.off = Date.now(); }
const api = { rooms, getRoom, enter, act, connect, disconnect, tick };
if (node) module.exports = api; else root.SPIEL = api;
})(globalThis, typeof module === 'object' && !!module.exports);
