// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
// Kannada is a Dravidian language, a cousin of Kannada and Kannada and no relation of Hindi, but it has taken
// thousands of words from Sanskrit, and more from Persian, Arabic and English. It builds words by adding
// pieces at the end.
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Kannada or source word, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course.
// The stories are the ones Kannada teachers tell; for some, scholars know an older, more complicated
// history. Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "ನಮಸ್ಕಾರ": { en: "hello", parts: [["ನಮಃ", null, "a bow, reverence (Sanskrit)"], ["ಕಾರ", null, "a making"]], note: "Making a bow. The same word, in other forms, is said all over India." },
  "ಕನ್ನಡ": { en: "Kannada", parts: [["ಕಪ್ಪು", null, "black"], ["ನಾಡು", null, "land"]], note: "Perhaps the land of black soil, where cotton grows; others say the high land. Karnataka has the same name in it. Kannada was already carved in stone about 1,600 years ago." },
  "ಬೆಂಗಳೂರು": { en: "Bengaluru", parts: [["ಬೆಂಗ", null, "a name or a guard, nobody is sure"], ["ಊರು", null, "a town"]], note: "People love to tell that a king, lost and hungry, was given boiled beans here: ಬೆಂದ ಕಾಳೂರು, the town of boiled beans. The name is older than that king." },
  "ಮೈಸೂರು": { en: "Mysuru", parts: [["ಮಹಿಷ", null, "a buffalo (Sanskrit), the demon Mahisha"], ["ಊರು", null, "a town"]], note: "The town of the buffalo demon, whom the goddess beat. The feast of ದಸರಾ remembers it every autumn." },
  "ಅರಮನೆ": { en: "a palace", parts: [["ಅರಸ", null, "a king"], ["ಮನೆ", null, "a house"]], note: "The king's house." },
  "ಅಡುಗೆಮನೆ": { en: "a kitchen", parts: [["ಅಡುಗೆ", null, "cooking"], ["ಮನೆ", null, "a house"]], note: "The cooking house. In old homes it stood apart." },
  "ಸೋಮವಾರ": { en: "Monday", parts: [["ಸೋಮ", null, "the moon (Sanskrit)"], ["ವಾರ", null, "a day of the week; a week"]], note: "Moon-day, like English Monday." },
  "ಮಂಗಳವಾರ": { en: "Tuesday", parts: [["ಮಂಗಳ", null, "Mars (Sanskrit)"], ["ವಾರ", null, "a day of the week"]], note: "Mars-day, as French mardi is." },
  "ಬುಧವಾರ": { en: "Wednesday", parts: [["ಬುಧ", null, "Mercury (Sanskrit)"], ["ವಾರ", null, "a day of the week"]], note: "Mercury-day, as French mercredi is." },
  "ಗುರುವಾರ": { en: "Thursday", parts: [["ಗುರು", null, "Jupiter; also: a teacher (Sanskrit)"], ["ವಾರ", null, "a day of the week"]], note: "Jupiter-day, as French jeudi is." },
  "ಶುಕ್ರವಾರ": { en: "Friday", parts: [["ಶುಕ್ರ", null, "Venus (Sanskrit)"], ["ವಾರ", null, "a day of the week"]], note: "Venus-day, as French vendredi is." },
  "ಶನಿವಾರ": { en: "Saturday", parts: [["ಶನಿ", null, "Saturn (Sanskrit)"], ["ವಾರ", null, "a day of the week"]], note: "Saturn-day, like English Saturday." },
  "ಭಾನುವಾರ": { en: "Sunday", parts: [["ಭಾನು", null, "the sun (Sanskrit)"], ["ವಾರ", null, "a day of the week"]], note: "Sun-day." },
  "ಹನ್ನೊಂದು": { en: "eleven", parts: [["ಹತ್ತು", null, "ten"], ["ಒಂದು", null, "one"]], note: "Ten and one, worn down over time." },
  "ಹನ್ನೆರಡು": { en: "twelve", parts: [["ಹತ್ತು", null, "ten"], ["ಎರಡು", null, "two"]], note: "Ten and two." },
  "ಇಪ್ಪತ್ತು": { en: "twenty", parts: [["ಇರ್", null, "two (old form)"], ["ಹತ್ತು", null, "ten, once pattu"]], note: "Two tens. The old p of ten is still there." },
  "ಮೂವತ್ತು": { en: "thirty", parts: [["ಮೂರು", null, "three"], ["ಹತ್ತು", null, "ten"]], note: "Three tens." },
  "ಐವತ್ತು": { en: "fifty", parts: [["ಐದು", null, "five"], ["ಹತ್ತು", null, "ten"]], note: "Five tens." },
  "ಇನ್ನೂರು": { en: "two hundred", parts: [["ಇರ್", null, "two (old form)"], ["ನೂರು", null, "a hundred"]] },
  "ಐನೂರು": { en: "five hundred", parts: [["ಐದು", null, "five"], ["ನೂರು", null, "a hundred"]] },
  "ಮಳೆಗಾಲ": { en: "the rainy season", parts: [["ಮಳೆ", null, "rain"], ["ಕಾಲ", null, "time, a season"]], note: "Rain-time. The k of ಕಾಲ goes soft in the middle." },
  "ತಲೆನೋವು": { en: "a headache", parts: [["ತಲೆ", null, "a head"], ["ನೋವು", null, "pain"]], note: "Head-pain." },
  "ಹೊಟ್ಟೆನೋವು": { en: "a stomach ache", parts: [["ಹೊಟ್ಟೆ", null, "a stomach"], ["ನೋವು", null, "pain"]], note: "Stomach-pain." },
  "ಬಿರುಗಾಳಿ": { en: "a storm", parts: [["ಬಿರು", null, "hard, harsh"], ["ಗಾಳಿ", null, "wind"]], note: "A hard wind." },
  "ಎಡಗಡೆ": { en: "the left side", parts: [["ಎಡ", null, "left"], ["ಕಡೆ", null, "a side"]] },
  "ಬಲಗಡೆ": { en: "the right side", parts: [["ಬಲ", null, "right; also: strength"], ["ಕಡೆ", null, "a side"]], note: "The right hand is the strong one, in Kannada as in many languages." },
  "ಶುಭಾಶಯ": { en: "good wishes", parts: [["ಶುಭ", null, "good, lucky (Sanskrit)"], ["ಆಶಯ", null, "a wish"]], note: "For any feast day." },
  "ದೀಪಾವಳಿ": { en: "Deepavali", parts: [["ದೀಪ", null, "a lamp (Sanskrit)"], ["ಆವಳಿ", null, "a row (Sanskrit)"]], note: "A row of lamps, shortened to Diwali in the north." },
  "ಯುಗಾದಿ": { en: "the Kannada New Year", parts: [["ಯುಗ", null, "an age (Sanskrit)"], ["ಆದಿ", null, "the beginning (Sanskrit)"]], note: "The beginning of an age." },
  "ದೇವಸ್ಥಾನ": { en: "a temple", parts: [["ದೇವ", null, "a god (Sanskrit)"], ["ಸ್ಥಾನ", null, "a place (Sanskrit)"]], note: "God's place. ದೇವ is from the same old root as Latin deus." },
  "ನಿಮಿಷ": { en: "a minute", parts: [["ನಿಮಿಷ", null, "a blink of the eye (Sanskrit)"]], note: "Once the time it takes to blink." },
  "ರೂಪಾಯಿ": { en: "a rupee", parts: [["ರೂಪ್ಯ", null, "silver, stamped (Sanskrit)"]], note: "A stamped piece of silver." },
  "ಆಸ್ಪತ್ರೆ": { en: "a hospital", parts: [["hospital", null, "from Portuguese or English"]], note: "It came by ship, and Kannada tongues made it their own." },
  "ಖುಷಿ": { en: "happiness", parts: [["khosh", null, "happy (Persian)"]], note: "Persian was the language of kings and offices in much of India, and it left cheerful words behind." },
};

// Word families: one piece, many words. Shown on the Words page.
window.ROOTS = [
  { root: "ವಾರ", en: "a day of the week", words: [["ಸೋಮವಾರ", null, "Monday"], ["ಬುಧವಾರ", null, "Wednesday"], ["ಶುಕ್ರವಾರ", null, "Friday"], ["ಭಾನುವಾರ", null, "Sunday"]] },
  { root: "ಮನೆ", en: "a house", words: [["ಅರಮನೆ", null, "a palace: king-house"], ["ಅಡುಗೆಮನೆ", null, "a kitchen: cooking-house"], ["ಸೆರೆಮನೆ", null, "a prison: catching-house"], ["ಮನೆಗೆ", null, "to the house, home"]] },
  { root: "ಕಾಲ", en: "time, a season", words: [["ಮಳೆಗಾಲ", null, "the rainy season"], ["ಚಳಿಗಾಲ", null, "winter: cold-time"], ["ಬೇಸಿಗೆಕಾಲ", null, "summer-time"], ["ಸಾಯಂಕಾಲ", null, "evening"]] },
  { root: "ನೋವು", en: "pain", words: [["ತಲೆನೋವು", null, "a headache"], ["ಹೊಟ್ಟೆನೋವು", null, "a stomach ache"], ["ಹಲ್ಲುನೋವು", null, "a toothache"], ["ಬೆನ್ನುನೋವು", null, "backache"]] },
  { root: "ಊರು", en: "a town, the place you belong to", words: [["ಬೆಂಗಳೂರು", null, "Bengaluru"], ["ಮೈಸೂರು", null, "Mysuru"], ["ಮಂಗಳೂರು", null, "Mangaluru"], ["ತುಮಕೂರು", null, "Tumakuru"]] },
  { root: "ಎ-, ಅ-, ಇ-", en: "which, that, this", words: [["ಎಲ್ಲಿ", null, "where"], ["ಅಲ್ಲಿ", null, "there"], ["ಇಲ್ಲಿ", null, "here"], ["ಎಷ್ಟು", null, "how much"], ["ಅಷ್ಟು", null, "that much"], ["ಇಷ್ಟು", null, "this much"]] },
  { root: "ಬೇಕು, ಬೇಡ", en: "wanted, not wanted", words: [["ಬೇಕು", null, "I want it"], ["ಬೇಕಾ", null, "do you want it?"], ["ಬೇಡ", null, "I don't want it"], ["ಹೋಗಬೇಕು", null, "I must go"], ["ಹೇಳಬೇಡ", null, "don't say"]] },
  { root: "ಹತ್ತು", en: "ten", words: [["ಹನ್ನೊಂದು", null, "eleven"], ["ಹನ್ನೆರಡು", null, "twelve"], ["ಇಪ್ಪತ್ತು", null, "twenty"], ["ಮೂವತ್ತು", null, "thirty"], ["ಐವತ್ತು", null, "fifty"]] },
  { root: "ಬೆಲ್ಲ", en: "jaggery, raw sugar", words: [["ಬೇವು ಬೆಲ್ಲ", null, "neem and jaggery: the bitter and the sweet of life, eaten on ಯುಗಾದಿ"], ["ಎಳ್ಳು ಬೆಲ್ಲ", null, "sesame and jaggery, shared on ಸಂಕ್ರಾಂತಿ"]] },
  { root: "ಇದೆ, ಇಲ್ಲ", en: "there is, there isn't", words: [["ಇದೆಯಾ", null, "is there?"], ["ಎಲ್ಲಿದೆ", null, "where is it?"], ["ಚೆನ್ನಾಗಿದೆ", null, "it's nice"], ["ದುಡ್ಡಿಲ್ಲ", null, "there is no money"], ["ಗೊತ್ತಿಲ್ಲ", null, "I don't know"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
