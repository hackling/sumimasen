// ---------- Storage ----------
const store = {
  get(k, d) { try { const v = localStorage.getItem('sumi:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('sumi:' + k, JSON.stringify(v)); } catch {} },
};

// ---------- Speech ----------
let jaVoice = null;
function pickVoice() {
  try {
    const vs = speechSynthesis.getVoices();
    jaVoice = vs.find(v => v.lang === 'ja-JP' && /kyoko|o-ren|google/i.test(v.name)) || vs.find(v => /^ja/i.test(v.lang)) || null;
  } catch {}
}
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function speak(text) {
  if (!('speechSynthesis' in window)) return;
  const clean = text.replace(/（.*?）/g, '').trim();
  if (!clean) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = 'ja-JP';
    if (jaVoice) u.voice = jaVoice;
    u.rate = state.slow ? 0.6 : 0.95;
    speechSynthesis.speak(u);
  } catch {}
}
function voiceNote() {
  if (!('speechSynthesis' in window)) return '<p class="voice-warn">This browser can\'t play audio. Readings still work.</p>';
  if (!jaVoice && speechSynthesis.getVoices().length) return '<p class="voice-warn">No Japanese voice found. On iPhone: Settings → Accessibility → Spoken Content → Voices → Japanese.</p>';
  return '';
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
  const k = [], r = [];
  if (th) { k.push(K1000[th]); r.push(R1000[th]); }
  if (hu) { k.push(K100[hu]); r.push(R100[hu]); }
  if (te) { k.push((te > 1 ? K1[te] : '') + 'じゅう'); r.push((te > 1 ? R1[te] : '') + 'jū'); }
  if (on) {
    if (yen && on === 4) { k.push('よ'); r.push('yo'); }   // 4円 is "yo-en"
    else { k.push(K1[on]); r.push(R1[on]); }
  }
  return { k, r };
}
function yenReading(n) {
  const man = Math.floor(n / 10000), rest = n % 10000;
  let k = '', r = [];
  if (man) { const m = under10k(man, false); k += m.k.join('') + 'まん'; r.push(m.r.join('') + 'man'); }
  if (rest) { const x = under10k(rest, true); k += x.k.join(''); r.push(...x.r); }
  return { kana: k + 'えん', romaji: r.join(' ') + ' en' };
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
for (const g of SIGNS) for (const [jp, ro, en] of g.items) addCard({ id: 'sign:' + jp, deck: 'signs', kind: 'sign', jp, ro, en });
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
  priceMode: store.get('priceMode', 'read'), price: randPrice(), priceRevealed: false, priceResult: null,
};
if (state.tab === 'practice') state.tab = 'study';

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ICON_PLAY = '<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
const ICON_SHOW = '<svg viewBox="0 0 24 24"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/></svg>';
const playBtn = jp => `<button class="icon-btn" data-speak="${esc(jp)}" aria-label="Play audio">${ICON_PLAY}</button>`;

function lineHTML(l, withActs = true) {
  const [w, jp, ro, en] = l;
  const said = !jp.startsWith('（');
  return `<div class="line ${w}">
    <div class="who">${w === 't' ? 'They say' : 'You say'}</div>
    <div class="txt"><span class="jp">${esc(jp)}</span>${ro ? `<span class="ro">${esc(ro)}</span>` : ''}<span class="en">${esc(en)}</span></div>
    ${withActs && said ? `<div class="acts">
      ${playBtn(jp)}
      ${w === 'y' ? `<button class="icon-btn" data-show="${esc(jp)}" data-en="${esc(en)}" aria-label="Show full screen">${ICON_SHOW}</button>` : ''}
    </div>` : ''}
  </div>`;
}

function exHTML(ex) {
  let out = '', prev = null;
  for (const l of ex.lines) {
    if (prev === 'y' && l[0] === 'y') out += '<div class="or">or</div>';
    else if (prev === 't' && l[0] === 't' && ex.lines[0][0] === 'y') out += '<div class="or">or</div>';
    out += lineHTML(l);
    prev = l[0];
  }
  return `<article class="ex"><div class="ex-title">${esc(ex.title)}</div>${out}${ex.note ? `<div class="note">${esc(ex.note)}</div>` : ''}</article>`;
}

// ---------- Phrases ----------
function renderPhrases() {
  const q = state.query.trim().toLowerCase();
  $('#sub').innerHTML = `
    <div class="chips" role="group" aria-label="Scene">${SCENES.map(s =>
      `<button class="chip" data-scene="${s.id}" aria-pressed="${!q && s.id === state.scene}">${s.name}<span class="jp">${s.jp}</span></button>`).join('')}</div>
    <input type="search" id="q" placeholder="Search all phrases (e.g. bag, bill, toilet)" value="${esc(state.query)}" autocomplete="off">`;
  let exs;
  if (q) {
    exs = SCENES.flatMap(s => s.ex).filter(ex =>
      (ex.title + ' ' + (ex.note || '') + ' ' + ex.lines.map(l => l.join(' ')).join(' ')).toLowerCase().includes(q));
  } else {
    exs = SCENES.find(s => s.id === state.scene).ex;
  }
  $('#view').innerHTML = `<div class="list">${exs.length ? exs.map(exHTML).join('') : '<p class="empty">No phrases match that. Try a simpler word.</p>'}</div>`;
  $('#q').addEventListener('input', e => {
    state.query = e.target.value;
    const pos = e.target.selectionStart;
    renderPhrases();
    const n = $('#q'); n.focus(); try { n.setSelectionRange(pos, pos); } catch {}
  });
}

// ---------- Study ----------
function deckRow(id, name, glyph, desc, st, featured) {
  const pct = st.total ? Math.round(st.learned / st.total * 100) : 0;
  const right = id === 'review'
    ? `<b class="${st.due ? '' : 'zero'}">${st.due}</b>due`
    : `<b class="${st.due + Math.min(st.fresh, NEW_PER_SESSION) ? '' : 'zero'}">${st.due + Math.min(st.fresh, NEW_PER_SESSION)}</b>to study`;
  return `<button class="deck${featured ? ' featured' : ''}" data-deck="${id}">
    <span class="glyph">${glyph}</span>
    <span class="name">${esc(name)}</span>
    <span class="due">${right}</span>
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
function faceFront(c) {
  switch (c.kind) {
    case 'hear': return `<div class="lbl">Staff says · ${esc(c.title)}</div><div class="q-jp">${esc(c.jp)}</div>${playBtn(c.jp)}`;
    case 'say': return `<div class="lbl">How do you say · ${esc(c.title)}</div><div class="q-en">${esc(c.en)}</div>`;
    case 'sign': return `<div class="lbl">What does this mean?</div><div class="q-sign">${esc(c.jp)}</div>`;
    case 'word': return `<div class="lbl">Read this</div><div class="q-jp">${esc(c.jp)}</div>`;
    case 'kana': return `<div class="lbl">Read this</div><div class="q-kana">${esc(c.jp)}</div>`;
  }
}
function faceBack(c) {
  switch (c.kind) {
    case 'hear': return `<div class="a-jp">${esc(c.jp)}</div><div class="a-ro">${esc(c.ro)}</div><div class="a-en">${esc(c.en)}</div>
      ${playBtn(c.jp)}
      ${c.replies.length ? `<div class="lbl" style="margin-top:6px">You can reply</div><div class="replies list" style="width:100%;padding:0;gap:6px">${c.replies.map(r => lineHTML(r, false)).join('<div class="or">or</div>')}</div>` : ''}`;
    case 'say': return `<div class="a-en" style="color:var(--muted);font-size:1rem">${esc(c.en)}</div><div class="a-jp">${esc(c.jp)}</div><div class="a-ro">${esc(c.ro)}</div>${playBtn(c.jp)}`;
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
      <button class="btn good" data-grade="1">Good<small>${c && progress[c.id] && progress[c.id].b >= 1 ? 'later' : '10 min'}</small></button>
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
  const stamps = (v) => { $('#st-good').style.opacity = Math.max(0, v / 90); $('#st-bad').style.opacity = Math.max(0, -v / 90); };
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
function renderPrices() {
  $('#sub').innerHTML = '';
  const n = state.price, rd = yenReading(n);
  let body;
  if (state.priceMode === 'read') {
    body = `<div class="card-face">
      <div class="prompt-lbl">Say this price out loud</div>
      <div class="price">¥${fmt(n)}<small>${fmt(n)}円</small></div>
      ${state.priceRevealed ? `<div class="reveal">
        <span class="jp">${rd.kana}</span><span class="ro">${rd.romaji}</span>
        ${playBtn(n + '円')}
      </div>` : ''}
    </div>
    ${state.priceRevealed ? '<button class="btn primary" data-newprice>Next price</button>' : '<button class="btn primary" data-preveal>Show reading</button>'}`;
  } else {
    body = `<div class="card-face">
      <div class="prompt-lbl">Listen, then type the total</div>
      <button class="btn" data-speak="${n}円" style="flex:none;padding:14px 28px">${ICON_PLAY.replace('<svg', '<svg style="width:22px;height:22px;vertical-align:-5px;fill:none;stroke:currentColor;stroke-width:2"')} Play total</button>
      <form id="pform" style="width:100%;display:flex;gap:8px">
        <input type="text" id="pguess" inputmode="numeric" placeholder="e.g. 1280" autocomplete="off" aria-label="Your answer in yen">
        <button class="btn primary" style="flex:none;padding:10px 18px">Check</button>
      </form>
      ${state.priceResult ? `<div class="reveal">
        <span class="result ${state.priceResult === 'ok' ? 'ok' : 'no'}">${state.priceResult === 'ok' ? 'Correct' : 'Not quite'} · ¥${fmt(n)}</span>
        <span class="jp">${rd.kana}</span><span class="ro">${rd.romaji}</span>
      </div>` : ''}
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
    <p class="tip" style="margin:0">Japanese counts in blocks of 10,000 (<b>万 man</b>), so ¥15,000 is <b>ichi-man go-sen</b>, literally "one man, five thousand".</p>
    <p class="tip" style="margin:0">Watch the sound changes: <b>sanbyaku</b> 300, <b>roppyaku</b> 600, <b>happyaku</b> 800, <b>sanzen</b> 3,000, <b>hassen</b> 8,000. One hundred is just <b>hyaku</b>, one thousand just <b>sen</b>.</p>
    <p class="tip" style="margin:0">Can't follow? Staff will happily show you the till screen, or say <b>書いてください</b> (kaite kudasai, "please write it").</p>
  </div>`;
  const f = $('#pform');
  if (f) f.addEventListener('submit', e => {
    e.preventDefault();
    const g = parseInt($('#pguess').value.replace(/[^\d]/g, ''), 10);
    state.priceResult = g === state.price ? 'ok' : 'no';
    render();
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
  document.getElementById('app').classList.toggle('hide-ro', !state.romaji);
  $('#t-ro').setAttribute('aria-pressed', state.romaji);
  $('#t-slow').setAttribute('aria-pressed', state.slow);
  document.querySelectorAll('nav.tabs button').forEach(b => {
    if (b.dataset.tab === state.tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  });
  ({ phrases: renderPhrases, study: renderStudy, prices: renderPrices, signs: renderSigns })[state.tab]();
}

// ---------- Events ----------
document.addEventListener('click', e => {
  const t = e.target.closest('button, [data-speak]');
  if (!t) return;
  const d = t.dataset;
  if (d.speak !== undefined) { speak(d.speak); return; }
  if (d.show) {
    $('#show-jp').textContent = d.show; $('#show-en').textContent = d.en || '';
    $('#show').hidden = false; return;
  }
  if (d.tab) {
    if (d.tab === 'study' && state.tab === 'study') state.session = null;   // tapping Study again returns to decks
    state.tab = d.tab; store.set('tab', d.tab); window.scrollTo(0, 0); render(); return;
  }
  if (d.scene) { state.scene = d.scene; state.query = ''; store.set('scene', d.scene); window.scrollTo(0, 0); render(); return; }
  if (d.deck) { window.scrollTo(0, 0); startSession(d.deck, false); return; }
  if (d.cram) { startSession(d.cram, true); return; }
  if (d.endsession !== undefined) { state.session = null; render(); return; }
  if (d.grade !== undefined) { gradeCurrent(+d.grade); return; }
  if (d.prmode) { state.priceMode = d.prmode; store.set('priceMode', d.prmode); state.priceResult = null; state.priceRevealed = false; render(); return; }
  if (d.preveal !== undefined) { state.priceRevealed = true; render(); return; }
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
