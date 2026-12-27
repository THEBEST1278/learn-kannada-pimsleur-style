// The language this app teaches. Everything the engine (app.js) needs to know about Kannada is here.
//
// The pronunciation guide is made here from the Kannada script, so there is nothing to keep in step by hand:
//   a i u e o are short, ā ī ū ē ō long, held about twice as long; ai as in aisle, au as in cow;
//   a capital is said with the tongue curled back: T, D, N, L; t and d touch the back of the top teeth;
//   a doubled letter is held: tt, kk, mm; an h after a letter is a puff of air: kh, bh, th.
// Kannada is written as it is said, and this course spells it as people speak, so the rules cover almost everything; the rest is in SAID.
(function () {
  const VIRAMA = '\u0CCD', SONNE = '\u0C82';
  const CONS = {
    'ಕ': 'k', 'ಖ': 'kh', 'ಗ': 'g', 'ಘ': 'gh', 'ಙ': 'ng', 'ಚ': 'ch', 'ಛ': 'chh', 'ಜ': 'j', 'ಝ': 'jh', 'ಞ': 'ny',
    'ಟ': 'T', 'ಠ': 'Th', 'ಡ': 'D', 'ಢ': 'Dh', 'ಣ': 'N', 'ತ': 't', 'ಥ': 'th', 'ದ': 'd', 'ಧ': 'dh', 'ನ': 'n',
    'ಪ': 'p', 'ಫ': 'f', 'ಬ': 'b', 'ಭ': 'bh', 'ಮ': 'm', 'ಯ': 'y', 'ರ': 'r', 'ಱ': 'r', 'ಲ': 'l', 'ಳ': 'L', 'ವ': 'v',
    'ಶ': 'sh', 'ಷ': 'sh', 'ಸ': 's', 'ಹ': 'h',
  };
  const VOWEL = { 'ಅ': 'a', 'ಆ': 'ā', 'ಇ': 'i', 'ಈ': 'ī', 'ಉ': 'u', 'ಊ': 'ū', 'ಋ': 'ru', 'ಎ': 'e', 'ಏ': 'ē', 'ಐ': 'ai', 'ಒ': 'o', 'ಓ': 'ō', 'ಔ': 'au' };
  const MATRA = { 'ಾ': 'ā', 'ಿ': 'i', 'ೀ': 'ī', 'ು': 'u', 'ೂ': 'ū', 'ೃ': 'ru', 'ೆ': 'e', 'ೇ': 'ē', 'ೈ': 'ai', 'ೊ': 'o', 'ೋ': 'ō', 'ೌ': 'au' };
  const LONG = new Set(['ā', 'ī', 'ū', 'ē', 'ō']);
  // Words not said the way the rules say: the first letters of a word (key), and how they are said. The
  // longest key that starts the word counts; the rest of the word follows the rules.
  const SAID = {
    'ಜ್ಞಾ': 'gnyā', 'ಎಟಿಎಂ': 'e-Ti-em', 'ಬ್ಯಾ': 'byā', 'ಕ್ಯಾ': 'kyā',
  };
  const SAID_KEYS = Object.keys(SAID).sort((a, b) => b.length - a.length);
  const NFC = s => s.normalize('NFC');
  const isCons = c => c in CONS;

  // A word as a list of sounds: consonants and vowels, each with the Kannada it comes from.
  //   { t: 'C', r: 'k', src, base } · { t: 'V', r: 'a', inherent, src }
  function segments(w) {
    const ch = [...NFC(w)], out = [];
    for (let i = 0; i < ch.length; i++) {
      const c = ch[i];
      if (isCons(c)) {
        const bare = ch[i + 1] === VIRAMA;                        // no vowel after it
        out.push({ t: 'C', r: CONS[c], src: bare ? c + VIRAMA : c, base: c });
        if (bare) i++;
        else if (ch[i + 1] in MATRA) { out.push({ t: 'V', r: MATRA[ch[i + 1]], src: ch[i + 1] }); i++; }
        else out.push({ t: 'V', r: 'a', inherent: true, src: '' });
      } else if (c in VOWEL) out.push({ t: 'V', r: VOWEL[c], src: c, initial: true });
      else if (c === SONNE) {                                     // the nasal takes the place of what follows
        const n = ch[i + 1];
        const r = 'ಟಠಡಢಣ'.includes(n || ' ') ? 'N' : 'ಕಖಗಘಚಛಜಝತಥದಧನಸಶಷ'.includes(n || ' ') ? 'n' : 'm';
        out.push({ t: 'C', r, src: c, base: c });
      } else if (c === '\u200C') { if (out.length) out[out.length - 1].src += c; }   // only for the look
      else if (c === '-') out.push({ t: '-', r: '-', src: '-' });
    }
    out.forEach((s, i) => { if (s.base === 'ಚ' && (out[i + 1]?.base === 'ಚ' || out[i + 1]?.base === 'ಛ')) s.r = 'c'; });  // cch
    return out;
  }

  // One word in the guide's letters.
  function word(w) {
    const key = NFC(w);
    if (key.includes('-')) return key.split('-').map(p => (p ? word(p) : '')).join('-');
    const k = SAID_KEYS.find(k => key.startsWith(k) && !/^[\u0CBE-\u0CCD]/.test(key.slice(k.length)));
    const all = segments(key);
    if (!k) return all.map(s => s.r).join('');
    // the rest, said by the rules, with its place in the whole word
    let n = 0, at = 0;
    while (at < all.length && (n < k.length || !all[at].src)) n += all[at++].src.length;
    return SAID[k] + all.slice(at).map(s => s.r).join('');
  }

  // Syllables of a word as said: [{ ch, text, long }] (ch in Kannada, text in the guide).
  function syllables(w) {
    const seg = segments(w).filter(s => s.t !== '-');
    const vi = seg.map((s, i) => (s.t === 'V' ? i : -1)).filter(i => i >= 0);
    if (!vi.length) return [{ ch: w, text: word(w), long: false }];
    const groups = vi.map(() => []);
    // consonants between two vowels: one goes to the next syllable, the rest close the one before
    let k = 0;
    seg.forEach((s, i) => {
      if (s.t === 'V') { groups[k].push(s); k++; return; }
      const nextV = vi.find(v => v > i);
      if (nextV == null) { groups[groups.length - 1].push(s); return; }
      const prevV = [...vi].reverse().find(v => v < i);
      if (prevV == null || i === nextV - 1) groups[k].push(s); else groups[k - 1].push(s);
    });
    return groups.map(g => {
      const v = g.find(s => s.t === 'V');
      return { ch: g.map(s => s.src).join(''), text: g.map(s => s.r).join(''), long: LONG.has(v.r) };
    });
  }

  const LETTER = '\u0C81-\u0CE3\u200C';
  const WORD = new RegExp(`[${LETTER}]+(?:-[${LETTER}]+)*`, 'g');

  const api = {
    code: 'kn',
    bcp47: 'kn-IN',
    name: 'Kannada',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Gagan and Sapna, until native
    // recordings replace them).
    speakers: { male: 'Kiran', female: 'Asha' },
    testPhrase: 'ನಮಸ್ಕಾರ! ಹೇಗಿದ್ದೀರಾ?',
    // Anything that is not part of a word: Kannada letters and signs are, and a hyphen inside a word.
    notLetters: new RegExp(`[^${LETTER}-]`, 'g'),
    wordRe: new RegExp(`[${LETTER}]`),
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Speech recognition: compare without punctuation or spaces.
    speechNorm: s => NFC(s).replace(/[\s.,!?…'"“”:;()—–-]/g, ''),
    syncUrl: 'https://learn-kannada-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` are the letter of the card `it` (one true / false per
    // character). A card's th lists its forms, separated by spaces (ಆ ಾ: the letter and its vowel sign).
    part(it, text) {
      const t = [...NFC(text)], marks = new Array(t.length).fill(false);
      const forms = (it.marks || NFC(it.th).replace(/\u25CC/g, '').split(/\s+/)).filter(Boolean).map(f => [...NFC(f)]);
      for (const f of forms) for (let i = 0; i + f.length <= t.length; i++) {
        if (f.every((c, j) => t[i + j] === c)) for (let j = 0; j < f.length; j++) marks[i + j] = true;
      }
      return marks;
    },

    // The Letters tab: the Kannada script.
    letters: {
      tab: 'Letters',
      kinds: { vowel: 'vowel', cons: 'letter', curl: 'letter', extra: 'letter', mark: 'sign' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which ${k} makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} letters and signs, a few new ones each round`,
      spoken: false,
      today: 'Five minutes on the Kannada letters.',
    },

    // The pronunciation guide: one unit per word.
    romanize(text) {
      return NFC(text).replace(WORD, word).replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself (Kannada has no capitals).
    wordKey(text, from, to) {
      return NFC(text.slice(from, to)).replace(api.notLetters, '').replace(/^-+|-+$/g, '');
    },
    syllables,
    word,
    segments,

    // {m|f} is the speaker's form (names), {>m|f} the listener's: {>ಸರ್|ಮೇಡಂ}, what you call a man | a woman.
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
