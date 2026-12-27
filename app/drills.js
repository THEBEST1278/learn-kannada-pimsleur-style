// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Kannada, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S("greetings", ["ನಮಸ್ಕಾರ! ಚೆನ್ನಾಗಿದ್ದೀರಾ?", "Hello! Are you well?"], ["ನನ್ನ ಹೆಸರು ಗಿರೀಶ್.", "My name is Girish."], ["ಥ್ಯಾಂಕ್ಸ್, ಚೆನ್ನಾಗಿದ್ದೀನಿ.", "Thank you, I'm fine."], ["ಗುಡ್ ನೈಟ್, ಅಮ್ಮ.", "Good night, mum."]),
  S("getting-by", ["ನನಗೆ ಇಂಗ್ಲಿಷ್ ಬರುತ್ತೆ.", "I know English."], ["ನನಗೆ ಕನ್ನಡ ಬರಲ್ಲ.", "I don't know Kannada."], ["ನಿಧಾನವಾಗಿ ಇನ್ನೊಂದು ಸಲ ಹೇಳಿ.", "Please say it again slowly."], ["ಅರ್ಥ ಆಯ್ತಾ?", "Do you understand?"]),
  S("numbers", ["ನನಗೆ ಇಪ್ಪತ್ತು ವರ್ಷ.", "I'm twenty."], ["ಎಷ್ಟು? ಐದಾ?", "How many? Five?"], ["ಮೂರು, ನಾಲ್ಕು, ಏಳು.", "Three, four, seven."], ["ನೂರ ಒಂದು.", "A hundred and one."]),
  S("money", ["ಇದು ತುಂಬಾ ಅಗ್ಗ.", "This is very cheap."], ["ನನ್ನ ಹತ್ರ ಕಾರ್ಡ್ ಇಲ್ಲ.", "I don't have a card."], ["ಐವತ್ತು ರೂಪಾಯಿ ಕೊಡಿ.", "Give me fifty rupees, please."], ["ಅದು ಎಷ್ಟು?", "How much is that?"]),
  S("want-have-can", ["ನನಗೆ ಕಾಫಿ ಬೇಡ.", "I don't want coffee."], ["ನಿಮಗೆ ಟೈಮ್ ಇದೆಯಾ?", "Do you have time?"], ["ನಾನು ಈಗ ಹೋಗಬೇಕು.", "I have to go now."], ["ನನಗೆ ಟೀ ಇಷ್ಟ.", "I like tea."]),
  S("question-words", ["ಅವರು ಎಲ್ಲಿ?", "Where is he? (politely)"], ["ಅದು ಏನು?", "What is that?"], ["ಯಾಕೆ ಹೋಗ್ತಾ ಇದ್ದೀರಾ?", "Why are you going?"], ["ಯಾವಾಗ ಬರ್ತೀಯಾ?", "When are you coming? (to a friend)"]),
  S("cafe", ["ಎರಡು ಕಾಫಿ ಕೊಡಿ.", "Two coffees, please."], ["ಕಾಫಿ ತಣ್ಣಗಿದೆ.", "The coffee is cold."], ["ನೀರು ಬೇಡ, ಟೀ ಕೊಡಿ.", "No water, tea please."], ["ಟೀ ತುಂಬಾ ಚೆನ್ನಾಗಿದೆ.", "The tea is very good."]),
  S("food", ["ನಾನು ಅನ್ನ ತಿನ್ನಲ್ಲ.", "I don't eat rice."], ["ಮೀನು ತುಂಬಾ ಚೆನ್ನಾಗಿದೆ.", "The fish is very good."], ["ಇನ್ನು ಸ್ವಲ್ಪ ಸಾರು ಹಾಕಿ.", "A little more saaru, please."], ["ನನಗೆ ಸಿಹಿ ತಿಂಡಿ ಇಷ್ಟ.", "I like sweets."]),
  S("market", ["ಟೊಮೆಟೊ ಎಷ್ಟು?", "How much are the tomatoes?"], ["ಕೆಂಪು ಬಣ್ಣ ಇದೆಯಾ?", "Do you have a red one?"], ["ಅದನ್ನ ತಗೋತೀನಿ.", "I'll take that one."], ["ನಾಳೆ ಅಂಗಡಿ ಓಪನ್ ಇದೆಯಾ?", "Is the shop open tomorrow?"]),
  S("directions", ["ದೇವಸ್ಥಾನ ಹತ್ತಿರದಲ್ಲೇ ಇದೆ.", "The temple is nearby."], ["ಬಲಕ್ಕೆ ತಿರುಗಿ, ಆಮೇಲೆ ನೇರವಾಗಿ ಹೋಗಿ.", "Turn right, then go straight."], ["ಸ್ಟೇಷನ್ ತುಂಬಾ ದೂರ ಇದೆ.", "The station is very far."], ["ಅಲ್ಲಿ ಅಲ್ಲ, ಇಲ್ಲಿ.", "Not there: here."]),
  S("transport", ["ಈ ಬಸ್ ಬೆಂಗಳೂರಿಗೆ ಹೋಗುತ್ತಾ?", "Does this bus go to Bengaluru?"], ["ಟ್ರೇನ್ ಯಾವಾಗ ಬರುತ್ತೆ?", "When will the train come?"], ["ಆಟೋದಲ್ಲಿ ಹತ್ತು ನಿಮಿಷ.", "Ten minutes by auto."], ["ಅಲ್ಲಿ ನಿಲ್ಲಿಸಿ.", "Stop there, please."]),
  S("airport", ["ನನ್ನ ಫ್ಲೈಟ್ ನಾಳೆ.", "My flight is tomorrow."], ["ಒಂದು ವಾರ ಇಲ್ಲಿ ಇರ್ತೀನಿ.", "I'll be here a week."], ["ನನ್ನ ಬ್ಯಾಗ್ ಎಲ್ಲಿದೆ?", "Where is my bag?"], ["ಕೆಲಸಕ್ಕೆ ಬಂದಿಲ್ಲ.", "I haven't come for work."]),
  S("hotel", ["ರೂಮ್ ತುಂಬಾ ಚಿಕ್ಕದು.", "The room is very small."], ["ಕೀ ಎಲ್ಲಿದೆ?", "Where is the key?"], ["ಬಿಸಿ ನೀರು ಇದೆಯಾ?", "Is there hot water?"], ["ಎರಡು ರಾತ್ರಿಗೆ ರೂಮ್ ಬೇಕು.", "I want a room for two nights."]),
  S("about-you", ["ನಾನು ಬೆಂಗಳೂರಲ್ಲಿ ಇದ್ದೀನಿ.", "I live in Bengaluru."], ["ನೀವು ಸ್ಟೂಡೆಂಟಾ?", "Are you a student?"], ["ನನಗೆ ಕನ್ನಡ ತುಂಬಾ ಇಷ್ಟ.", "I like Kannada very much."], ["ನಿಮಗೆ ಮದುವೆ ಆಗಿದೆಯಾ?", "Are you married?"]),
  S("family", ["ನಮ್ಮ ಅಪ್ಪ ಡಾಕ್ಟರ್.", "My dad is a doctor."], ["ನನಗೆ ಅಕ್ಕ ಇಲ್ಲ.", "I don't have an elder sister."], ["ಇವನು ನನ್ನ ತಮ್ಮ.", "This is my younger brother."], ["ಅಜ್ಜಿ ಎಲ್ಲಿ?", "Where is grandma?"]),
  S("free-time", ["ನಾನು ಪ್ರತಿ ದಿನ ವಾಕಿಂಗ್ ಹೋಗ್ತೀನಿ.", "I go for a walk every day."], ["ನಿಮಗೆ ಈಜೋಕೆ ಬರುತ್ತಾ?", "Do you know how to swim?"], ["ನನಗೆ ಕ್ರಿಕೆಟ್ ಇಷ್ಟ ಇಲ್ಲ.", "I don't like cricket."], ["ಹಾಡು ಕೇಳೋಣ್ವಾ?", "Shall we listen to some songs?"]),
  S("days", ["ಇವತ್ತು ಶುಕ್ರವಾರ.", "Today is Friday."], ["ನಾಳೆ ರಜಾ ಅಲ್ಲ.", "Tomorrow isn't a holiday."], ["ಬೆಳಿಗ್ಗೆ ಕೆಲಸ ಮಾಡ್ತೀನಿ.", "I work in the morning."], ["ನಾಡಿದ್ದು ಸಿಗೋಣ.", "See you the day after tomorrow."]),
  S("telling-time", ["ಈಗ ಎರಡು ಗಂಟೆ.", "It's two o'clock now."], ["ಟ್ರೇನ್ ನಾಲ್ಕೂವರೆಗೆ.", "The train is at half past four."], ["ಹತ್ತು ನಿಮಿಷದಲ್ಲಿ ಬರ್ತೀನಿ.", "I'm coming in ten minutes."], ["ಲೇಟ್ ಆಯ್ತು, ಹೋಗೋಣ.", "It's late, let's go."]),
  S("weather", ["ನಿನ್ನೆ ತುಂಬಾ ಚಳಿ ಇತ್ತು.", "It was very cold yesterday."], ["ನಾಳೆ ಮಳೆ ಬರುತ್ತೆ.", "It will rain tomorrow."], ["ಈಗ ಬಿಸಿಲು ಇಲ್ಲ.", "There's no sun now."], ["ನನಗೆ ಮಳೆ ಇಷ್ಟ.", "I like the rain."]),
  S("feelings", ["ಸುಸ್ತಾಗಿದೆಯಾ?", "Are you tired?"], ["ನಾನು ಇವತ್ತು ಬ್ಯುಸಿ ಇಲ್ಲ.", "I'm not busy today."], ["ನನಗೆ ತುಂಬಾ ಭಯ ಆಗ್ತಾ ಇದೆ.", "I'm very scared."], ["ಅಮ್ಮನಿಗೆ ನಿದ್ದೆ ಬರ್ತಾ ಇದೆ.", "Mum is sleepy."]),
  S("health", ["ಹೊಟ್ಟೆ ನೋಯ್ತಾ ಇಲ್ಲ.", "My stomach doesn't hurt."], ["ಡಾಕ್ಟರ್ ಎಲ್ಲಿ?", "Where is the doctor?"], ["ನಾನು ಆಸ್ಪತ್ರೆಗೆ ಹೋಗಬೇಕು.", "I have to go to the hospital."], ["ಜ್ವರ ಇದೆಯಾ?", "Do you have a fever?"]),
  S("phone", ["ನನ್ನ ಫೋನ್ ನಂಬರ್ ಬರ್ಕೊಳ್ಳಿ.", "Write down my phone number."], ["ಆಮೇಲೆ ಮೆಸೇಜ್ ಕಳಿಸ್ತೀನಿ.", "I'll send a message later."], ["ನೀವು ಹೇಳೋದು ಕೇಳಿಸ್ತಾ ಇಲ್ಲ.", "I can't hear what you're saying."], ["ಯಾರು? ಗಿರೀಶಾ?", "Who is it? Girish?"]),
  S("city", ["ದೇವಸ್ಥಾನ ಎಲ್ಲಿದೆ?", "Where is the temple?"], ["ಬೆಂಗಳೂರು ತುಂಬಾ ಸುಂದರವಾದ ಊರು.", "Bengaluru is a very beautiful city."], ["ಮಾರ್ಕೆಟ್ ಹತ್ತಿರದಲ್ಲೇ ಇದೆ.", "The market is nearby."], ["ಇಲ್ಲಿ ಫೋಟೋ ತೆಗೀಬೇಡಿ.", "Please don't take photos here."]),
  S("faith", ["ಅಮ್ಮ ದೇವರನ್ನ ನಂಬ್ತಾರೆ.", "Mum believes in God."], ["ನಾಳೆ ಕ್ರಿಸ್ಮಸ್.", "Tomorrow is Christmas."], ["ಈ ದೇವಸ್ಥಾನ ತುಂಬಾ ಸುಂದರವಾಗಿದೆ.", "This temple is very beautiful."], ["ನಾವು ಚರ್ಚಿಗೆ ಹೋಗ್ತಾ ಇದ್ದೀವಿ.", "We're going to church."]),
  S("reactions", ["ನಿಜವಾಗ್ಲೂ? ಸೂಪರ್!", "Really? Super!"], ["ಹಾಗೆ ಅಲ್ಲ.", "It's not like that."], ["ಅಯ್ಯೋ, ಏನಾಯ್ತು?", "Oh no, what happened?"], ["ನಾಳೆ ಇರಬಹುದು.", "Maybe it's tomorrow."]),
  S("home", ["ಅಡುಗೆಮನೆ ಎಲ್ಲಿದೆ?", "Where is the kitchen?"], ["ಊಟ ತುಂಬಾ ಚೆನ್ನಾಗಿದೆ.", "The food is very good."], ["ನಮ್ಮ ಮನೆ ಚಿಕ್ಕದು.", "My house is small."], ["ಕಾಫಿ ರೆಡಿ!", "The coffee is ready!"]),
  S("problems", ["ನನ್ನ ಬ್ಯಾಗ್ ಕಳೆದು ಹೋಗಿದೆ.", "My bag is lost."], ["ಪೊಲೀಸ್ ಕರೀರಿ!", "Call the police!"], ["ಫೋನ್ ಕೆಲಸ ಮಾಡ್ತಾ ಇಲ್ಲ.", "The phone isn't working."], ["ಇಲ್ಲಿ ಕರೆಂಟ್ ಇಲ್ಲ.", "There's no power here."]),
  S("opinions", ["ನನಗೆ ಅದು ಇಷ್ಟ ಆಗ್ಲಿಲ್ಲ.", "I didn't like that."], ["ಕನ್ನಡ ಕಷ್ಟ ಅಲ್ಲ.", "Kannada isn't difficult."], ["ನೀವು ಹೇಳೋದು ತಪ್ಪು.", "What you say is wrong."], ["ಇದು ತುಂಬಾ ಮುಖ್ಯ.", "This is very important."]),
  S("work", ["ಎಂಟು ಗಂಟೆಗೆ ಕೆಲಸ ಶುರು ಆಗುತ್ತೆ.", "Work starts at eight."], ["ಇವತ್ತು ಕೆಲಸ ಇಲ್ಲ.", "There's no work today."], ["ಎರಡು ಗಂಟೆಗೆ ಮೀಟಿಂಗ್ ಇದೆ.", "There's a meeting at two."], ["ನನ್ನ ಬಾಸ್ ತುಂಬಾ ಒಳ್ಳೆಯವರು.", "My boss is very nice."]),
  S("describing", ["ಈ ರೂಮ್ ತುಂಬಾ ದೊಡ್ಡದು.", "This room is very big."], ["ನನ್ನ ಕಾರ್ ಹಳೇದು.", "My car is old."], ["ನೀರು ತಣ್ಣಗಿದೆ.", "The water is cold."], ["ಮನೆ ಕ್ಲೀನಾಗಿದೆ.", "The house is clean."]),
  S("past", ["ನಿನ್ನೆ ಮಾರ್ಕೆಟ್ಟಿಗೆ ಹೋದೆ.", "Yesterday I went to the market."], ["ನಾವು ಮೀನು ತಿಂದ್ವಿ.", "We ate fish."], ["ನಿನ್ನೆ ಎಲ್ಲಿದ್ರಿ?", "Where were you yesterday?"], ["ನಾನು ಒಂದು ಪುಸ್ತಕ ಓದಿದೆ.", "I read a book."]),
  S("future", ["ನಾಳೆ ಫೋನ್ ಮಾಡ್ತೀನಿ.", "I'll call tomorrow."], ["ಶನಿವಾರ ಹೋಗೋಣ.", "Let's go on Saturday."], ["ನೀವು ಬರಲ್ವಾ?", "Won't you come?"], ["ಮುಂದಿನ ವರ್ಷ ಬೆಂಗಳೂರಲ್ಲಿ ಇರ್ತೀನಿ.", "Next year I'll be in Bengaluru."]),
  S("doing-now", ["ಅಮ್ಮ ಏನು ಮಾಡ್ತಾ ಇದ್ದಾರೆ?", "What is mum doing?"], ["ಹಾಡು ಕೇಳ್ತಾ ಇದ್ದೀನಿ.", "I'm listening to songs."], ["ಮಕ್ಕಳು ಆಟ ಆಡ್ತಾ ಇದ್ದಾರೆ.", "The children are playing."], ["ಅವನು ಮಲಗಿದ್ದಾನೆ.", "He's sleeping."]),
  S("comparing", ["ಇದು ಅದಕ್ಕಿಂತ ಅಗ್ಗ.", "This is cheaper than that."], ["ಬೆಂಗಳೂರು ಮೈಸೂರಿಗಿಂತ ದೊಡ್ಡದು.", "Bengaluru is bigger than Mysuru."], ["ನಮ್ಮ ಅಣ್ಣ ನನಗಿಂತ ಉದ್ದ ಇದ್ದಾನೆ.", "My elder brother is taller than me."], ["ಇದು ಅದು ಒಂದೇ.", "This one and that one are the same."]),
  S("connectors", ["ಸುಸ್ತಾಗಿದೆ, ಆದ್ರೆ ಖುಷಿ ಆಗಿದೆ.", "I'm tired, but I'm happy."], ["ಮಳೆ ಬರ್ತಾ ಇದೆ, ಅದಕ್ಕೆ ಮನೆಯಲ್ಲಿದ್ದೀನಿ.", "It's raining, so I'm at home."], ["ಟೈಮ್ ಇದ್ರೆ ಸಿನಿಮಾ ನೋಡೋಣ.", "If there's time, let's see a film."], ["ಅವರೂ ಬರ್ತಾ ಇದ್ದಾರೆ.", "They're coming too."]),
  S("story", ["ಒಂದು ದಿನ ಒಬ್ಬ ಹುಡುಗ ಅಂಗಡಿಗೆ ಹೋದ.", "One day a boy went to the shop."], ["ಇದ್ದಕ್ಕಿದ್ದ ಹಾಗೆ ಕರೆಂಟ್ ಹೋಯ್ತು.", "Suddenly the power went."], ["ಕೊನೆಗೆ ಎಲ್ಲಾ ಸರಿ ಹೋಯ್ತು.", "In the end everything was fine."], ["ಆಮೇಲೆ ಅವನು ಮನೆಗೆ ಬಂದ.", "Then he came home."]),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();
