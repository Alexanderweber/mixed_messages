const quoteArr = ['Do what you can with what you have where you are - Theodore Roosevelt', 'You miss 100% of the shots you don\'t take - Wayne Gretzky', 'Life is like riding a bicycle. To keep your balance, you must keep moving - Albert Einstein', 'Do the best you can until you know better. Then when you know better, do better - Maya Angelou', 'Success is never final, failure is never fatal. It\'s courage to continue that counts - Winston Churchill', 'Be not afraid of growing slowly, be afraid only of standing still - Chinese Proverb', 'The most difficult thing is the decision to act, the rest is merely tenacity - Amelia Earhart', 'Life isn\'t about finding yourself. Life is about creating yourself - George Bernard Shaw', 'If you really want to do something, you\'ll find a way. If you don\'t, you\'ll find an excuse - Jim Rohn', 'Quality is not an act, it is a habit - Aristotle'];
const daysArr = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const moodArr = ['Happy', 'Sad', 'Angry'];

const randomNum1 = Math.floor(Math.random() * 10);
const randomNum2 = Math.floor(Math.random() * 7);
const randomNum3 = Math.floor(Math.random() * 3);

console.log(`The following quote will help to cheer you up on this ${daysArr[randomNum2]} morning with your ${moodArr[randomNum3]}: ${quoteArr[randomNum1]}`);