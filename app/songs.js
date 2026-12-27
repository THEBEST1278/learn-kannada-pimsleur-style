// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Kannada), en (meaning), gloss: [English, Kannada] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: "hale",
    title: "ಹಳೆ, ಹಾಳೆ",
    titleEn: "Short and long",
    artist: "A chant · written for this app",
    source: '',
    video: '',
    about: "A long vowel lasts twice as long as a short one, and makes a different word. Clap once for short, and draw your hands apart for long.",
    sections: [
      { name: "Chant", lines: [
        { th: "ಹಳೆ, ಹಾಳೆ", en: "old, a sheet of paper", gloss: [["old", "ಹಳೆ"], ["a sheet of paper", "ಹಾಳೆ"]] },
        { th: "ಬಲ, ಬಾಲ", en: "strength, a tail", gloss: [["strength", "ಬಲ"], ["a tail", "ಬಾಲ"]] },
        { th: "ಬಳೆ, ಬಾಳೆ", en: "a bangle, a banana plant", gloss: [["a bangle", "ಬಳೆ"], ["a banana plant", "ಬಾಳೆ"]] },
        { th: "ಕೊಡು, ಕೋಡು", en: "give, a horn", gloss: [["give", "ಕೊಡು"], ["a horn", "ಕೋಡು"]] },
      ] },
    ],
    words: [
      { id: "song-tail", en: "a tail", th: "ಬಾಲ." },
      { id: "song-bangle", en: "a bangle", th: "ಬಳೆ." },
    ],
  },
  {
    id: "ondu",
    title: "ಒಂದು ಎರಡು, ಬಾಳೆಲೆ ಹರಡು",
    titleEn: "One, two, spread the banana leaf",
    artist: "Counting rhyme · traditional",
    source: yt("ಒಂದು ಎರಡು ಬಾಳೆಲೆ ಹರಡು"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Every child in Karnataka counts to ten with this lunch: the leaf is spread, the rice comes, the soup, the greens, and at ten the leaf is folded and gone.",
    sections: [
      { name: "Rhyme", lines: [
        { th: "ಒಂದು, ಎರಡು, ಬಾಳೆಲೆ ಹರಡು", en: "One, two, spread the banana leaf", gloss: [["One", "ಒಂದು"], ["two", "ಎರಡು"], ["spread", "ಹರಡು"], ["banana leaf", "ಬಾಳೆಲೆ"]] },
        { th: "ಮೂರು, ನಾಲ್ಕು, ಅನ್ನ ಹಾಕು", en: "Three, four, serve the rice", gloss: [["Three", "ಮೂರು"], ["four", "ನಾಲ್ಕು"], ["serve", "ಹಾಕು"], ["rice", "ಅನ್ನ"]] },
        { th: "ಐದು, ಆರು, ಬೇಳೆ ಸಾರು", en: "Five, six, lentil soup", gloss: [["Five", "ಐದು"], ["six", "ಆರು"], ["lentil", "ಬೇಳೆ"], ["soup", "ಸಾರು"]] },
        { th: "ಏಳು, ಎಂಟು, ಪಲ್ಯಕೆ ದಂಟು", en: "Seven, eight, greens for the side dish", gloss: [["Seven", "ಏಳು"], ["eight", "ಎಂಟು"], ["greens", "ದಂಟು"], ["for the side dish", "ಪಲ್ಯಕೆ"]] },
        { th: "ಒಂಬತ್ತು, ಹತ್ತು, ಎಲೆ ಮುದುರೆತ್ತು", en: "Nine, ten, fold the leaf and take it away", gloss: [["Nine", "ಒಂಬತ್ತು"], ["ten", "ಹತ್ತು"], ["fold take it away", "ಮುದುರೆತ್ತು"], ["leaf", "ಎಲೆ"]] },
      ] },
    ],
    words: [
      { id: "song-leaf", en: "a leaf", th: "ಎಲೆ." },
      { id: "song-banana-leaf", en: "a banana leaf", th: "ಬಾಳೆಲೆ." },
      { id: "song-serve", en: "serve the rice! (to a friend)", th: "ಅನ್ನ ಹಾಕು!" },
    ],
  },
  {
    id: "satya",
    title: "ಪುಣ್ಯಕೋಟಿ",
    titleEn: "Punyakoti, the cow who kept her word",
    artist: "From the cow's song, ಗೋವಿನ ಹಾಡು · traditional",
    source: yt("ಧರಣಿ ಮಂಡಲ ಮಧ್ಯದೊಳಗೆ ಪುಣ್ಯಕೋಟಿ"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "A tiger catches the cow Punyakoti. She asks to feed her calf one last time, promises to come back, and does. The tiger cannot eat someone so true. These are the lines all of Karnataka knows by heart.",
    sections: [
      { name: "The cow's words", lines: [
        { th: "ಸತ್ಯವೆಂಬುದೆ ತಂದೆ ತಾಯಿ,", en: "Truth is father and mother,", gloss: [["Truth", "ಸತ್ಯವೆಂಬುದೆ"], ["father", "ತಂದೆ"], ["mother", "ತಾಯಿ"]] },
        { th: "ಸತ್ಯವೆಂಬುದೆ ಬಂಧು ಬಳಗ.", en: "truth is family and friends.", gloss: [["truth", "ಸತ್ಯವೆಂಬುದೆ"], ["family", "ಬಂಧು"], ["friends", "ಬಳಗ"]] },
        { th: "ಸತ್ಯವಾಕ್ಯಕೆ ತಪ್ಪಿ ನಡೆದರೆ", en: "If we go against a true word", gloss: [["a true word", "ಸತ್ಯವಾಕ್ಯಕೆ"], ["against", "ತಪ್ಪಿ"], ["If we go", "ನಡೆದರೆ"]] },
        { th: "ಮೆಚ್ಚನಾ ಪರಮಾತ್ಮನು.", en: "God will not be pleased.", gloss: [["God", "ಪರಮಾತ್ಮನು"], ["will not be pleased", "ಮೆಚ್ಚನಾ"]] },
      ] },
    ],
    words: [
      { id: "song-truth", en: "truth", th: "ಸತ್ಯ." },
      { id: "song-father-mother", en: "father and mother (in books and songs)", th: "ತಂದೆ ತಾಯಿ." },
      { id: "song-relatives", en: "relatives and friends", th: "ಬಂಧು ಬಳಗ." },
    ],
  },
  {
    id: "kalabeda",
    title: "ಕಳಬೇಡ, ಕೊಲಬೇಡ",
    titleEn: "Do not steal, do not kill",
    artist: "Basavanna · 12th century",
    source: yt("ಕಳಬೇಡ ಕೊಲಬೇಡ ಬಸವಣ್ಣ ವಚನ"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Basavanna was a king's minister who taught that all people are equal, in short plain poems called ವಚನ, sayings. This one is learned in every school. It is all made of ಬೇಡ, don't.",
    sections: [
      { name: "Saying", lines: [
        { th: "ಕಳಬೇಡ, ಕೊಲಬೇಡ,", en: "Do not steal, do not kill,", gloss: [["Do not steal", "ಕಳಬೇಡ"], ["do not kill", "ಕೊಲಬೇಡ"]] },
        { th: "ಹುಸಿಯ ನುಡಿಯಲು ಬೇಡ,", en: "do not speak a lie,", gloss: [["do not", "ಬೇಡ"], ["speak", "ನುಡಿಯಲು"], ["a lie", "ಹುಸಿಯ"]] },
        { th: "ಮುನಿಯಬೇಡ,", en: "do not be angry,", gloss: [["do not be angry", "ಮುನಿಯಬೇಡ"]] },
        { th: "ಅನ್ಯರಿಗೆ ಅಸಹ್ಯ ಪಡಬೇಡ,", en: "do not despise others,", gloss: [["do not", "ಪಡಬೇಡ"], ["despise", "ಅಸಹ್ಯ"], ["others", "ಅನ್ಯರಿಗೆ"]] },
        { th: "ತನ್ನ ಬಣ್ಣಿಸಬೇಡ,", en: "do not praise yourself,", gloss: [["do not praise", "ಬಣ್ಣಿಸಬೇಡ"], ["yourself", "ತನ್ನ"]] },
        { th: "ಇದಿರ ಹಳಿಯಲು ಬೇಡ.", en: "do not blame the one before you.", gloss: [["do not", "ಬೇಡ"], ["blame", "ಹಳಿಯಲು"], ["the one before you", "ಇದಿರ"]] },
        { th: "ಇದೇ ಅಂತರಂಗ ಶುದ್ಧಿ,", en: "This is purity within,", gloss: [["This", "ಇದೇ"], ["purity", "ಶುದ್ಧಿ"], ["within", "ಅಂತರಂಗ"]] },
        { th: "ಇದೇ ಬಹಿರಂಗ ಶುದ್ಧಿ.", en: "this is purity without.", gloss: [["this", "ಇದೇ"], ["purity", "ಶುದ್ಧಿ"], ["without", "ಬಹಿರಂಗ"]] },
      ] },
    ],
    words: [
      { id: "song-lie", en: "a lie", th: "ಸುಳ್ಳು." },
      { id: "song-dont-be-angry", en: "don't be angry! (to a friend)", th: "ಕೋಪ ಮಾಡ್ಕೋಬೇಡ!" },
      { id: "song-saying", en: "a saying of the old poets", th: "ವಚನ." },
    ],
  },
  {
    id: "psalm",
    title: "ದೇವರು ನನ್ನ ಕುರುಬ",
    titleEn: "Psalm 23",
    artist: "Psalm 23 · in plain Kannada, written for this course",
    source: '',
    video: '',
    about: "The Lord is my shepherd, in simple words of today. Read slowly, and let each phrase rest.",
    sections: [
      { name: "Verses 1 to 3", lines: [
        { th: "ದೇವರು ನನ್ನ ಕುರುಬ,", en: "God is my shepherd,", gloss: [["God", "ದೇವರು"], ["my", "ನನ್ನ"], ["shepherd", "ಕುರುಬ"]] },
        { th: "ನನಗೆ ಏನೂ ಕಡಿಮೆ ಇಲ್ಲ.", en: "I lack nothing.", gloss: [["I", "ನನಗೆ"], ["nothing", "ಏನೂ"], ["lack", "ಕಡಿಮೆ ಇಲ್ಲ"]] },
        { th: "ಹಸಿರು ಹುಲ್ಲಿನಲ್ಲಿ ನನ್ನನ್ನು ಮಲಗಿಸುತ್ತಾನೆ,", en: "He lets me lie down in green grass,", gloss: [["me", "ನನ್ನನ್ನು"], ["He lets lie down", "ಮಲಗಿಸುತ್ತಾನೆ"], ["green", "ಹಸಿರು"], ["grass", "ಹುಲ್ಲಿನಲ್ಲಿ"]] },
        { th: "ಶಾಂತವಾದ ನೀರಿನ ಹತ್ತಿರ ನಡೆಸುತ್ತಾನೆ.", en: "He leads me beside quiet water.", gloss: [["He leads", "ನಡೆಸುತ್ತಾನೆ"], ["beside", "ಹತ್ತಿರ"], ["quiet", "ಶಾಂತವಾದ"], ["water", "ನೀರಿನ"]] },
        { th: "ನನ್ನ ಮನಸ್ಸಿಗೆ ಹೊಸ ಬಲ ಕೊಡುತ್ತಾನೆ.", en: "He gives my heart new strength.", gloss: [["He gives", "ಕೊಡುತ್ತಾನೆ"], ["my", "ನನ್ನ"], ["heart", "ಮನಸ್ಸಿಗೆ"], ["new", "ಹೊಸ"], ["strength", "ಬಲ"]] },
      ] },
    ],
    words: [
      { id: "song-shepherd", en: "a shepherd", th: "ಕುರುಬ." },
      { id: "song-grass", en: "green grass", th: "ಹಸಿರು ಹುಲ್ಲು." },
      { id: "song-heart", en: "the mind, the heart", th: "ಮನಸ್ಸು." },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
