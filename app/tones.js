// Long and short vowels and the tricky sounds of Kannada, for the Long and short page (Letters › Long and
// short), Listen › Long or short, and Listen › Tricky sounds.
//
// Every Kannada vowel but ai and au comes short (a i u e o) and long (ā ī ū ē ō), and the length is part of
// the word: ಹಳೆ haLe is old, ಹಾಳೆ hāLe a sheet of paper. The long ones are held about twice as long. The pages
// here draw a word syllable by syllable with its long vowels raised; a word with exactly one long vowel goes
// into the ear drill, which asks where it is.
//
//   check(word)        a word's syllables, which are long, and where the long vowel is (if only one)
//   CHART              words of two and three syllables, by where their one long vowel is
//   CONTRASTS          pairs that differ only in the length of a vowel, for the page and the ear drill
//   CHANGES            sounds that are not said the way a beginner would guess, with examples
//   SOUNDS, KINDS      pairs of words one sound apart, for Listen › Tricky sounds
//
// Have a native speaker check every word here (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  const LIST = ['1', '2', '3', '4'];
  const ORD = { 1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth' };
  const LABEL = { 1: 'Long vowel 1st', 2: 'Long vowel 2nd', 3: 'Long vowel 3rd', 4: 'Long vowel 4th' };
  const SHORT = { 1: '1st', 2: '2nd', 3: '3rd', 4: '4th' };
  const TONE_NAMES = { 1: 'long-first', 2: 'long-second', 3: 'long-third', 4: 'long-fourth' };
  const TONE_HOW = { 1: 'the first syllable is the long one', 2: 'the second syllable is the long one', 3: 'the third syllable is the long one', 4: 'the fourth syllable is the long one' };
  const peak = x => `M2 13 L${x - 3} 13 L${x - 3} 3 L${x + 3} 3 L${x + 3} 13 L22 13`;
  const CONTOUR = { 1: peak(6), 2: peak(10), 3: peak(15), 4: peak(19) };

  // A word, syllable by syllable. Null for anything that is not one word.
  function check(word) {
    const w = String(word || '').replace(LANG.notLetters, '');
    if (!w || /[^\u0C81-\u0CE3\u200C]/.test(w)) return null;
    const parts = LANG.syllables(w);
    const n = parts.length;
    const longs = parts.map((s, i) => (s.long ? i : -1)).filter(i => i >= 0);
    const k = longs.length === 1 ? longs[0] : -1;
    const syls = parts.map(s => ({ ch: s.ch, text: s.text, tone: s.long ? 'hi' : 'lo', stressed: s.long, drop: false }));
    const tone = k >= 0 && n > 1 ? String(k + 1) : null;
    const a = { syls, tones: syls.map(s => s.tone), tone, pattern: tone, drop: k + 1, morae: n, stress: k };
    a.sound = LANG.word(w);
    const list = syls.map(s => s.text).join('·');
    a.why = n < 2
      ? `One syllable, ${parts[0].long ? 'with a long vowel' : 'with a short vowel'}: said ${a.sound}.`
      : longs.length === 0
        ? `${n} syllables (${list}), all short: said quickly, ${a.sound}.`
        : longs.length === 1
          ? `${n} syllables (${list}): the ${ORD[k + 1]}, ${syls[k].text}, is long; hold it a little. Said ${a.sound}.`
          : `${n} syllables (${list}): ${longs.map(i => syls[i].text).join(' and ')} are long. Said ${a.sound}.`;
    return a;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  const CHART = {
    heads: ['2 syllables', '3 syllables'],
    cols: [
      { key: '1', label: '1st', sub: 'long first' },
      { key: '2', label: '2nd', sub: 'long second' },
      { key: '3', label: '3rd', sub: 'long third' },
    ],
    rows: {
      '2 syllables': { 1: [W('ನಾಳೆ', null, 'tomorrow'), W('ಮೂರು', null, 'three')], 2: [W('ಹಲೋ', null, 'hello (on the phone)'), W('ಅದಾ', null, 'that one?')], 3: [] },
      '3 syllables': { 1: [W('ಬೇಸಿಗೆ', null, 'summer'), W('ದೇವರು', null, 'God')], 2: [W('ಸಹಾಯ', null, 'help'), W('ಮಸೀದಿ', null, 'a mosque')], 3: [W('ಇದೆಯಾ', null, 'is there?'), W('ಬರುತ್ತಾ', null, 'does it come?')] },
    },
  };

  // Words that differ only in the length of one vowel. The ear drill plays one and asks which.
  const CONTRASTS = [
    { key: 'hale', title: 'ಹಳೆ, ಹಾಳೆ', note: 'haLe, short: old. hāLe, long: a sheet of paper. Hold the long one about twice as long.', words: [W('ಹಳೆ', null, 'old'), W('ಹಾಳೆ', null, 'a sheet of paper')] },
    { key: 'bala', title: 'ಬಲ, ಬಾಲ', note: 'bala, strength; bāla, a tail.', words: [W('ಬಲ', null, 'strength; right, not left'), W('ಬಾಲ', null, 'a tail')] },
    { key: 'kodu', title: 'ಕೊಡು, ಕೋಡು', note: 'koDu, give: a short o. kōDu, a horn: a long ō.', words: [W('ಕೊಡು', null, 'give!'), W('ಕೋಡು', null, 'a horn')] },
    { key: 'bale', title: 'ಬಳೆ, ಬಾಳೆ', note: 'baLe, a bangle; bāLe, a banana plant.', words: [W('ಬಳೆ', null, 'a bangle'), W('ಬಾಳೆ', null, 'a banana plant')] },
    { key: 'nadu', title: 'ನಡು, ನಾಡು', note: 'naDu, the middle; nāDu, a land, as in ಕರ್ನಾಟಕ and ತಮಿಳುನಾಡು.', words: [W('ನಡು', null, 'the middle, the waist'), W('ನಾಡು', null, 'a land, a country')] },
    { key: 'hasu', title: 'ಹಸು, ಹಾಸು', note: 'hasu, a cow; hāsu, spread.', words: [W('ಹಸು', null, 'a cow'), W('ಹಾಸು', null, 'spread it out!')] },
  ];

  // Sounds a beginner would guess wrong. Shown on the Long and short page, one card each.
  const CHANGES = [
    { key: 'curl', title: 'Two kinds of t, d, n and l', note: 'ತ, ದ, ನ and ಲ are said with the tongue on the back of the top teeth: t, d, n, l. ಟ, ಡ, ಣ and ಳ curl the tongue back to the roof of the mouth: T, D, N, L.',
      words: [W('ಹತ್ತು', null, 'ten'), W('ಊಟ', null, 'a meal'), W('ಎರಡು', null, 'two'), W('ಹಣ್ಣು', null, 'a fruit'), W('ಹಾಲು', null, 'milk'), W('ಮಳೆ', null, 'rain')] },
    { key: 'double', title: 'Hold the doubled letters', note: 'The second letter is written small below the first, and it is one long sound: stay on it before you go on. ಕತೆ kate is a story, ಕತ್ತೆ katte a donkey.',
      words: [W('ಅಮ್ಮ', null, 'mum'), W('ಅಕ್ಕ', null, 'an elder sister'), W('ಇಲ್ಲ', null, 'no, there isn\'t'), W('ಸೊಪ್ಪು', null, 'greens')] },
    { key: 'u', title: 'A vowel at the end', note: 'Nearly every Kannada word ends in a vowel, often a short u: ಹೌದು, yes. Say it lightly, but say it. English words get one too when something is added: ಬಸ್, a bus, ಬಸ್ಸು.',
      words: [W('ಹೌದು', null, 'yes'), W('ನೀರು', null, 'water'), W('ಮೀನು', null, 'a fish'), W('ಬೇಕು', null, 'wanted')] },
    { key: 'ask', title: 'A long ā asks', note: 'To turn a sentence into a question, make its end a long ā. Nothing else moves.',
      words: [W('ಇದೆ', null, 'there is'), W('ಇದೆಯಾ', null, 'is there?'), W('ಬೇಕು', null, 'I want it'), W('ಬೇಕಾ', null, 'do you want it?'), W('ಆಯ್ತು', null, 'it happened'), W('ಆಯ್ತಾ', null, 'did it happen?')] },
    { key: 'spoken', title: 'Spoken and written', note: 'Books write long forms, and people say short ones. This course spells what people say. On a sign, or in the news, look for the longer one.',
      words: [W('ಬರ್ತೀನಿ', null, 'I will come'), W('ಬರುತ್ತೇನೆ', null, 'I will come (written)'), W('ಆದ್ರೆ', null, 'but'), W('ಆದರೆ', null, 'but (written)'), W('ಯಾಕಂದ್ರೆ', null, 'because'), W('ಯಾಕೆಂದರೆ', null, 'because (written)')] },
    { key: 'drop', title: 'The little vowel that drops out', note: 'In quick talk a short vowel in the middle falls away: ಹತ್ತಿರ, near, becomes ಹತ್ರ.',
      words: [W('ಹತ್ತಿರ', null, 'near'), W('ಹತ್ರ', null, 'near, to someone'), W('ಹೇಳುತ್ತೀನಿ', null, 'I will say'), W('ಹೇಳ್ತೀನಿ', null, 'I will say (quick)')] },
    { key: 'join', title: 'Words run together', note: 'When one word ends in a vowel and the next begins with one, they often join: ಎಲ್ಲಿ, where, and ಇದೆ, is, become ಎಲ್ಲಿದೆ. Listen for the piece you know.',
      words: [W('ಎಲ್ಲಿದೆ', null, 'where is it?'), W('ಹೆಸರೇನು', null, 'what name?'), W('ದುಡ್ಡಿಲ್ಲ', null, 'there is no money'), W('ಏನಾಯ್ತು', null, 'what happened?')] },
    { key: 'sonne', title: 'The circle ಂ', note: 'ಂ is the sound through the nose that fits the next letter: n before t, d and k, N before T and D, m before p and b, and at the end of a word.',
      words: [W('ಒಂದು', null, 'one'), W('ಗಂಟೆ', null, 'an hour, a bell'), W('ಕೆಂಪು', null, 'red'), W('ಮ್ಯೂಸಿಯಂ', null, 'a museum')] },
    { key: 'softk', title: 'k, t, p without a puff', note: 'ಕ, ತ and ಪ have no puff of air, unlike the k of English key. The letters with the puff, ಖ, ಥ, ಭ, are found in words from Sanskrit and Persian, and in quick talk many people drop it.',
      words: [W('ಕಾಫಿ', null, 'coffee'), W('ಪುಸ್ತಕ', null, 'a book'), W('ಖುಷಿ', null, 'happiness'), W('ಭಯ', null, 'fear')] },
    { key: 'ae', title: 'English words with an a', note: 'The a of bank is written ಬ್ಯಾ, byā, and said close to the English one. The guide keeps the ya, as many people say it.',
      words: [W('ಬ್ಯಾಂಕ್', null, 'a bank'), W('ಬ್ಯಾಗ್', null, 'a bag'), W('ಕ್ಯಾಶ್', null, 'cash'), W('ಥ್ಯಾಂಕ್ಸ್', null, 'thanks')] },
  ];

  // Pairs one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'hale', kind: 'long', title: 'ಹಳೆ or ಹಾಳೆ', words: [W('ಹಳೆ', null, 'old'), W('ಹಾಳೆ', null, 'a sheet of paper')] },
    { key: 'bala', kind: 'long', title: 'ಬಲ or ಬಾಲ', words: [W('ಬಲ', null, 'strength'), W('ಬಾಲ', null, 'a tail')] },
    { key: 'kodu', kind: 'long', title: 'ಕೊಡು or ಕೋಡು', words: [W('ಕೊಡು', null, 'give!'), W('ಕೋಡು', null, 'a horn')] },
    { key: 'bale', kind: 'long', title: 'ಬಳೆ or ಬಾಳೆ', words: [W('ಬಳೆ', null, 'a bangle'), W('ಬಾಳೆ', null, 'a banana plant')] },
    { key: 'hasu', kind: 'long', title: 'ಹಸು or ಹಾಸು', words: [W('ಹಸು', null, 'a cow'), W('ಹಾಸು', null, 'spread it out!')] },
    { key: 'nadu', kind: 'long', title: 'ನಡು or ನಾಡು', words: [W('ನಡು', null, 'the middle'), W('ನಾಡು', null, 'a land')] },
    { key: 'halu', kind: 'curl', title: 'ಹಾಲು or ಹಾಳು', words: [W('ಹಾಲು', null, 'milk'), W('ಹಾಳು', null, 'spoiled, ruined')] },
    { key: 'bele', kind: 'curl', title: 'ಬೆಲೆ or ಬೆಳೆ', words: [W('ಬೆಲೆ', null, 'a price'), W('ಬೆಳೆ', null, 'a crop')] },
    { key: 'hola', kind: 'curl', title: 'ಕಲೆ or ಕಳೆ', words: [W('ಕಲೆ', null, 'art; a stain'), W('ಕಳೆ', null, 'a weed; lose it!')] },
    { key: 'anna', kind: 'curl', title: 'ಅನ್ನ or ಅಣ್ಣ', words: [W('ಅನ್ನ', null, 'cooked rice'), W('ಅಣ್ಣ', null, 'an elder brother')] },
    { key: 'kattu', kind: 'curl', title: 'ಕತ್ತು or ಕಟ್ಟು', words: [W('ಕತ್ತು', null, 'a neck'), W('ಕಟ್ಟು', null, 'tie, build')] },
    { key: 'huli', kind: 'curl', title: 'ಹುಲಿ or ಹುಳಿ', words: [W('ಹುಲಿ', null, 'a tiger'), W('ಹುಳಿ', null, 'sour; a thick sour soup')] },
    { key: 'kate', kind: 'double', title: 'ಕತೆ or ಕತ್ತೆ', words: [W('ಕತೆ', null, 'a story'), W('ಕತ್ತೆ', null, 'a donkey')] },
    { key: 'ata', kind: 'double', title: 'ಅತಿ or ಅತ್ತಿ', words: [W('ಅತಿ', null, 'too much'), W('ಅತ್ತಿ', null, 'a fig tree')] },
    { key: 'kasa', kind: 'double', title: 'ಕಡಿ or ಕಡ್ಡಿ', words: [W('ಕಡಿ', null, 'bite!'), W('ಕಡ್ಡಿ', null, 'a stick')] },
  ];
  const KINDS = { long: 'short or long', curl: 't n l or T N L', double: 'single or double' };

  // A word with no single long syllable: what to call it instead of a pattern.
  const tagFor = a => {
    const longs = a.syls.filter(x => x.stressed).length;
    if (a.syls.length < 2) return longs ? 'Long' : 'Short';
    return longs ? `${longs} long` : 'All short';
  };
  const api = { tagFor, check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, BY_SYLLABLE: true, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
