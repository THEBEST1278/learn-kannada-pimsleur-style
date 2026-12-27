// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Kannada, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["ಓಪನ್ ಇದೆ", null, "Open"],
    ["ಇವತ್ತು ಮುಚ್ಚಿದೆ", null, "Closed today"],
    ["ಹೊರಗೆ ಹೋಗೋ ದಾರಿ", null, "Exit"],
    ["ಟಾಯ್ಲೆಟ್", null, "Toilet"],
    ["ಮೆಡಿಕಲ್ ಶಾಪ್", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Asha introduces herself", kind: "An introduction", lines: [
    ["ನಮಸ್ಕಾರ! ನನ್ನ ಹೆಸರು ಆಶಾ.", null, "Hello! My name is Asha."],
    ["ನಾನು ಬೆಂಗಳೂರಲ್ಲಿ ಇದ್ದೀನಿ.", null, "I live in Bengaluru."],
    ["ನನಗೆ ಮೂವತ್ತು ವರ್ಷ, ನಾನು ಟೀಚರ್.", null, "I'm thirty, and I'm a teacher."],
    ["ನನಗೆ ಮದುವೆ ಆಗಿದೆ, ಇಬ್ಬರು ಮಕ್ಕಳಿದ್ದಾರೆ.", null, "I'm married and I have two children."],
    ["ನನಗೆ ಮ್ಯೂಸಿಕ್ ಇಷ್ಟ.", null, "I like music."],
  ], questions: [
    ["How old is Asha?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["ನಮಸ್ಕಾರ! ಸಾರಿ, ಲೇಟ್ ಆಯ್ತು.", null, "Hi! Sorry, I'm late."],
    ["ತುಂಬಾ ಮಳೆ ಬರ್ತಾ ಇದೆ.", null, "It's raining a lot."],
    ["ನಾನು ಬಸ್ಸಲ್ಲಿ ಇದ್ದೀನಿ.", null, "I'm on the bus."],
    ["ಹತ್ತು ನಿಮಿಷದಲ್ಲಿ ಕೆಫೆಗೆ ಬರ್ತೀನಿ.", null, "I'll be at the café in ten minutes."],
    ["ನನಗೆ ತುಂಬಾ ಹಸಿವಾಗ್ತಾ ಇದೆ! ಆಮೇಲೆ ಸಿಗೋಣ!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["ಮಾರ್ಕೆಟ್ಟಿಗೆ ಹೋಗು, ಪ್ಲೀಸ್.", null, "Please go to the market."],
    ["ನಮಗೆ ಬ್ರೆಡ್, ಹಾಲು, ಮೊಟ್ಟೆ ಬೇಕು.", null, "We need bread, milk and eggs."],
    ["ಒಂದು ಕೆಜಿ ಟೊಮೆಟೊ ಕೂಡ ಬೇಕು.", null, "And a kilo of tomatoes."],
    ["ಮೀನು ತಗೋಬೇಡ, ತುಂಬಾ ದುಬಾರಿ.", null, "Don't buy fish: it's too expensive."],
    ["ಥ್ಯಾಂಕ್ಸ್! ಸಾಯಂಕಾಲ ಸಿಗೋಣ.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Mysuru", kind: "A message", lines: [
    ["ನಮಸ್ಕಾರ! ನಾನು ಈಗ ಮೈಸೂರಲ್ಲಿ ಇದ್ದೀನಿ.", null, "Hi! I'm in Mysuru now."],
    ["ಇಲ್ಲಿಗೆ ಇದೇ ಮೊದಲ ಸಲ ಬಂದಿದ್ದೀನಿ, ತುಂಬಾ ಸುಂದರವಾಗಿದೆ.", null, "This is my first time here, and it's very beautiful."],
    ["ನಿನ್ನೆ ಮ್ಯೂಸಿಯಂಗೆ ಹೋದೆ.", null, "Yesterday I went to the museum."],
    ["ಊಟ ತುಂಬಾ ಚೆನ್ನಾಗಿದೆ, ಅಗ್ಗವಾಗಿದೆ.", null, "The food is very good, and it's cheap."],
    ["ನಾಳೆ ಮಳೆ ಬರುತ್ತೆ, ಅದಕ್ಕೆ ಹೋಟೆಲಲ್ಲಿ ಇರ್ತೀನಿ.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["ನಿನ್ನನ್ನ ತುಂಬಾ ಮಿಸ್ ಮಾಡ್ತಾ ಇದ್ದೀನಿ!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["ನಮಸ್ಕಾರ ಪುಟ್ಟಾ! ಇವತ್ತು ಹೇಗಿದ್ದೀಯಾ?", null, "Hello, my dear! How are you today?"],
    ["ನಿನಗೆ ಜ್ವರ ಬಂದಿದೆ ಅಂತ ಅಮ್ಮ ಹೇಳಿದ್ರು.", null, "Your mum says you have a fever."],
    ["ಟೀ ಕುಡಿ, ಚೆನ್ನಾಗಿ ಮಲಗು.", null, "Drink tea and sleep a lot."],
    ["ನಾಳೆ ಕೆಲಸಕ್ಕೆ ಹೋಗಬೇಡ.", null, "Don't go to work tomorrow."],
    ["ನಿನಗೋಸ್ಕರ ಪ್ರಾರ್ಥನೆ ಮಾಡ್ತೀನಿ.", null, "I'm praying for you."],
    ["ಬೇಗ ಹುಷಾರಾಗು! ದೇವರು ಒಳ್ಳೇದು ಮಾಡಲಿ!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["ಒಂದು ದಿನ ರಾಧಾ ಮಾರ್ಕೆಟ್ಟಿಗೆ ಹೋದಳು.", null, "One day Radha went to the market."],
    ["ಇದ್ದಕ್ಕಿದ್ದ ಹಾಗೆ \"ನನ್ನ ಪರ್ಸ್ ಎಲ್ಲಿ?\" ಅಂದಳು.", null, "Suddenly she said: “Where is my wallet?”"],
    ["ಅವಳಿಗೆ ತುಂಬಾ ಚಿಂತೆ ಆಯ್ತು.", null, "She was very worried."],
    ["ಒಬ್ಬ ಮನುಷ್ಯ \"ಇದು ನಿಮ್ಮ ಪರ್ಸಾ?\" ಅಂದ.", null, "A man said: “Is this your wallet?”"],
    ["\"ಹೌದು! ಥ್ಯಾಂಕ್ಸ್!\" ಅಂದಳು ರಾಧಾ.", null, "“Yes! Thank you!” said Radha."],
    ["ಕೊನೆಗೆ ಅವಳಿಗೆ ಖುಷಿ ಆಯ್ತು. \"ದೇವರ ದಯೆ!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Radha go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
