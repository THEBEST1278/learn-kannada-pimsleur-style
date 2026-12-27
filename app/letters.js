// The Kannada script, for the Letters tab. It is written left to right, in round letters. Each consonant letter
// carries the vowel a (ಕ is ka); any other vowel after a consonant is a sign joined to it: ಕಾ kā, ಕಿ ki, ಕು ku.
// A vowel at the start of a word has its own letter (ಅ, ಆ, ಇ…). When two consonants meet, the second is written
// small below the first (ಅಮ್ಮ amma). The sign ್ takes the vowel away; the circle ಂ is n or m.
//
// Each item is one letter, or one vowel with its letter and its sign.
//   th      – the letter (and its sign), shown big on screen; its forms are separated by a space
//   name    – what the Kannada voice says for it
//   rom     – the name in the guide's letters (from app/lang.js)
//   kind    – 'vowel', 'cons', 'curl', 'extra' or 'mark'
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – a word with it {th, en}
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th.split(' ')[0], th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: "vowels1", title: "Letters 1 · a, i, u, short and long",
        items: [
          S("vowel", "ಅ", "ಅ", "a", "ಅ is a, the quick a of about. Every consonant letter already carries it, so after a consonant it has no sign: ಕ ka", ex("ಅಮ್ಮ", "mum")),
          S("vowel", "ಆ ಾ", "ಆ", "ā", "ಆ is ā, as in father, held twice as long. After a consonant it is the sign ಾ: ಕಾ kā", ex("ಆರು", "six")),
          S("vowel", "ಇ ಿ", "ಇ", "i", "ಇ is i, as in bit. Its sign ಿ curls over the top: ಕಿ ki", ex("ಇದು", "this")),
          S("vowel", "ಈ ೀ", "ಈ", "ī", "ಈ is ī, as in machine, held long: ಕೀ kī", ex("ಈಗ", "now")),
          S("vowel", "ಉ ು", "ಉ", "u", "ಉ is u, as in put. Its sign ು hangs on the right: ಕು ku", ex("ಉಪ್ಪು", "salt")),
          S("vowel", "ಊ ೂ", "ಊ", "ū", "ಊ is ū, as in moon, held long: ಕೂ kū", ex("ಊಟ", "a meal")),
        ],
      },
      {
        key: "vowels2", title: "Letters 2 · e, ai, o, au",
        items: [
          S("vowel", "ಎ ೆ", "ಎ", "e", "ಎ is e, as in pet: ಕೆ ke", ex("ಎಲ್ಲಿ", "where")),
          S("vowel", "ಏ ೇ", "ಏ", "ē", "ಏ is ē, the e of they without the glide, held long: ಕೇ kē", ex("ಏಳು", "seven")),
          S("vowel", "ಐ ೈ", "ಐ", "ai", "ಐ is ai, as in aisle: ಕೈ kai, which is also the word for a hand", ex("ಐದು", "five")),
          S("vowel", "ಒ ೊ", "ಒ", "o", "ಒ is o, as in more but short: ಕೊ ko", ex("ಒಂದು", "one")),
          S("vowel", "ಓ ೋ", "ಓ", "ō", "ಓ is ō, as in go, held long: ಕೋ kō", ex("ಓದು", "read")),
          S("vowel", "ಔ ೌ", "ಔ", "au", "ಔ is au, as in cow: ಕೌ kau. It is rare", ex("ಔಷಧಿ", "medicine")),
        ],
      },
      {
        key: "cons1", title: "Letters 3 · First consonants",
        items: [
          S("cons", "ಕ", "ಕ", "k", "ಕ is k, without a puff of air. The little hook on top of most letters is called ತಲೆಕಟ್ಟು, the head-tie", ex("ಕಾಫಿ", "coffee")),
          S("cons", "ಗ", "ಗ", "g", "ಗ is g, as in go", ex("ಗಾಳಿ", "wind")),
          S("cons", "ಚ", "ಚ", "ch", "ಚ is ch, as in church", ex("ಚಳಿ", "cold")),
          S("cons", "ಜ", "ಜ", "j", "ಜ is j, as in jam", ex("ಜನ", "people")),
          S("cons", "ತ", "ತ", "t", "ತ is t with the tongue on the back of the top teeth, and no puff of air", ex("ತಲೆ", "a head")),
          S("cons", "ದ", "ದ", "d", "ದ is d with the tongue on the back of the top teeth", ex("ದಾರಿ", "a way")),
          S("cons", "ನ", "ನ", "n", "ನ is n", ex("ನೀರು", "water")),
          S("cons", "ಪ", "ಪ", "p", "ಪ is p, without a puff of air", ex("ಪುಸ್ತಕ", "a book")),
          S("cons", "ಬ", "ಬ", "b", "ಬ is b", ex("ಬಸ್", "a bus")),
          S("cons", "ಮ", "ಮ", "m", "ಮ is m", ex("ಮನೆ", "a house")),
        ],
      },
      {
        key: "cons2", title: "Letters 4 · More consonants",
        items: [
          S("cons", "ಯ", "ಯ", "y", "ಯ is y, as in yes", ex("ಯಾರು", "who")),
          S("cons", "ರ", "ರ", "r", "ರ is r, a light tap of the tongue", ex("ರಾತ್ರಿ", "night")),
          S("cons", "ಲ", "ಲ", "l", "ಲ is l, as in leaf", ex("ಲೈಟ್", "a light")),
          S("cons", "ವ", "ವ", "v", "ವ is v, said softly, between v and w", ex("ವಾರ", "a week")),
          S("cons", "ಶ", "ಶ", "sh", "ಶ is sh, said with a smile", ex("ಶನಿವಾರ", "Saturday")),
          S("cons", "ಸ", "ಸ", "s", "ಸ is s, as in sun", ex("ಸರಿ", "OK, right")),
          S("cons", "ಹ", "ಹ", "h", "ಹ is h, as in home. Many old Kannada words changed their p to an h: Tamil has pāl for milk, and Kannada ಹಾಲು", ex("ಹಾಲು", "milk")),
        ],
      },
      {
        key: "curl", title: "Letters 5 · With the tongue curled back",
        items: [
          S("curl", "ಟ", "ಟ", "T", "ಟ is T: t with the tip of the tongue curled back to the roof of the mouth", ex("ಟೀ", "tea")),
          S("curl", "ಡ", "ಡ", "D", "ಡ is D: d with the tongue curled back", ex("ಡಾಕ್ಟರ್", "a doctor")),
          S("curl", "ಣ", "ಣ", "N", "ಣ is N: n with the tongue curled back", ex("ಹಣ್ಣು", "fruit")),
          S("curl", "ಳ", "ಳ", "L", "ಳ is L: l with the tongue curled back", ex("ಮಳೆ", "rain")),
          S("curl", "ಷ", "ಷ", "sh", "ಷ is a dark sh, with the tongue curled back", ex("ವರ್ಷ", "a year")),
        ],
      },
      {
        key: "signs", title: "Letters 6 · Signs, and letters that stand below",
        items: [
          S("mark", "ಂ", "ಅಂ", "n, m", "ಂ, a small circle, called ಸೊನ್ನೆ, zero, is the n or m that fits the letter after it", ex("ಒಂದು", "one")),
          S("mark", "್", "ಬಸ್", "·", "್ takes the vowel away, so the consonant stands alone. You see it most at the end of English words", ex("ಬಸ್", "a bus")),
          S("mark", "ೃ", "ಕೃ", "ru", "ೃ is ru, in words from Sanskrit: ಕೃ kru", ex("ಕೃಷ್ಣ", "Krishna")),
          S("extra", "ಮ್ಮ", "ಮ್ಮ", "mm", "ಮ್ಮ is a double m. The second letter is written small below the first, and the sound is held", ex("ಅಮ್ಮ", "mum")),
          S("extra", "ಕ್ಕ", "ಕ್ಕ", "kk", "ಕ್ಕ is a double k", ex("ಅಕ್ಕ", "an elder sister")),
          S("extra", "ತ್ತ", "ತ್ತ", "tt", "ತ್ತ is a double t. The t below has a shape of its own, like a loose curl", ex("ಹತ್ತು", "ten")),
          S("extra", "ಲ್ಲ", "ಲ್ಲ", "ll", "ಲ್ಲ is a double l", ex("ಇಲ್ಲ", "no, there isn't")),
          S("extra", "ನ್ನ", "ನ್ನ", "nn", "ನ್ನ is a double n", ex("ನನ್ನ", "my")),
          S("extra", "ರ್", "ರ್ಥ", "r", "When r comes first, it is written as a hook after the next letter: in ಅರ್ಥ you see the th, then the r, and you say artha", ex("ಅರ್ಥ", "a meaning")),
          S("extra", "ಕ್ಷ", "ಕ್ಷ", "ksh", "ಕ್ಷ is k and sh joined into one letter", ex("ಅಕ್ಷರ", "a letter")),
        ],
      },
      {
        key: "puff", title: "Letters 7 · With a puff of air",
        items: [
          S("extra", "ಖ", "ಖ", "kh", "ಖ is k with a puff of air", ex("ಖುಷಿ", "happiness")),
          S("extra", "ಘ", "ಘ", "gh", "ಘ is g with a puff of air", ex("ಮೇಘ", "a cloud")),
          S("extra", "ಛ", "ಛ", "chh", "ಛ is ch with a puff of air", ex("ಛತ್ರಿ", "an umbrella")),
          S("extra", "ಥ", "ಥ", "th", "ಥ is ತ with a puff of air, never the th of think", ex("ಕಥೆ", "a story, as books write it")),
          S("extra", "ಧ", "ಧ", "dh", "ಧ is ದ with a puff of air", ex("ನಿಧಾನ", "slow")),
          S("extra", "ಫ", "ಫ", "f", "ಫ is f in English words", ex("ಫೋನ್", "a phone")),
          S("extra", "ಭ", "ಭ", "bh", "ಭ is b with a puff of air", ex("ಭಾನುವಾರ", "Sunday")),
        ],
      },
    ],
  };

  // The names and the examples in the guide's letters come from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
