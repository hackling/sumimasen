// Word glossary used to break phrases into parts: jp → [romaji, meaning, type]
// Types: p particle, e ending / grammar, x set phrase, h honorific prefix, n noun, v verb, a adjective/adverb, q question word, c number/counter
const GLOSS = {
  // particles
  'は': ['wa', 'topic: "as for…"', 'p'], 'を': ['o', 'object marker', 'p'], 'が': ['ga', 'subject marker', 'p'],
  'で': ['de', 'by / with / at', 'p'], 'に': ['ni', 'to / at / into', 'p'], 'の': ['no', '\'s / of / one', 'p'],
  'か': ['ka', 'question marker', 'p'], 'も': ['mo', 'also / even', 'p'], 'まで': ['made', 'up to / until', 'p'],
  'でも': ['demo', 'even / is … OK', 'p'], 'だけ': ['dake', 'only / just', 'p'], 'のみ': ['nomi', 'only', 'p'],

  // endings and grammar words
  'です': ['desu', 'is / am (polite)', 'e'], 'ます': ['masu', 'polite verb ending', 'e'], 'ください': ['kudasai', 'please (give / do)', 'e'],
  'になります': ['ni narimasu', 'will be (polite)', 'e'], 'あります': ['arimasu', 'there is / have', 'v'], 'ない': ['nai', 'there isn\'t', 'v'],
  'します': ['shimasu', 'do / will go with', 'v'], 'して': ['shite', 'do (and…)', 'v'], 'しても': ['shitemo', 'if (I) do', 'v'],
  'しています': ['shite imasu', 'have done / am doing', 'v'], 'していません': ['shite imasen', 'haven\'t done', 'v'],
  'されています': ['sarete imasu', 'have done (respectful)', 'v'], 'しないで': ['shinaide', 'don\'t make / do', 'v'],
  'できます': ['dekimasu', 'can do', 'v'], 'いい': ['ii', 'good / OK', 'a'], 'よろしい': ['yoroshii', 'all right (polite)', 'a'],

  // set phrases
  'すみません': ['sumimasen', 'excuse me / sorry', 'x'], 'ありがとう': ['arigatō', 'thank you', 'x'],
  'ございます': ['gozaimasu', '(extra polite)', 'e'], 'ございました': ['gozaimashita', '(extra polite, past)', 'e'],
  'どうも': ['dōmo', 'thanks', 'x'], 'はい': ['hai', 'yes', 'x'], 'いいえ': ['iie', 'no', 'x'],
  'お願いします': ['onegai shimasu', 'please (lit. "I request")', 'x'], 'どうぞ': ['dōzo', 'here you go / go ahead', 'x'],
  'いらっしゃいませ': ['irasshaimase', 'welcome (to customers)', 'x'], 'ただいま': ['tadaima', 'right away', 'x'],
  'いただきます': ['itadakimasu', 'said before eating', 'x'], 'ごちそうさまでした': ['gochisōsama deshita', 'thanks for the meal', 'x'],
  'かしこまりました': ['kashikomarimashita', 'certainly (staff)', 'x'],

  // honorific prefixes
  'お': ['o', 'polite prefix', 'h'], 'ご': ['go', 'polite prefix', 'h'], '様': ['sama', 'honorific (for customers)', 'h'],

  // question words, pointing words
  'どこ': ['doko', 'where', 'q'], '何': ['nan', 'what / how many', 'q'], '何か': ['nanika', 'something', 'q'],
  'いくら': ['ikura', 'how much', 'q'], 'いかが': ['ikaga', 'how about (polite)', 'q'], 'どう': ['dō', 'how', 'q'],
  'これ': ['kore', 'this (thing)', 'n'], 'この': ['kono', 'this …', 'n'], 'こちら': ['kochira', 'this one / this way', 'n'],
  'あちら': ['achira', 'over there', 'n'],

  // verbs
  '分かりません': ['wakarimasen', 'don\'t understand', 'v'], '話せます': ['hanasemasu', 'can speak', 'v'],
  '行って': ['itte', 'go (and…)', 'v'], 'お待ち': ['omachi', 'wait (polite)', 'v'], '温めます': ['atatamemasu', 'heat up', 'v'],
  '温めて': ['atatamete', 'heat (it)', 'v'], '付けします': ['tsuke shimasu', 'add / include (humble)', 'v'],
  '預かりします': ['azukari shimasu', '(I\'m) taking (your money)', 'v'], '押して': ['oshite', 'press', 'v'],
  '食べられません': ['taberaremasen', 'can\'t eat', 'v'], '見ている': ['mite iru', 'looking', 'v'], '考えます': ['kangaemasu', 'think', 'v'],
  '使えます': ['tsukaemasu', 'can use', 'v'], '払えます': ['haraemasu', 'can pay', 'v'], '空いています': ['aite imasu', 'are free / vacant', 'v'],
  '差し込んで': ['sashikonde', 'insert', 'v'], '見せて': ['misete', 'show (me)', 'v'],

  // adjectives, adverbs
  '大丈夫': ['daijōbu', 'fine / OK', 'a'], 'もう一度': ['mō ichido', 'once more', 'a'], 'ゆっくり': ['yukkuri', 'slowly', 'a'],
  '少し': ['sukoshi', 'a little', 'a'], '少々': ['shōshō', 'a moment (polite)', 'a'], 'まっすぐ': ['massugu', 'straight ahead', 'a'],
  'まだ': ['mada', 'not yet / still', 'a'], 'おいしい': ['oishii', 'delicious', 'a'], '大きい': ['ōkii', 'big', 'a'],
  '小さい': ['chiisai', 'small', 'a'], 'ちょっと': ['chotto', 'a bit', 'a'], '辛く': ['karaku', 'spicy (-ly)', 'a'],
  '辛い': ['karai', 'spicy', 'a'],

  // numbers, counters, prices
  '一人': ['hitori', 'one person', 'c'], '二人': ['futari', 'two people', 'c'], '三人': ['sannin', 'three people', 'c'],
  '名': ['mei', 'counter for people', 'c'], '二つ': ['futatsu', 'two (things)', 'c'], '一点': ['itten', 'one item', 'c'],
  '二階': ['nikai', '2nd floor', 'c'], '一時間': ['ichi-jikan', 'one hour', 'c'],
  '三円': ['san-en', '¥3', 'c'], '三百円': ['sanbyaku-en', '¥300', 'c'], '三百二十円': ['sanbyaku nijū-en', '¥320', 'c'],
  '六百八十円': ['roppyaku hachijū-en', '¥680', 'c'], '千円': ['sen-en', '¥1,000', 'c'], '三千円': ['sanzen-en', '¥3,000', 'c'],

  // nouns: general
  '日本語': ['nihongo', 'Japanese (language)', 'n'], '英語': ['eigo', 'English', 'n'], 'トイレ': ['toire', 'toilet', 'n'],
  '右': ['migi', 'right', 'n'], '予約': ['yoyaku', 'reservation', 'n'], 'カウンター': ['kauntā', 'counter', 'n'], '席': ['seki', 'seat', 'n'],
  'メニュー': ['menyū', 'menu', 'n'], '飲み物': ['nomimono', 'drink(s)', 'n'], '生': ['nama', 'draft (lit. raw)', 'n'],
  'ビール': ['bīru', 'beer', 'n'], '水': ['mizu', 'water', 'n'], 'お茶': ['ocha', 'tea', 'n'], '注文': ['chūmon', 'order', 'n'],
  '決まり': ['kimari', 'decided', 'n'], 'おすすめ': ['osusume', 'recommendation', 'n'], '以上': ['ijō', 'that\'s all', 'n'],
  'おかわり': ['okawari', 'refill / another', 'n'], '肉': ['niku', 'meat', 'n'], '卵': ['tamago', 'egg', 'n'],
  'アレルギー': ['arerugī', 'allergy', 'n'], 'ナッツ': ['nattsu', 'nuts', 'n'], '会計': ['kaikei', 'bill / checkout', 'n'],
  'レジ': ['reji', 'register / till', 'n'], '一緒': ['issho', 'together', 'n'], '別々': ['betsubetsu', 'separately', 'n'],
  '満席': ['manseki', 'full (no seats)', 'n'], '玉ねぎ': ['tamanegi', 'onion', 'n'], '抜き': ['nuki', 'without', 'n'],
  '持ち帰り': ['mochikaeri', 'takeaway', 'n'], 'カード': ['kādo', 'card', 'n'], '現金': ['genkin', 'cash', 'n'],
  '袋': ['fukuro', 'bag', 'n'], '利用': ['riyō', 'use', 'n'], '箸': ['hashi', 'chopsticks', 'n'], 'ポイント': ['pointo', 'points', 'n'],
  '持ち': ['mochi', 'have / carry', 'n'], '支払い': ['shiharai', 'payment', 'n'], '方法': ['hōhō', 'method', 'n'],
  'Suica': ['suika', 'Suica (transit IC card)', 'n'], '返し': ['kaeshi', 'change (money back)', 'n'],
  '年齢': ['nenrei', 'age', 'n'], '確認': ['kakunin', 'check / confirm', 'n'], 'ボタン': ['botan', 'button', 'n'],
  'レシート': ['reshīto', 'receipt', 'n'], 'タッチ': ['tatchi', 'touch / tap', 'n'], '探し': ['sagashi', 'looking for', 'n'],
  '売り切れ': ['urikire', 'sold out', 'n'], '他': ['hoka', 'other', 'n'], 'サイズ': ['saizu', 'size', 'n'],
  '試着': ['shichaku', 'trying on', 'n'], '免税': ['menzei', 'tax-free', 'n'], 'パスポート': ['pasupōto', 'passport', 'n'],
  'プレゼント': ['purezento', 'present / gift', 'n'], '用': ['yō', 'for (use)', 'n'], '自分': ['jibun', 'myself', 'n'],

  // casual and slang
  'ね': ['ne', 'right? / isn\'t it', 'p'], 'でしょ': ['desho', 'right? (casual)', 'e'], 'よろしく': ['yoroshiku', 'kindly / nice to meet you', 'x'],
  '乾杯': ['kanpai', 'cheers', 'x'], 'うまい': ['umai', 'tasty (casual)', 'a'], 'おいしそう': ['oishisō', 'looks delicious', 'a'],
  'めっちゃ': ['meccha', 'super / really', 'a'], '超': ['chō', 'super', 'a'], 'やばい': ['yabai', 'crazy (good or bad)', 'a'],
  'マジで': ['maji de', 'seriously / for real', 'x'], 'うそ': ['uso', 'no way (lit. a lie)', 'x'], 'すごい': ['sugoi', 'amazing', 'a'],
  'かわいい': ['kawaii', 'cute', 'a'], 'ごめん': ['gomen', 'sorry (casual)', 'x'], '了解': ['ryōkai', 'got it', 'x'],
  'なるほど': ['naruhodo', 'I see', 'x'], 'お腹': ['onaka', 'stomach', 'n'], 'すいた': ['suita', 'got empty', 'v'],
  '疲れた': ['tsukareta', 'got tired', 'v'], 'お疲れ様': ['otsukaresama', 'good work (lit. you\'re tired)', 'x'],
  '神': ['kami', 'god / god-tier', 'n'], '引き': ['biki', 'pull / draw', 'n'], '当たり': ['atari', 'a hit / winner', 'n'], 'ハズレ': ['hazure', 'a miss / dud', 'n'],

  // nouns: card shop
  'マジック': ['majikku', 'Magic: The Gathering', 'n'], 'ポケモン': ['pokemon', 'Pokémon', 'n'], '遊戯王': ['yūgiō', 'Yu-Gi-Oh!', 'n'],
  'ワンピース': ['wanpīsu', 'One Piece', 'n'], '在庫': ['zaiko', 'stock', 'n'], '切れ': ['gire', 'run out', 'n'],
  '版': ['ban', 'edition / version', 'n'], '状態': ['jōtai', 'condition', 'n'], '美品': ['bihin', 'near mint', 'n'],
  '傷': ['kizu', 'scratch / damage', 'n'], 'フォイル': ['foiru', 'foil', 'n'], 'ボックス': ['bokkusu', 'box', 'n'],
  '未開封': ['mikaifū', 'sealed / unopened', 'n'], '買取': ['kaitori', 'buying (from you)', 'n'],
  '身分証明書': ['mibun shōmeisho', 'ID document', 'n'], 'スリーブ': ['surību', 'card sleeves', 'n'],
  '対戦': ['taisen', 'match / games', 'n'], 'スペース': ['supēsu', 'space', 'n'],
};

// What each particle and grammar word is doing, shown under a breakdown
const GRAMMAR_NOTES = {
  'は': 'は (wa) marks the topic: "as for this…". It\'s written は but said "wa".',
  'を': 'を (o) marks the thing being acted on: the thing you want, buy or press.',
  'が': 'が (ga) marks the subject, often with "have", "can" or "like" verbs.',
  'で': 'で (de) means "by / with / at": カードで = by card, レジで = at the register.',
  'に': 'に (ni) means "to / at / into": こちらに = into here.',
  'の': 'の (no) links nouns like "\'s" or "of": 英語のメニュー = English menu. Alone it can mean "one": 大きいの = a big one.',
  'か': 'か (ka) at the end turns a sentence into a question. No need to change the word order.',
  'まで': 'まで (made) means "up to / until".',
  'ください': 'ください (kudasai) = "please give me". After a て-verb it means "please do": 温めてください = please heat it.',
  'です': 'です (desu) = "is / am", the polite way to end a sentence. Noun + です is a complete sentence: 一人です = (it\'s) one person.',
  'お': 'お / ご in front of a word just makes it polite: お水 is still "water". Staff use it a lot.',
  'ご': 'お / ご in front of a word just makes it polite: ご予約 is still "reservation". Staff use it a lot.',
  'お願いします': 'お願いします (onegai shimasu) is the all-purpose "please". Put a noun in front: お会計お願いします = the bill, please.',
  'あります': 'あります (arimasu) = "there is / (you) have". Add か to ask: ありますか = do you have…?',
};

// Split a phrase into glossary words: the split with the fewest unknown characters, then the fewest pieces
const GLOSS_KEYS = Object.keys(GLOSS);
function tokenize(jp) {
  const text = jp.replace(/[、。？！?!・…\s]/g, '');
  const n = text.length, best = Array(n + 1).fill(null);
  best[0] = { cost: 0, toks: [] };
  for (let i = 0; i < n; i++) {
    if (!best[i]) continue;
    const step = (len, tok, cost) => {
      const c = best[i].cost + cost;
      if (!best[i + len] || c < best[i + len].cost) best[i + len] = { cost: c, toks: [...best[i].toks, tok] };
    };
    for (const k of GLOSS_KEYS) if (text.startsWith(k, i)) { const [ro, en, t] = GLOSS[k]; step(k.length, { jp: k, ro, en, t }, 1); }
    step(1, { jp: text[i], ro: '', en: '', t: '?' }, 100);
  }
  // merge runs of unknown characters
  return best[n].toks.reduce((out, t) => {
    const last = out[out.length - 1];
    if (t.t === '?' && last && last.t === '?') last.jp += t.jp; else out.push({ ...t });
    return out;
  }, []);
}

// Sentence patterns for the Build tab. A part is either a fixed glossary word or a slot.
const SLOT_WORDS = {
  food: [
    ['水', 'mizu', 'water'], ['お茶', 'ocha', 'tea'], ['ビール', 'bīru', 'beer'], ['コーヒー', 'kōhī', 'coffee'],
    ['ご飯', 'gohan', 'rice'], ['おにぎり', 'onigiri', 'rice ball'], ['唐揚げ', 'karaage', 'fried chicken'], ['ラーメン', 'rāmen', 'ramen'],
    ['これ', 'kore', 'this'], ['氷', 'kōri', 'ice'],
  ],
  ingredient: [
    ['肉', 'niku', 'meat'], ['豚肉', 'butaniku', 'pork'], ['牛肉', 'gyūniku', 'beef'], ['魚', 'sakana', 'fish'],
    ['卵', 'tamago', 'egg'], ['エビ', 'ebi', 'prawns'], ['玉ねぎ', 'tamanegi', 'onion'], ['ネギ', 'negi', 'spring onion'],
    ['わさび', 'wasabi', 'wasabi'], ['氷', 'kōri', 'ice'], ['ナッツ', 'nattsu', 'nuts'],
  ],
  item: [
    ['袋', 'fukuro', 'a bag'], ['お箸', 'ohashi', 'chopsticks'], ['スプーン', 'supūn', 'a spoon'], ['フォーク', 'fōku', 'a fork'],
    ['おしぼり', 'oshibori', 'a wet towel'], ['レシート', 'reshīto', 'the receipt'], ['傘', 'kasa', 'an umbrella'],
  ],
  card: [
    ['このカード', 'kono kādo', 'this card'], ['英語版', 'eigo-ban', 'the English version'], ['日本語版', 'nihongo-ban', 'the Japanese version'],
    ['ボックス', 'bokkusu', 'a booster box'], ['パック', 'pakku', 'a booster pack'], ['スリーブ', 'surību', 'sleeves'],
    ['シングル', 'shinguru', 'singles'], ['フォイル', 'foiru', 'a foil'], ['デッキ', 'dekki', 'a deck'],
  ],
  place: [
    ['トイレ', 'toire', 'the toilet'], ['駅', 'eki', 'the station'], ['レジ', 'reji', 'the register'], ['出口', 'deguchi', 'the exit'],
    ['コンビニ', 'konbini', 'a convenience store'], ['ATM', 'ē-tī-emu', 'an ATM'], ['エレベーター', 'erebētā', 'the lift'],
    ['カードショップ', 'kādo shoppu', 'a card shop'], ['スリーブ', 'surību', 'the sleeves'],
  ],
  method: [
    ['カード', 'kādo', 'by card'], ['現金', 'genkin', 'with cash'], ['Suica', 'suika', 'with Suica'], ['持ち帰り', 'mochikaeri', 'to take away'],
    ['店内', 'tennai', 'to eat in'], ['一緒', 'issho', 'together'], ['別々', 'betsubetsu', 'separately'], ['英語', 'eigo', 'in English'],
  ],
  verb: [
    ['温めて', 'atatamete', 'heat it up'], ['見せて', 'misete', 'show me'], ['書いて', 'kaite', 'write it down'],
    ['分けて', 'wakete', 'separate them'], ['待って', 'matte', 'wait'], ['包んで', 'tsutsunde', 'wrap it'], ['入れて', 'irete', 'put it in'],
  ],
  count: [
    ['ひとつ', 'hitotsu', '×1'], ['ふたつ', 'futatsu', '×2'], ['みっつ', 'mittsu', '×3'], ['よっつ', 'yottsu', '×4'], ['いつつ', 'itsutsu', '×5'],
  ],
  desc: [
    ['辛い', 'karai', 'spicy'], ['税込', 'zeikomi', 'tax included'], ['豚肉', 'butaniku', 'pork'], ['未開封', 'mikaifū', 'sealed'],
    ['日本語版', 'nihongo-ban', 'the Japanese version'], ['英語版', 'eigo-ban', 'the English version'], ['美品', 'bihin', 'near mint'],
  ],
};

const PATTERNS = [
  { id: 'give', en: '{a}, please', parts: [{ slot: 'a', from: ['food', 'item', 'card'] }, 'を', 'ください'],
    note: 'The everyday way to ask for something. Point at it and say これをください if you don\'t know the word.' },
  { id: 'count', en: '{a} {b}, please', parts: [{ slot: 'a', from: ['food', 'item', 'card'] }, 'を', { slot: 'b', from: ['count'] }, 'ください'],
    note: 'Numbers go after を. ひとつ, ふたつ, みっつ… count things. People use their own counter: 一人 hitori, 二人 futari.' },
  { id: 'have', en: 'Do you have {a}?', parts: [{ slot: 'a', from: ['card', 'item', 'food'] }, 'は', 'あります', 'か'],
    note: 'Add か to the end of any sentence to make it a question.' },
  { id: 'where', en: 'Where is {a}?', parts: [{ slot: 'a', from: ['place'] }, 'は', 'どこ', 'です', 'か'],
    note: 'Expect to hear あちら (over there), 右 (right), 左 (left), 二階 (2nd floor).' },
  { id: 'by', en: '{a}, please', parts: [{ slot: 'a', from: ['method'] }, 'で', 'お願いします'],
    note: 'で means "by / with / as". Great answer to "how will you pay?" or "eat in?".' },
  { id: 'do', en: 'Please {a}', parts: [{ slot: 'a', from: ['verb'] }, 'ください'],
    note: 'A verb in its て form plus ください asks someone to do something.' },
  { id: 'without', en: 'Without {a}, please', parts: [{ slot: 'a', from: ['ingredient'] }, '抜き', 'で', 'お願いします'],
    note: '抜き (nuki) means "left out". Works for sushi (わさび抜き) and drinks (氷抜き).' },
  { id: 'canteat', en: 'I can\'t eat {a}', parts: [{ slot: 'a', from: ['ingredient'] }, 'が', '食べられません'],
    note: 'Show this on screen for allergies. The verb goes last, as in most Japanese sentences.' },
  { id: 'isthis', en: 'Is this {a}?', parts: ['これ', 'は', { slot: 'a', from: ['desc'] }, 'です', 'か'],
    note: 'これは … ですか is the pattern for checking anything about an item.' },
];
