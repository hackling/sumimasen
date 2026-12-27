// ---------- Storage ----------
const store = {
  get(k, d) { try { const v = localStorage.getItem('sumi:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('sumi:' + k, JSON.stringify(v)); } catch {} },
};

// ---------- Speech ----------
let jaVoice = null;
const hasSpeech = 'speechSynthesis' in window;
function pickVoice() {
  try {
    const vs = speechSynthesis.getVoices();
    jaVoice = vs.find(v => v.lang === 'ja-JP' && /kyoko|o-ren|google/i.test(v.name)) || vs.find(v => /^ja/i.test(v.lang)) || null;
  } catch {}
}
if (hasSpeech) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
const clean = text => text.replace(/（.*?）/g, '').trim();
let seqId = 0;   // bumping this stops any step-by-step playback in progress
function utter(text, done) {
  let finished = false;
  const rate = state.slow ? 0.6 : 0.95;
  const minEnd = Date.now() + (250 + text.length * 110) / rate;   // keep each step on screen long enough to read
  const fin = () => {
    if (finished) return;
    finished = true;
    setTimeout(() => done && done(), Math.max(0, minEnd - Date.now()));
  };
  // fallback timer: some browsers drop onend, and without a voice the visuals still need to advance
  setTimeout(fin, (500 + text.length * 260) / rate);
  if (!hasSpeech) return;
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ja-JP';
    if (jaVoice) u.voice = jaVoice;
    u.rate = rate;
    u.onend = fin;
    speechSynthesis.speak(u);
  } catch {}
}
function speak(text) {
  seqId++;
  const t = clean(text);
  if (!t || !hasSpeech) return;
  try { speechSynthesis.cancel(); } catch {}
  utter(t);
}
// Play items one after another, calling onStep(i) as each starts and onStep(-1) at the end
function playSeq(items, onStep, gap = 120) {
  const id = ++seqId;
  try { hasSpeech && speechSynthesis.cancel(); } catch {}
  let i = 0;
  const next = () => {
    if (id !== seqId) return;
    if (i >= items.length) { onStep(-1); return; }
    const k = i++;
    onStep(k);
    utter(items[k], () => setTimeout(next, gap));
  };
  next();
}
function voiceNote() {
  if (!hasSpeech) return '<p class="voice-warn">This browser can\'t play audio. Readings still work.</p>';
  if (!jaVoice && speechSynthesis.getVoices().length) return '<p class="voice-warn">No Japanese voice found. On iPhone: Settings → Accessibility → Spoken Content → Voices → Japanese.</p>';
  return '';
}
// How a single word should be read aloud on its own
function spoken(tok) {
  if (tok.t === 'p' && tok.jp === 'は') return 'わ';
  if (tok.jp === 'を') return 'お';
  if (tok.jp === 'Suica') return 'スイカ';
  return tok.jp;
}

// ---------- Numbers → Japanese yen ----------
const K1 = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう'];
const R1 = ['', 'ichi', 'ni', 'san', 'yon', 'go', 'roku', 'nana', 'hachi', 'kyū'];
const K100 = ['', 'ひゃく', 'にひゃく', 'さんびゃく', 'よんひゃく', 'ごひゃく', 'ろっぴゃく', 'ななひゃく', 'はっぴゃく', 'きゅうひゃく'];
const R100 = ['', 'hyaku', 'nihyaku', 'sanbyaku', 'yonhyaku', 'gohyaku', 'roppyaku', 'nanahyaku', 'happyaku', 'kyūhyaku'];
const K1000 = ['', 'せん', 'にせん', 'さんぜん', 'よんせん', 'ごせん', 'ろくせん', 'ななせん', 'はっせん', 'きゅうせん'];
const R1000 = ['', 'sen', 'nisen', 'sanzen', 'yonsen', 'gosen', 'rokusen', 'nanasen', 'hassen', 'kyūsen'];
function under10k(n, yen) {
  const th = Math.floor(n / 1000), hu = Math.floor(n / 100) % 10, te = Math.floor(n / 10) % 10, on = n % 10;
  const k = [], r = [], v = [];
  if (th) { k.push(K1000[th]); r.push(R1000[th]); v.push(th * 1000); }
  if (hu) { k.push(K100[hu]); r.push(R100[hu]); v.push(hu * 100); }
  if (te) { k.push((te > 1 ? K1[te] : '') + 'じゅう'); r.push((te > 1 ? R1[te] : '') + 'jū'); v.push(te * 10); }
  if (on) {
    if (yen && on === 4) { k.push('よ'); r.push('yo'); }   // 4円 is "yo-en"
    else { k.push(K1[on]); r.push(R1[on]); }
    v.push(on);
  }
  return { k, r, v };
}
// Each spoken piece of a price, biggest first, ending with えん
function yenChunks(n) {
  const man = Math.floor(n / 10000), rest = n % 10000, out = [];
  if (man) { const m = under10k(man, false); out.push({ kana: m.k.join('') + 'まん', ro: m.r.join('') + 'man', add: man * 10000 }); }
  if (rest) { const x = under10k(rest, true); x.k.forEach((k, i) => out.push({ kana: k, ro: x.r[i], add: x.v[i] })); }
  out.push({ kana: 'えん', ro: 'en', add: 0, yen: true });
  return out;
}
function yenReading(n) {
  const c = yenChunks(n);
  return { kana: c.map(x => x.kana).join(''), romaji: c.map(x => x.ro).join(' ') };
}
function randInt(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
function randPrice() {
  const r = Math.random();
  let n = r < 0.45 ? randInt(98, 990) : r < 0.82 ? randInt(1000, 4980) : randInt(5000, 32000);
  const s = Math.random();
  if (s < 0.6) n = Math.round(n / 10) * 10;
  else if (s < 0.8 && n < 10000) n = Math.floor(n / 100) * 100 + 98;
  return Math.max(n, 10);
}
const fmt = n => n.toLocaleString('en-US');

// ---------- Flashcards ----------
const DECKS = [
  { id: 'hear', name: 'Understand staff', glyph: '聞', desc: 'What you\'ll hear at the counter' },
  { id: 'say', name: 'Say it yourself', glyph: '言', desc: 'English to Japanese' },
  { id: 'signs', name: 'Signs & menus', glyph: '字', desc: 'Kanji you\'ll spot everywhere' },
  { id: 'words', name: 'Katakana menu words', glyph: 'カ', desc: 'Coffee, beer, ramen…' },
  { id: 'cards', name: 'Card shop words', glyph: '札', desc: 'Singles, sealed, condition…' },
  { id: 'hira', name: 'Hiragana', glyph: 'あ', desc: 'The 46 basic characters' },
  { id: 'kata', name: 'Katakana', glyph: 'ア', desc: 'Used for foreign words' },
];
const CARDS = {};
const DECK_CARDS = Object.fromEntries(DECKS.map(d => [d.id, []]));
function addCard(c) {
  if (CARDS[c.id]) return;
  CARDS[c.id] = c; DECK_CARDS[c.deck].push(c.id);
}
for (const s of SCENES) for (const ex of s.ex) ex.lines.forEach((l, li) => {
  const [w, jp, ro, en] = l;
  if (jp.startsWith('（')) return;
  if (w === 't') addCard({ id: 'hear:' + jp, deck: 'hear', kind: 'hear', jp, ro, en, title: ex.title,
    replies: ex.lines.slice(li + 1).filter(x => x[0] === 'y') });
  else addCard({ id: 'say:' + jp, deck: 'say', kind: 'say', jp, ro, en, title: ex.title });
});
for (const g of SIGNS) for (const [jp, ro, en] of g.items) {
  if (g.deck === 'cards') addCard({ id: 'cw:' + jp, deck: 'cards', kind: 'sign', jp, ro, en });
  else addCard({ id: 'sign:' + jp, deck: 'signs', kind: 'sign', jp, ro, en });
}
for (const [jp, ro, en] of CARD_WORDS) addCard({ id: 'cw:' + jp, deck: 'cards', kind: 'word', jp, ro, en });
for (const [jp, ro, en] of KATA_WORDS) addCard({ id: 'word:' + jp, deck: 'words', kind: 'word', jp, ro, en });
HIRAGANA.forEach((ch, i) => addCard({ id: 'hira:' + ch, deck: 'hira', kind: 'kana', jp: ch, ro: KANA_ROMAJI[i] }));
KATAKANA.forEach((ch, i) => addCard({ id: 'kata:' + ch, deck: 'kata', kind: 'kana', jp: ch, ro: KANA_ROMAJI[i] }));

// Spaced repetition: each card sits in a box; higher boxes wait longer before coming back.
const MIN = 60e3, DAY = 864e5;
const INTERVALS = [0, 10 * MIN, DAY, 3 * DAY, 7 * DAY, 16 * DAY, 35 * DAY];
const NEW_PER_SESSION = 10, SESSION_MAX = 30;
const progress = store.get('progress', {});
const isLearned = id => (progress[id]?.b || 0) >= 2;
function deckStats(ids, now = Date.now()) {
  let due = 0, fresh = 0, learned = 0;
  for (const id of ids) {
    const p = progress[id];
    if (!p) fresh++;
    else if (p.due <= now) due++;
    if (isLearned(id)) learned++;
  }
  return { due, fresh, learned, total: ids.length };
}
function allIds() { return DECKS.flatMap(d => DECK_CARDS[d.id]); }
function buildQueue(deckId, cram) {
  const now = Date.now();
  const ids = deckId === 'review' ? allIds() : DECK_CARDS[deckId];
  const due = ids.filter(id => progress[id] && progress[id].due <= now).sort((a, b) => progress[a].due - progress[b].due);
  const fresh = deckId === 'review' ? [] : ids.filter(id => !progress[id]).slice(0, NEW_PER_SESSION);
  let q = [...due.slice(0, SESSION_MAX - fresh.length), ...fresh];
  if (!q.length && cram) {
    q = [...ids].sort((a, b) => (progress[a]?.b || 0) - (progress[b]?.b || 0) || (progress[a]?.due || 0) - (progress[b]?.due || 0)).slice(0, 20);
  }
  // light shuffle so the order isn't identical each time
  for (let i = q.length - 1; i > 0; i--) { const j = Math.max(0, i - 3 + Math.floor(Math.random() * 4)); [q[i], q[j]] = [q[j], q[i]]; }
  return q;
}
function gradeCard(id, g) {
  const p = progress[id] || { b: 0, due: 0 };
  if (g === 0) p.b = 0;
  else p.b = Math.min(p.b + (g === 2 ? 2 : 1), INTERVALS.length - 1);
  p.due = Date.now() + INTERVALS[p.b];
  progress[id] = p;
  store.set('progress', progress);
}

// ---------- App state ----------
const state = {
  tab: store.get('tab', 'phrases'),
  scene: store.get('scene', 'restaurant'),
  query: '',
  romaji: store.get('romaji', true),
  slow: store.get('slow', false),
  session: null,
  build: store.get('build', { pid: 'give', fills: {}, slot: 'a' }),
  priceMode: store.get('priceMode', 'read'), price: randPrice(), priceRevealed: false, priceResult: null,
};
if (!['phrases', 'build', 'study', 'prices', 'signs'].includes(state.tab)) state.tab = 'study';
if (!SCENES.some(s => s.id === state.scene)) state.scene = 'restaurant';

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ICON_PLAY = '<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
const ICON_SHOW = '<svg viewBox="0 0 24 24"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/></svg>';
const playBtn = jp => `<button class="icon-btn" data-speak="${esc(jp)}" aria-label="Play audio">${ICON_PLAY}</button>`;
const showBtn = (jp, en) => `<button class="icon-btn" data-show="${esc(jp)}" data-en="${esc(en)}" aria-label="Show full screen">${ICON_SHOW}</button>`;

// Word tiles for a list of tokens. Each tile plays its word when tapped.
function tilesHTML(toks) {
  return toks.map((t, i) => t.t === 'slot'
    ? `<button class="tok slot${state.build.slot === t.slot ? ' active' : ''}" data-slot="${t.slot}" data-i="${i}"><b>${esc(t.jp)}</b><i>${esc(t.ro)}</i><em>${esc(t.en)}</em></button>`
    : `<button class="tok ${t.t}" data-speak="${esc(spoken(t))}" data-i="${i}"><b>${esc(t.jp)}</b><i>${esc(t.ro)}</i><em>${esc(t.en)}</em></button>`).join('');
}
function notesHTML(toks) {
  const seen = new Set();
  const notes = toks.filter(t => GRAMMAR_NOTES[t.jp] && !seen.has(t.jp) && seen.add(t.jp)).map(t => `<li>${esc(GRAMMAR_NOTES[t.jp])}</li>`);
  return notes.length ? `<ul class="gnotes">${notes.join('')}</ul>` : '';
}
function breakdownHTML(jp) {
  const toks = tokenize(jp);
  return `<div class="bd" data-words="${esc(JSON.stringify(toks.map(spoken)))}">${tilesHTML(toks)}</div>
    ${notesHTML(toks)}
    <div><button class="mini-btn" data-wbw>${ICON_PLAY} Word by word</button></div>`;
}
// Step through the tiles in a .bd, highlighting each word as it's spoken
function wordByWord(bd) {
  const words = JSON.parse(bd.dataset.words || '[]');
  const tiles = [...bd.querySelectorAll('.tok')];
  playSeq(words, k => tiles.forEach((t, i) => t.classList.toggle('on', i === k)));
}

// ---------- Phrases ----------
function msgHTML(l) {
  const [w, jp, ro, en] = l;
  const av = `<div class="av" aria-hidden="true">${w === 't' ? '店' : '私'}</div>`;
  if (jp.startsWith('（')) {
    return `<div class="msg ${w}">${av}<div class="bubble"><div class="say stage"><span class="jp">${esc(jp.replace(/[（）]/g, ''))}</span><span class="en">${esc(en)}</span></div></div></div>`;
  }
  return `<div class="msg ${w}">${av}<div class="bubble">
    <button class="say" data-bd="${esc(jp)}" aria-expanded="false">
      <span class="jp">${esc(jp)}</span>${ro ? `<span class="ro">${esc(ro)}</span>` : ''}<span class="en">${esc(en)}</span>
      <span class="more">Tap to see each word</span>
    </button>
    <div class="bdwrap" hidden></div>
    <div class="acts">${playBtn(jp)}${w === 'y' ? showBtn(jp, en) : ''}</div>
  </div></div>`;
}
function exHTML(ex) {
  const youStart = ex.lines[0][0] === 'y';
  let out = '', prev = null;
  for (const l of ex.lines) {
    if (prev === l[0] && (l[0] === 'y' || youStart)) out += '<div class="or">or</div>';
    out += msgHTML(l);
    prev = l[0];
  }
  return `<article class="ex">
    <div class="ex-head"><span class="ex-title">${esc(ex.title)}</span><span class="tag ${youStart ? 'you' : 'they'}">${youStart ? 'You start' : 'They start'}</span></div>
    ${out}${ex.note ? `<div class="note">${esc(ex.note)}</div>` : ''}
  </article>`;
}
function renderPhrases() {
  const q = state.query.trim().toLowerCase();
  $('#sub').innerHTML = `
    <div class="chips" role="group" aria-label="Scene">${SCENES.map(s =>
      `<button class="chip" data-scene="${s.id}" aria-pressed="${!q && s.id === state.scene}">${s.name}<span class="jp">${s.jp}</span></button>`).join('')}</div>
    <input type="search" id="q" placeholder="Search all phrases (e.g. bag, bill, foil)" value="${esc(state.query)}" autocomplete="off">`;
  const exs = q
    ? SCENES.flatMap(s => s.ex).filter(ex => (ex.title + ' ' + (ex.note || '') + ' ' + ex.lines.map(l => l.join(' ')).join(' ')).toLowerCase().includes(q))
    : SCENES.find(s => s.id === state.scene).ex;
  $('#view').innerHTML = `
    <p class="hint-top">Tap a line to see what each word means.</p>
    <div class="list">${exs.length ? exs.map(exHTML).join('') : '<p class="empty">No phrases match that. Try a simpler word.</p>'}</div>`;
  $('#q').addEventListener('input', e => {
    state.query = e.target.value;
    const pos = e.target.selectionStart;
    renderPhrases();
    const n = $('#q'); n.focus(); try { n.setSelectionRange(pos, pos); } catch {}
  });
}
function toggleBreakdown(btn) {
  const wrap = btn.parentElement.querySelector('.bdwrap');
  const open = btn.getAttribute('aria-expanded') !== 'true';
  btn.setAttribute('aria-expanded', open);
  btn.querySelector('.more').textContent = open ? 'Hide words' : 'Tap to see each word';
  if (open && !wrap.innerHTML) wrap.innerHTML = breakdownHTML(btn.dataset.bd);
  wrap.hidden = !open;
}

// ---------- Build ----------
const CAT_LABELS = { food: 'Food & drink', ingredient: 'Ingredients', item: 'Konbini & shop', card: 'Card shop', place: 'Places',
  method: 'How / which way', verb: 'Actions', count: 'How many', desc: 'Descriptions' };
function buildFill(p) {
  const f = state.build.fills[p.id] || (state.build.fills[p.id] = {});
  for (const part of p.parts) if (typeof part !== 'string' && !f[part.slot]) f[part.slot] = SLOT_WORDS[part.from[0]][0];
  return f;
}
function buildSentence(p) {
  const f = buildFill(p);
  const toks = p.parts.map(part => {
    if (typeof part === 'string') { const [ro, en, t] = GLOSS[part]; return { jp: part, ro, en, t }; }
    const [jp, ro, en] = f[part.slot];
    return { jp, ro, en, t: 'slot', slot: part.slot };
  });
  const q = p.parts[p.parts.length - 1] === 'か';
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  return {
    toks,
    jp: toks.map(t => t.jp).join('') + (q ? '？' : ''),
    ro: cap(toks.map(t => t.ro).join(' ')) + (q ? '?' : ''),
    en: cap(p.en.replace(/\{(\w)\}/g, (_, k) => f[k][2])),
  };
}
function renderBuild() {
  const p = PATTERNS.find(x => x.id === state.build.pid) || PATTERNS[0];
  const slots = p.parts.filter(x => typeof x !== 'string');
  if (!slots.some(s => s.slot === state.build.slot)) state.build.slot = slots[0].slot;
  const active = slots.find(s => s.slot === state.build.slot);
  const s = buildSentence(p);
  const current = buildFill(p)[active.slot];
  $('#sub').innerHTML = `<div class="chips" role="group" aria-label="Sentence pattern">${PATTERNS.map(x =>
    `<button class="chip" data-pattern="${x.id}" aria-pressed="${x.id === p.id}"><span class="jp" style="margin:0;opacity:1;font-size:.9rem">${esc(x.parts.map(q => typeof q === 'string' ? q : '＿').join(''))}</span></button>`).join('')}</div>`;
  $('#view').innerHTML = `<div class="panel built">
      <div class="prompt-lbl">Tap the orange blank, then pick a word below</div>
      <div class="bd" data-words="${esc(JSON.stringify(s.toks.map(spoken)))}">${tilesHTML(s.toks)}</div>
      <div class="built-row">
        <div class="grow"><span class="built-jp">${esc(s.jp)}</span><span class="built-ro ro">${esc(s.ro)}</span><span class="built-en">${esc(s.en)}</span></div>
        ${playBtn(s.jp)}${showBtn(s.jp, s.en)}
      </div>
      <div><button class="mini-btn" data-wbw>${ICON_PLAY} Word by word</button></div>
      <p class="tip">${esc(p.note)}</p>
      ${notesHTML(s.toks)}
    </div>
    <div class="picker">
      ${active.from.map(cat => `<h3>${CAT_LABELS[cat]}</h3><div class="words">${SLOT_WORDS[cat].map((w, i) =>
        `<button class="word" data-pick="${cat}:${i}" aria-pressed="${w[0] === current[0] && w[2] === current[2]}"><b>${esc(w[0])}</b><span>${esc(w[2])}</span></button>`).join('')}</div>`).join('')}
    </div>`;
}

// ---------- Study ----------
function deckRow(id, name, glyph, desc, st, featured) {
  const pct = st.total ? Math.round(st.learned / st.total * 100) : 0;
  const n = id === 'review' ? st.due : st.due + Math.min(st.fresh, NEW_PER_SESSION);
  return `<button class="deck${featured ? ' featured' : ''}" data-deck="${id}">
    <span class="glyph">${glyph}</span>
    <span class="name">${esc(name)}</span>
    <span class="due"><b class="${n ? '' : 'zero'}">${n}</b>${id === 'review' ? 'due' : 'to study'}</span>
    <span class="desc">${esc(desc)} · ${st.learned}/${st.total} learned</span>
    <span class="bar"><i style="width:${pct}%"></i></span>
  </button>`;
}
function offlineStatus() {
  if (!('serviceWorker' in navigator)) return '<p class="offline">Offline mode isn\'t supported in this browser.</p>';
  return navigator.serviceWorker.controller
    ? '<p class="offline ok">Saved for offline use. You can open this with no signal.</p>'
    : '<p class="offline">Saving an offline copy… reopen the app once to be sure.</p>';
}
function renderStudyHome() {
  $('#sub').innerHTML = '';
  const all = deckStats(allIds());
  const review = all.due
    ? deckRow('review', 'Review everything due', '復', 'Cards from all decks', all, true)
    : Object.keys(progress).length
      ? deckRow('review', 'All caught up', '済', 'Nothing due right now. Start a deck below', all, true)
      : deckRow('review', 'Start studying', '始', 'Pick a deck below. Cards due for review collect here', all, true);
  $('#view').innerHTML = `<div class="decks">${review}</div>
    <div class="section-lbl">Decks</div>
    <div class="decks">${DECKS.map(d => deckRow(d.id, d.name, d.glyph, d.desc, deckStats(DECK_CARDS[d.id]))).join('')}</div>
    <p class="tip" style="margin-top:16px">Tap a card to flip it. Then swipe right if you knew it, left if you didn't. Cards you know come back after longer and longer gaps; up to ${NEW_PER_SESSION} new cards are added per session.</p>
    ${offlineStatus()}`;
}
function startSession(deckId, cram) {
  const queue = buildQueue(deckId, cram);
  const deck = DECKS.find(d => d.id === deckId);
  state.session = { deckId, name: deck ? deck.name : 'Review', queue, i: 0, flipped: false, stats: [0, 0, 0], cram: !!cram };
  render();
}
const cardTiles = jp => `<div class="bd">${tilesHTML(tokenize(jp))}</div>`;
function faceFront(c) {
  switch (c.kind) {
    case 'hear': return `<div class="lbl">Staff says · ${esc(c.title)}</div><div class="q-jp">${esc(c.jp)}</div><div class="q-ro ro">${esc(c.ro)}</div>${playBtn(c.jp)}`;
    case 'say': return `<div class="lbl">How do you say · ${esc(c.title)}</div><div class="q-en">${esc(c.en)}</div>`;
    case 'sign': return `<div class="lbl">What does this mean?</div><div class="q-sign">${esc(c.jp)}</div>`;
    case 'word': return `<div class="lbl">Read this</div><div class="q-jp">${esc(c.jp)}</div>`;
    case 'kana': return `<div class="lbl">Read this</div><div class="q-kana">${esc(c.jp)}</div>`;
  }
}
function faceBack(c) {
  switch (c.kind) {
    case 'hear': return `<div class="a-en">${esc(c.en)}</div>${cardTiles(c.jp)}${playBtn(c.jp)}
      ${c.replies.length ? `<div class="lbl" style="margin-top:6px">You can reply</div><div class="replies">${c.replies.map(r => `<div class="reply"><span class="jp">${esc(r[1])}</span> <span class="ro">${esc(r[2])}</span><br><span class="en">${esc(r[3])}</span></div>`).join('')}</div>` : ''}`;
    case 'say': return `<div class="a-en" style="color:var(--muted);font-size:1rem">${esc(c.en)}</div><div class="a-jp">${esc(c.jp)}</div><div class="a-ro">${esc(c.ro)}</div>${cardTiles(c.jp)}${playBtn(c.jp)}`;
    case 'sign': return `<div class="q-sign" style="font-size:2.4rem">${esc(c.jp)}</div><div class="a-ro">${esc(c.ro)}</div><div class="a-en">${esc(c.en)}</div>${playBtn(c.jp)}`;
    case 'word': return `<div class="a-jp">${esc(c.jp)}</div><div class="a-ro">${esc(c.ro)}</div><div class="a-en">${esc(c.en)}</div>${playBtn(c.jp)}`;
    case 'kana': return `<div class="q-kana" style="font-size:3rem">${esc(c.jp)}</div><div class="a-big">${esc(c.ro)}</div>${playBtn(c.jp)}`;
  }
}
function renderSession() {
  const s = state.session;
  $('#sub').innerHTML = '';
  if (s.i >= s.queue.length) {
    const [again, good, easy] = s.stats;
    const reviewed = again + good + easy;
    const left = s.deckId === 'review' ? deckStats(allIds()) : deckStats(DECK_CARDS[s.deckId]);
    const more = left.due + left.fresh;
    $('#view').innerHTML = `<div class="done">
      <div class="k">${reviewed ? '済' : '空'}</div>
      <h2>${reviewed ? 'Session done' : 'Nothing to study here right now'}</h2>
      <p>${reviewed ? `${reviewed} reviews · ${good + easy} known · ${again} to practise again.` : 'Everything in this deck is scheduled for later.'} ${left.learned}/${left.total} cards learned in this deck.</p>
      <div class="btn-row">
        <button class="btn" data-endsession>Back to decks</button>
        ${more ? `<button class="btn primary" data-deck="${s.deckId}">Keep going</button>` : `<button class="btn primary" data-cram="${s.deckId}">Practise anyway</button>`}
      </div>
    </div>`;
    return;
  }
  const c = CARDS[s.queue[s.i]];
  const pct = Math.round(s.i / s.queue.length * 100);
  $('#view').innerHTML = `<div class="session">
    <div class="session-top">
      <button class="back-btn" data-endsession aria-label="Back to decks">← Decks</button>
      <span class="title">${esc(s.name)}${s.cram ? ' · practice' : ''}</span>
      <span>${s.i + 1} / ${s.queue.length}</span>
    </div>
    <div class="progress"><i style="width:${pct}%"></i></div>
    <div class="swipe" id="swipe">
      <div class="stamp bad" id="st-bad">AGAIN</div>
      <div class="stamp good" id="st-good">KNEW IT</div>
      <div class="flip${s.flipped ? ' flipped' : ''}" id="flip" role="button" tabindex="0" aria-label="Flip card">
        <div class="flip-inner">
          <div class="face front">${faceFront(c)}<div class="tap">Tap to flip</div></div>
          <div class="face back">${faceBack(c)}</div>
        </div>
      </div>
    </div>
    <div class="grades" id="grades" ${s.flipped ? '' : 'hidden'}>
      <button class="btn bad" data-grade="0">Again<small>soon</small></button>
      <button class="btn good" data-grade="1">Good<small>${progress[c.id] && progress[c.id].b >= 1 ? 'later' : '10 min'}</small></button>
      <button class="btn easy" data-grade="2">Easy<small>days</small></button>
    </div>
    <div class="hint-row" id="flip-hint" ${s.flipped ? 'hidden' : ''}>Say the answer in your head, then flip</div>
    ${voiceNote()}
  </div>`;
  if (!s.flipped && c.kind === 'hear') speak(c.jp);
  bindSwipe();
}
function flipCard() {
  const s = state.session;
  if (!s || s.flipped) return;
  s.flipped = true;
  $('#flip').classList.add('flipped');
  $('#grades').hidden = false; $('#flip-hint').hidden = true;
  const c = CARDS[s.queue[s.i]];
  if (c.kind !== 'hear') speak(c.jp);
}
function gradeCurrent(g) {
  const s = state.session;
  if (!s || !s.flipped) return;
  const id = s.queue[s.i];
  gradeCard(id, g);
  s.stats[g]++;
  if (g === 0) s.queue.splice(Math.min(s.i + 4, s.queue.length), 0, id);   // see it again this session
  s.i++; s.flipped = false;
  render();
}
function bindSwipe() {
  const el = $('#swipe');
  if (!el) return;
  let x0 = null, y0 = 0, dx = 0, dragging = false, pid = null;
  const stamps = v => { $('#st-good').style.opacity = Math.max(0, v / 90); $('#st-bad').style.opacity = Math.max(0, -v / 90); };
  el.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
    x0 = e.clientX; y0 = e.clientY; dx = 0; dragging = false; pid = e.pointerId;
  });
  el.addEventListener('pointermove', e => {
    if (x0 === null || e.pointerId !== pid || !state.session.flipped) return;
    dx = e.clientX - x0;
    if (!dragging && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(e.clientY - y0)) { dragging = true; el.classList.add('dragging'); try { el.setPointerCapture(pid); } catch {} }
    if (dragging) { el.style.transform = `translateX(${dx}px) rotate(${dx / 25}deg)`; stamps(dx); }
  });
  const end = e => {
    if (x0 === null || e.pointerId !== pid) return;
    x0 = null;
    el.classList.remove('dragging');
    if (!dragging) {
      if (e.type === 'pointerup' && !e.target.closest('button')) flipCard();
      return;
    }
    if (Math.abs(dx) > 90) {
      const g = dx > 0 ? 1 : 0;
      el.style.transform = `translateX(${dx > 0 ? 120 : -120}%) rotate(${dx > 0 ? 12 : -12}deg)`;
      setTimeout(() => gradeCurrent(g), 180);
    } else { el.style.transform = ''; stamps(0); }
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
}
function renderStudy() { state.session ? renderSession() : renderStudyHome(); }

// ---------- Prices ----------
// The price builds up piece by piece as each part is spoken: 900 → 980 → 983 → えん
function priceStageHTML(n) {
  const chunks = yenChunks(n);
  return `<div class="stage" id="stage">
    <div class="stage-num" id="stage-num">¥${fmt(n)}</div>
    <div class="pieces">${chunks.map((c, i) => `<div class="piece" data-i="${i}">
      <span class="pv">${c.yen ? '円' : fmt(c.add)}</span><span class="pk">${c.kana}</span><span class="pr">${c.ro}</span></div>`).join('')}</div>
    <div class="btn-row">
      <button class="btn" data-steps>${ICON_PLAY} Piece by piece</button>
      <button class="btn" data-speak="${n}円">${ICON_PLAY} Normal speed</button>
    </div>
  </div>`;
}
function runPriceSteps() {
  const n = state.price, chunks = yenChunks(n);
  const num = $('#stage-num'), pieces = [...document.querySelectorAll('#stage .piece')];
  if (!num) return;
  let prev = '';
  const show = k => {
    const upto = k === -1 ? chunks.length - 1 : k;
    const total = chunks.slice(0, upto + 1).reduce((a, c) => a + c.add, 0);
    const str = fmt(total);
    // highlight digits that changed since the last step
    num.innerHTML = '¥' + [...str].map((ch, i) => `<span class="${prev[i] !== ch && k !== -1 ? 'new' : ''}">${ch}</span>`).join('')
      + (chunks[upto].yen ? `<span class="${k !== -1 ? 'new' : ''}"> 円</span>` : '');
    prev = str;
    pieces.forEach((p, i) => { p.classList.toggle('on', i === k); p.classList.toggle('past', i < upto || k === -1); p.classList.toggle('todo', i > upto); });
  };
  num.innerHTML = '¥';
  pieces.forEach(p => { p.classList.remove('on', 'past'); p.classList.add('todo'); });
  playSeq(chunks.map(c => c.kana), show, 180);
}
function renderPrices() {
  $('#sub').innerHTML = '';
  const n = state.price;
  let body;
  if (state.priceMode === 'read') {
    body = `<div class="card-face">
      <div class="prompt-lbl">Say this price out loud</div>
      <div class="price">¥${fmt(n)}</div>
      ${state.priceRevealed ? priceStageHTML(n) : ''}
    </div>
    ${state.priceRevealed ? '<button class="btn primary" data-newprice>Next price</button>' : '<button class="btn primary" data-preveal>Show me how it\'s said</button>'}`;
  } else {
    body = `<div class="card-face">
      <div class="prompt-lbl">Listen, then type the total</div>
      <button class="btn" data-speak="${n}円" style="flex:none;padding:14px 28px">${ICON_PLAY} Play total</button>
      <form id="pform" style="width:100%;display:flex;gap:8px">
        <input type="text" id="pguess" inputmode="numeric" placeholder="e.g. 1280" autocomplete="off" aria-label="Your answer in yen">
        <button class="btn primary" style="flex:none;padding:10px 18px">Check</button>
      </form>
      ${state.priceResult ? `<div class="result ${state.priceResult === 'ok' ? 'ok' : 'no'}">${state.priceResult === 'ok' ? 'Correct' : 'Not quite'}</div>${priceStageHTML(n)}` : ''}
    </div>
    ${state.priceResult ? '<button class="btn primary" data-newprice>Next price</button>' : ''}`;
  }
  $('#view').innerHTML = `<div class="panel">
    <div class="seg" role="group" aria-label="Price mode">
      <button data-prmode="read" aria-pressed="${state.priceMode === 'read'}">Read it</button>
      <button data-prmode="listen" aria-pressed="${state.priceMode === 'listen'}">Hear it</button>
    </div>
    ${body}
    ${voiceNote()}
  </div>
  <div class="panel" style="margin-top:14px">
    <p class="tip">Prices are said biggest piece first, exactly as written: 983 is <b>kyūhyaku · hachijū · san · en</b> (900 · 80 · 3 · yen).</p>
    <p class="tip">Japanese counts in blocks of 10,000 (<b>万 man</b>), so ¥15,000 is <b>ichiman gosen</b>, literally "one man, five thousand".</p>
    <p class="tip">Watch the sound changes: <b>sanbyaku</b> 300, <b>roppyaku</b> 600, <b>happyaku</b> 800, <b>sanzen</b> 3,000, <b>hassen</b> 8,000. One hundred is just <b>hyaku</b>, one thousand just <b>sen</b>.</p>
    <p class="tip">Can't follow? Staff will happily show you the till screen, or say <b>書いてください</b> (kaite kudasai, "please write it").</p>
  </div>`;
  const f = $('#pform');
  if (f) f.addEventListener('submit', e => {
    e.preventDefault();
    const g = parseInt($('#pguess').value.replace(/[^\d]/g, ''), 10);
    state.priceResult = g === state.price ? 'ok' : 'no';
    render();
    runPriceSteps();
  });
}

// ---------- Signs ----------
function renderSigns() {
  $('#sub').innerHTML = '';
  $('#view').innerHTML = SIGNS.map(g => `<section class="sign-group"><h2>${esc(g.group)}</h2><div class="signs">${
    g.items.map(([k, ro, en]) => `<button class="sign" data-speak="${esc(k)}"><span class="k">${esc(k)}</span><span class="ro">${esc(ro)}</span><span class="en">${esc(en)}</span></button>`).join('')
  }</div></section>`).join('') + `<p class="tip" style="margin-top:18px">Tap a sign to hear it.</p>`;
}

function render() {
  seqId++;
  document.getElementById('app').classList.toggle('hide-ro', !state.romaji);
  $('#t-ro').setAttribute('aria-pressed', state.romaji);
  $('#t-slow').setAttribute('aria-pressed', state.slow);
  document.querySelectorAll('nav.tabs button').forEach(b => {
    if (b.dataset.tab === state.tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  });
  ({ phrases: renderPhrases, build: renderBuild, study: renderStudy, prices: renderPrices, signs: renderSigns })[state.tab]();
  $('#subwrap').hidden = !$('#sub').innerHTML.trim();
}

// ---------- Events ----------
document.addEventListener('click', e => {
  const t = e.target.closest('button, [data-speak]');
  if (!t) return;
  const d = t.dataset;
  if (d.speak !== undefined) { speak(d.speak); return; }
  if (d.bd !== undefined) { toggleBreakdown(t); return; }
  if (d.wbw !== undefined) { const bd = t.closest('.bdwrap, .built').querySelector('.bd'); wordByWord(bd); return; }
  if (d.steps !== undefined) { runPriceSteps(); return; }
  if (d.show) {
    $('#show-jp').textContent = d.show; $('#show-en').textContent = d.en || '';
    $('#show').hidden = false; return;
  }
  if (d.tab) {
    if (d.tab === 'study' && state.tab === 'study') state.session = null;   // tapping Study again returns to decks
    state.tab = d.tab; store.set('tab', d.tab); window.scrollTo(0, 0); render(); return;
  }
  if (d.scene) { state.scene = d.scene; state.query = ''; store.set('scene', d.scene); window.scrollTo(0, 0); render(); return; }
  if (d.pattern) { state.build.pid = d.pattern; state.build.slot = 'a'; store.set('build', state.build); render(); return; }
  if (d.slot) { state.build.slot = d.slot; store.set('build', state.build); render(); return; }
  if (d.pick) {
    const [cat, i] = d.pick.split(':');
    const p = PATTERNS.find(x => x.id === state.build.pid);
    buildFill(p)[state.build.slot] = SLOT_WORDS[cat][+i];
    store.set('build', state.build); render();
    speak(buildSentence(p).jp);
    return;
  }
  if (d.deck) { window.scrollTo(0, 0); startSession(d.deck, false); return; }
  if (d.cram) { startSession(d.cram, true); return; }
  if (d.endsession !== undefined) { state.session = null; render(); return; }
  if (d.grade !== undefined) { gradeCurrent(+d.grade); return; }
  if (d.prmode) { state.priceMode = d.prmode; store.set('priceMode', d.prmode); state.priceResult = null; state.priceRevealed = false; render(); return; }
  if (d.preveal !== undefined) { state.priceRevealed = true; render(); runPriceSteps(); return; }
  if (d.newprice !== undefined) {
    state.price = randPrice(); state.priceRevealed = false; state.priceResult = null; render();
    if (state.priceMode === 'listen') { speak(state.price + '円'); const g = $('#pguess'); if (g) g.focus(); }
    return;
  }
});
document.addEventListener('keydown', e => {
  if (!state.session || state.tab !== 'study' || e.target.closest('input, button')) return;
  if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flipCard(); }
  else if (e.key === '1' || e.key === 'ArrowLeft') gradeCurrent(0);
  else if (e.key === '2' || e.key === 'ArrowRight') gradeCurrent(1);
  else if (e.key === '3') gradeCurrent(2);
});
$('#show').addEventListener('click', () => { $('#show').hidden = true; });
$('#t-ro').addEventListener('click', () => { state.romaji = !state.romaji; store.set('romaji', state.romaji); render(); });
$('#t-slow').addEventListener('click', () => { state.slow = !state.slow; store.set('slow', state.slow); render(); });

// ---------- Offline ----------
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (state.tab === 'study' && !state.session) render(); });
}
try { navigator.storage?.persist?.(); } catch {}

render();
