# Checking the Kannada: a guide for native speakers

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches everyday spoken Kannada: *ನೀವು* with strangers, *ನೀನು* with friends, and the English words people really use. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*ನನ್ನ ಹೆಸರು* → *nanna hesaru*). It is made by rules in [app/lang.js](../app/lang.js): if a word comes out wrong, add it to the `SAID` table there.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The Letters tab** in [app/letters.js](../app/letters.js) and [app/tones.js](../app/tones.js): the key words, how
  each sound is described for an English speaker, and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js).
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| the spelling | Kannada is written here as it is spoken (*ಮಾಡ್ತಾ ಇದ್ದೀನಿ*, *ಆದ್ರೆ*, *ಯಾಕಂದ್ರೆ*). Is it how you would write a message to a friend? |
| `nice-to-meet` | *ನಿಮ್ಮನ್ನ ಭೇಟಿ ಆಗಿದ್ದು ಖುಷಿ ಆಯ್ತು*: natural, or something shorter? |
| `excuse-me` | *ಸರ್* and *ಮೇಡಂ* to any stranger: fine outside Bengaluru too? |
| `cheap`, `expensive` | *ಅಗ್ಗ*, *ದುಬಾರಿ*: what people say in a shop? |
| `i-can` | *ನನ್ನಿಂದ ಆಗುತ್ತೆ* |
| `last-price` | *ಕೊನೆ ರೇಟ್ ಎಷ್ಟು?* |
| `half-past`, `quarter-to` | *ಮೂರೂವರೆ*, *ಮೂರೂ ಮುಕ್ಕಾಲು* |
| `later` | *ಸ್ವಲ್ಪ ಹೊತ್ತು ಬಿಟ್ಟು* |
| `love-you`, `miss-you` | natural, or do people only say it in English? |
| `help` | *ಕಾಪಾಡಿ!*: what people really shout? |
| `god-willing`, `god-bless`, `thank-god` | The faith unit: *ದೇವರು ಮನಸ್ಸು ಮಾಡಿದ್ರೆ*, *ದೇವರು ಒಳ್ಳೇದು ಮಾಡಲಿ*, *ದೇವರ ದಯೆ*. Is it what believers say, and fair to everyone? |
| `congrats` | *ಅಭಿನಂದನೆಗಳು*, or the English word? |
| `leave-me` | *ನನ್ನನ್ನ ನನ್ನ ಪಾಡಿಗೆ ಬಿಡಿ* |
| `maybe-tomorrow` | *ನಾಳೆ ಬಂದ್ರೂ ಬರಬಹುದು* |
| `sleeping` | *ಪಾಪು ಮಲಗಿದೆ* |
| `anything-cheaper` | *ಇನ್ನೂ ಕಡಿಮೆ ರೇಟಿಂದು ಇದೆಯಾ?* |
| Long and short, Tricky sounds | Can you hear every pair in the two computer voices, above all *ಬೆಲೆ* / *ಬೆಳೆ*? |
| `ondu`, `satya`, `kalabeda` (songs) | The words as you learned them at school? |
| `psalm` | Psalm 23 in our own plain words, not from a printed Bible: is it natural and faithful? |
