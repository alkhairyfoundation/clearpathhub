'use strict';

const { question: q, numericOptions: num, assembleExam, EXAMS } = require('./common');

// ---------------------------------------------------------------------------
// PRIMARY 1
// ---------------------------------------------------------------------------
const P1 = {
  MATHEMATICS: [
    q('MATHEMATICS', 'Numbers and Counting', 'Counting objects', 'Count the stars: \u2605 \u2605 \u2605 \u2605 \u2605. How many stars are there?', { correct: 5, distractors: [4, 6, 3] }, 'There are five stars when they are counted one by one.'),
    q('MATHEMATICS', 'Addition', 'Add within 20', 'What is 6 + 3?', { correct: 9, distractors: [8, 10, 7] }, 'Counting three more than six gives nine.'),
    q('MATHEMATICS', 'Subtraction', 'Take away within 20', 'What is 12 - 4?', { correct: 8, distractors: [7, 9, 6] }, 'Twelve take away four leaves eight.'),
    q('MATHEMATICS', 'Word Problems', 'Mangoes', 'Aisha has 7 mangoes and gives 2 to Bola. How many mangoes are left?', { correct: 5, distractors: [6, 4, 9] }, '7 - 2 = 5 mangoes remain.'),
    q('MATHEMATICS', 'Numbers and Counting', 'Number after', 'Which number comes immediately after 18?', { correct: 19, distractors: [17, 20, 16] }, 'The number after 18 is 19.'),
    q('MATHEMATICS', 'Comparison', 'Greater number', 'Which number is greater: 14 or 11?', ['14', '11', 'They are equal', 'Neither'], 0, 'Fourteen is larger than eleven.'),
    q('MATHEMATICS', 'Shapes', 'Sides of a triangle', 'How many sides does a triangle have?', { correct: 3, distractors: [2, 4, 5] }, 'A triangle has three straight sides.'),
    q('MATHEMATICS', 'Addition', 'Word problem', 'Tunde has 3 pencils and his sister has 5. How many pencils do they have altogether?', { correct: 8, distractors: [7, 9, 6] }, '3 + 5 = 8 pencils altogether.'),
  ],
  ENGLISH: [
    q('ENGLISH', 'Phonics', 'Initial letters', 'Which word begins with the letter b?', ['ball', 'dog', 'sun', 'fish'], 0, 'Ball begins with the sound /b/ and the letter b.'),
    q('ENGLISH', 'Grammar', 'Plural nouns', 'Choose the correct plural of the word cat.', ['cats', 'cat\u2019s', 'cates', 'cat'], 0, 'We add -s to a singular noun to make most plurals: cat becomes cats.'),
    q('ENGLISH', 'Vocabulary', 'Opposites', 'Which word means the opposite of hot?', ['cold', 'warm', 'big', 'red'], 0, 'Cold is the opposite of hot.'),
    q('ENGLISH', 'Grammar', 'Verb to be', 'Complete the sentence: I ___ a pupil.', ['am', 'is', 'are', 'be'], 0, 'The pronoun I takes the verb form am.'),
    q('ENGLISH', 'Vocabulary', 'Classification', 'Which of these is a fruit?', ['mango', 'chair', 'shoe', 'book'], 0, 'A mango is a fruit; the other items are not.'),
    q('ENGLISH', 'Writing', 'Capital letters', 'Which sentence begins correctly with a capital letter?', ['The boy is happy.', 'the boy is happy.', 'THE BOY IS HAPPY.', 'the Boy is happy.'], 0, 'A sentence begins with one capital letter, not a whole line of capitals.'),
    q('ENGLISH', 'Vocabulary', 'Places', 'What do we call a place where we borrow and read books?', ['library', 'market', 'farm', 'kitchen'], 0, 'A library keeps books for people to read and borrow.'),
    q('ENGLISH', 'Spelling', 'Common words', 'Which spelling of school is correct?', ['school', 'scool', 'shool', 'skool'], 0, 'The correct spelling is s-c-h-o-o-l.'),
  ],
  'BASIC SCIENCE': [
    q('BASIC SCIENCE', 'Living Things', 'Characteristics', 'Which of these is a living thing?', ['goat', 'stone', 'chair', 'book'], 0, 'A goat eats, breathes and grows, so it is living.'),
    q('BASIC SCIENCE', 'Plants', 'Roots', 'Plants use their ___ to take in water from the soil.', ['roots', 'leaves', 'flowers', 'stem'], 0, 'Roots absorb water and minerals from the soil.'),
    q('BASIC SCIENCE', 'Human Body', 'Sense organs', 'Which part of the body do we use to smell?', ['nose', 'eye', 'ear', 'hand'], 0, 'The nose is the sense organ for smell.'),
    q('BASIC SCIENCE', 'Weather', 'Sunny day', 'Which weather is best for drying wet clothes?', ['sunny', 'rainy', 'cloudy', 'foggy'], 0, 'Sunlight and warmth help wet clothes dry quickly.'),
    q('BASIC SCIENCE', 'Animals', 'Sources of food', 'Which of these animals gives us milk?', ['cow', 'dog', 'cat', 'bird'], 0, 'Cows are reared for milk as well as meat.'),
    q('BASIC SCIENCE', 'Plants', 'Growth', 'A seedling grows into a ___.', ['plant', 'stone', 'chair', 'cloud'], 0, 'A seedling is a young plant that grows into a mature plant.'),
    q('BASIC SCIENCE', 'Light', 'Sources of light', 'Which of these is not a source of light of its own?', ['moon', 'sun', 'lamp', 'torch'], 0, 'The moon reflects sunlight; it does not produce its own light.'),
    q('BASIC SCIENCE', 'Safety', 'Road safety', 'Where should we cross a busy road?', ['at a zebra crossing', 'behind a parked car', 'in the middle', 'while running'], 0, 'A zebra crossing is the safe place for pedestrians to cross.'),
  ],
  'VERBAL REASONING': [
    q('VERBAL REASONING', 'Classification', 'Odd one out', 'Which word is the odd one out: table, dog, cat, goat?', ['table', 'dog', 'cat', 'goat'], 0, 'Dog, cat and goat are animals; a table is furniture.'),
    q('VERBAL REASONING', 'Synonyms', 'Big', 'Which word means the same as big?', ['large', 'small', 'short', 'thin'], 0, 'Large and big have the same meaning.'),
    q('VERBAL REASONING', 'Patterns', 'Colour sequence', 'Complete the pattern: red, blue, red, blue, ___', ['red', 'green', 'blue', 'yellow'], 0, 'The colours alternate red, blue, red, blue, so red comes next.'),
    q('VERBAL REASONING', 'Classification', 'Odd one out', 'Which word does not belong: pencil, apple, orange, mango?', ['pencil', 'apple', 'orange', 'mango'], 0, 'Apple, orange and mango are fruits; a pencil is not.'),
    q('VERBAL REASONING', 'Word Pairs', 'Young animals', 'If cat is to kitten, then dog is to ___', ['puppy', 'cub', 'calf', 'duckling'], 0, 'A young dog is a puppy, just as a young cat is a kitten.'),
    q('VERBAL REASONING', 'Alphabet', 'Next letter', 'Which letter comes immediately after D?', ['E', 'C', 'F', 'B'], 0, 'In the alphabet, E follows D.'),
    q('VERBAL REASONING', 'Rhyming Words', 'Sound patterns', 'Which word rhymes with hat?', ['mat', 'hot', 'hit', 'hut'], 0, 'Mat and hat have the same ending sound.'),
    q('VERBAL REASONING', 'Ordering', 'Smallest number', 'Which number is the smallest?', ['1', '3', '5', '8'], 0, 'One is smaller than three, five and eight.'),
  ],
  'QUANTITATIVE REASONING': [
    q('QUANTITATIVE REASONING', 'Number Patterns', 'Even numbers', 'Complete the pattern: 2, 4, 6, 8, ___', { correct: 10, distractors: [9, 11, 12] }, 'The pattern adds two each time, so the next number is ten.'),
    q('QUANTITATIVE REASONING', 'Number Patterns', 'Odd numbers', 'Complete the pattern: 1, 3, 5, 7, ___', { correct: 9, distractors: [8, 10, 11] }, 'Odd numbers increase by two: the next is nine.'),
    q('QUANTITATIVE REASONING', 'Addition', 'Birds on a tree', 'There are 4 birds on a tree. 2 more birds fly in. How many birds are there now?', { correct: 6, distractors: [5, 7, 8] }, '4 + 2 = 6 birds.'),
    q('QUANTITATIVE REASONING', 'Number Facts', 'Doubles', 'What is 5 + 5?', { correct: 10, distractors: [9, 11, 12] }, 'Five plus five equals ten.'),
    q('QUANTITATIVE REASONING', 'Number Relations', 'More than', 'Which number is 2 more than 9?', { correct: 11, distractors: [10, 12, 8] }, '9 + 2 = 11.'),
    q('QUANTITATIVE REASONING', 'Multiplication', 'Equal groups', 'A packet has 6 sweets. How many sweets are in 2 packets?', { correct: 12, distractors: [10, 11, 14] }, 'Two groups of six make 12 sweets.'),
    q('QUANTITATIVE REASONING', 'Number Patterns', 'Counting backwards', 'Complete the pattern: 10, 9, 8, 7, ___', { correct: 6, distractors: [5, 7, 8] }, 'The numbers go down by one, so six comes next.'),
    q('QUANTITATIVE REASONING', 'Inverse Operations', 'Addition and subtraction', 'If 3 + 2 = 5, what is 5 - 2?', { correct: 3, distractors: [2, 4, 5] }, 'Subtraction reverses the addition, so the answer is three.'),
  ],
};

// ---------------------------------------------------------------------------
// PRIMARY 2
// ---------------------------------------------------------------------------
const P2 = {
  MATHEMATICS: [
    q('MATHEMATICS', 'Addition', 'Two-digit addition', 'What is 34 + 25?', { correct: 59, distractors: [58, 60, 54] }, '34 + 20 = 54, then 54 + 5 = 59.'),
    q('MATHEMATICS', 'Subtraction', 'Two-digit subtraction', 'What is 68 - 27?', { correct: 41, distractors: [42, 39, 45] }, '68 - 20 = 48, then 48 - 7 = 41.'),
    q('MATHEMATICS', 'Multiplication', 'Times tables', 'What is 4 x 5?', { correct: 20, distractors: [19, 21, 25] }, 'Four groups of five make twenty.'),
    q('MATHEMATICS', 'Division', 'Sharing equally', 'Share 12 sweets equally among 3 children. How many does each get?', { correct: 4, distractors: [3, 5, 6] }, '12 divided by 3 equals 4 sweets each.'),
    q('MATHEMATICS', 'Money', 'Naira addition', 'Bola has N25 and Tunde has N18. How much do they have altogether?', { correct: 43, distractors: [42, 44, 37] }, 'N25 + N18 = N43.'),
    q('MATHEMATICS', 'Measurement', 'Length', 'A rope is 9 m long. If 4 m is cut off, how long is the remainder?', { correct: 5, distractors: [4, 6, 13] }, '9 m - 4 m = 5 m.'),
    q('MATHEMATICS', 'Fractions', 'Halves', 'Half of a number is 8. What is the number?', { correct: 16, distractors: [14, 18, 12] }, 'Double eight to get the whole number: 16.'),
    q('MATHEMATICS', 'Time', 'Clock reading', 'The clock shows 8 o\u2019clock. What time will it be in 2 hours?', { correct: 10, distractors: [9, 11, 6] }, 'Two hours after 8 o\u2019clock is 10 o\u2019clock.'),
  ],
  ENGLISH: [
    q('ENGLISH', 'Grammar', 'Nouns', 'Which word is a noun?', ['teacher', 'quickly', 'beautiful', 'run'], 0, 'A teacher is a person, so teacher is a noun.'),
    q('ENGLISH', 'Grammar', 'Verbs', 'Which word is an action word?', ['jump', 'table', 'green', 'softly'], 0, 'Jump is an action word, also called a verb.'),
    q('ENGLISH', 'Grammar', 'Plurals', 'Choose the correct plural of child.', ['children', 'childs', 'childes', 'child'], 0, 'The plural of child is children.'),
    q('ENGLISH', 'Grammar', 'Pronouns', 'Complete: Ada is happy. ___ is wearing a red dress.', ['She', 'He', 'They', 'It'], 0, 'Ada is female, so the pronoun she replaces her name.'),
    q('ENGLISH', 'Vocabulary', 'Antonyms', 'What is the opposite of day?', ['night', 'morning', 'noon', 'evening'], 0, 'Night is the opposite of day.'),
    q('ENGLISH', 'Comprehension', 'Understanding a sentence', 'Read: "The cat slept under the chair." Where was the cat?', ['under the chair', 'on the chair', 'beside the chair', 'in the garden'], 0, 'The phrase under the chair tells where the cat slept.'),
    q('ENGLISH', 'Writing', 'Punctuation', 'Which sentence ends correctly?', ['I like rice.', 'i like rice', 'I like rice,', 'I like rice;'], 0, 'A statement ends with a full stop.'),
    q('ENGLISH', 'Spelling', 'Common words', 'Which spelling of because is correct?', ['because', 'becoz', 'becuase', 'becouse'], 0, 'The correct spelling is b-e-c-a-u-s-e.'),
  ],
  'BASIC SCIENCE': [
    q('BASIC SCIENCE', 'Living Things', 'Needs of living things', 'Which of these do all living things need to stay alive?', ['water', 'money', 'books', 'shoes'], 0, 'All living things need water.'),
    q('BASIC SCIENCE', 'Plants', 'Parts of a plant', 'Which part of a plant carries water up the stem?', ['stem', 'flower', 'fruit', 'seed'], 0, 'The stem transports water from the roots to other parts.'),
    q('BASIC SCIENCE', 'Human Body', 'Skeleton', 'How many main senses do we have?', { correct: 5, distractors: [4, 6, 3] }, 'We have five senses: sight, hearing, smell, taste and touch.'),
    q('BASIC SCIENCE', 'Animals', 'Habitats', 'Where does a fish normally live?', ['in water', 'on a tree', 'in a desert', 'on a roof'], 0, 'Fish live in water and breathe through gills.'),
    q('BASIC SCIENCE', 'Air', 'Uses of air', 'Which activity needs air to burn?', ['lighting a candle', 'reading a book', 'writing a letter', 'counting numbers'], 0, 'Burning needs oxygen from the air.'),
    q('BASIC SCIENCE', 'Health', 'Hygiene', 'What should we do before eating?', ['wash our hands', 'run outside', 'sleep', 'shout'], 0, 'Washing hands removes dirt and germs before eating.'),
    q('BASIC SCIENCE', 'Water', 'States of water', 'What happens to water when it is frozen?', ['it becomes ice', 'it becomes steam', 'it disappears', 'it becomes oil'], 0, 'Freezing turns liquid water into solid ice.'),
    q('BASIC SCIENCE', 'Environment', 'Care of plants', 'Which action helps plants grow well?', ['watering them', 'stepping on them', 'burning them', 'covering them with stones'], 0, 'Plants need regular water to grow well.'),
  ],
  'VERBAL REASONING': [
    q('VERBAL REASONING', 'Classification', 'Odd one out', 'Which word is the odd one out: spoon, lion, tiger, elephant?', ['spoon', 'lion', 'tiger', 'elephant'], 0, 'Lion, tiger and elephant are animals; a spoon is not.'),
    q('VERBAL REASONING', 'Antonyms', 'Opposites', 'Which word is the opposite of cold?', ['hot', 'cool', 'wet', 'dark'], 0, 'Hot is the opposite of cold.'),
    q('VERBAL REASONING', 'Patterns', 'Shape pattern', 'Complete: circle, square, circle, square, ___', ['circle', 'triangle', 'square', 'rectangle'], 0, 'The shapes alternate, so a circle follows.'),
    q('VERBAL REASONING', 'Word Pairs', 'Tool and user', 'If broom is to cleaner, then pen is to ___', ['writer', 'driver', 'cook', 'farmer'], 0, 'A pen is used by a writer just as a broom is used by a cleaner.'),
    q('VERBAL REASONING', 'Alphabet', 'Letter before', 'Which letter comes just before G?', ['F', 'H', 'E', 'I'], 0, 'F is the letter immediately before G.'),
    q('VERBAL REASONING', 'Rhyming Words', 'Sound patterns', 'Which word rhymes with dog?', ['log', 'dig', 'dot', 'dug'], 0, 'Log rhymes with dog; the other words do not.'),
    q('VERBAL REASONING', 'Classification', 'Odd one out', 'Which number does not belong?', ['7', '2', '4', '6'], 0, 'Two, four and six are even; seven is odd.'),
    q('VERBAL REASONING', 'Synonyms', 'Meaning', 'Which word means the same as answer?', ['reply', 'question', 'noise', 'journey'], 0, 'A reply is an answer.'),
  ],
  'QUANTITATIVE REASONING': [
    q('QUANTITATIVE REASONING', 'Number Patterns', 'Counting in fives', 'Complete: 5, 10, 15, 20, ___', { correct: 25, distractors: [24, 30, 21] }, 'The pattern adds five each time: 25.'),
    q('QUANTITATIVE REASONING', 'Number Patterns', 'Counting backwards', 'Complete: 20, 18, 16, 14, ___', { correct: 12, distractors: [13, 11, 10] }, 'The numbers decrease by two: 12.'),
    q('QUANTITATIVE REASONING', 'Multiplication', 'Equal groups', 'There are 3 bags with 4 oranges in each. How many oranges altogether?', { correct: 12, distractors: [11, 14, 9] }, '3 x 4 = 12 oranges.'),
    q('QUANTITATIVE REASONING', 'Division', 'Sharing', '20 books are shared into 4 equal piles. How many in each pile?', { correct: 5, distractors: [4, 6, 8] }, '20 / 4 = 5 books per pile.'),
    q('QUANTITATIVE REASONING', 'Money', 'Total cost', 'A pen costs N12 and a book costs N15. What is the total cost?', { correct: 27, distractors: [26, 28, 25] }, 'N12 + N15 = N27.'),
    q('QUANTITATIVE REASONING', 'Number Relations', 'Less than', 'Which number is 3 less than 14?', { correct: 11, distractors: [12, 10, 17] }, '14 - 3 = 11.'),
    q('QUANTITATIVE REASONING', 'Patterns', 'Missing number', 'Complete: 30, 25, 20, ___, 10', { correct: 15, distractors: [16, 14, 18] }, 'The pattern subtracts five, so the missing number is 15.'),
    q('QUANTITATIVE REASONING', 'Word Problems', 'Remaining sweets', 'Halima had 18 sweets and gave 6 away. How many remain?', { correct: 12, distractors: [11, 13, 24] }, '18 - 6 = 12 sweets remain.'),
  ],
};

// ---------------------------------------------------------------------------
// PRIMARY 3
// ---------------------------------------------------------------------------
const P3 = {
  MATHEMATICS: [
    q('MATHEMATICS', 'Multiplication', 'Times tables', 'What is 7 x 6?', { correct: 42, distractors: [41, 43, 36] }, 'Seven times six equals forty-two.'),
    q('MATHEMATICS', 'Division', 'Division with remainder', 'Divide 23 by 5. What is the remainder?', { correct: 3, distractors: [2, 4, 5] }, '5 x 4 = 20, and 23 - 20 = 3, so the remainder is 3.'),
    q('MATHEMATICS', 'Fractions', 'Halves, thirds, quarters', 'Which fraction is larger: 1/2 or 1/4?', ['1/2', '1/4', 'They are equal', 'Cannot compare'], 0, 'A half is larger than a quarter of the same whole.'),
    q('MATHEMATICS', 'Place Value', 'Hundreds, tens, units', 'In the number 476, what is the value of the digit 7?', ['70', '7', '700', '47'], 0, 'The 7 is in the tens place, so its value is 70.'),
    q('MATHEMATICS', 'Measurement', 'Perimeter', 'A square has sides of 6 cm each. What is its perimeter?', { correct: 24, distractors: [12, 30, 36] }, 'Perimeter = 4 x side = 4 x 6 = 24 cm.'),
    q('MATHEMATICS', 'Money', 'Change', 'A book costs N35. If you pay with N50, how much change do you get?', { correct: 15, distractors: [14, 16, 25] }, 'N50 - N35 = N15 change.'),
    q('MATHEMATICS', 'Subtraction', 'Word problem', 'There were 56 pupils in a hall. 19 left. How many remained?', { correct: 37, distractors: [38, 36, 45] }, '56 - 19 = 37 pupils.'),
    q('MATHEMATICS', 'Addition', 'Three numbers', 'What is 128 + 47 + 15?', { correct: 190, distractors: [180, 189, 200] }, '128 + 47 = 175, and 175 + 15 = 190.'),
  ],
  ENGLISH: [
    q('ENGLISH', 'Grammar', 'Articles', 'Choose the correct article: ___ orange is on the table.', ['An', 'A', 'The', 'No article'], 0, 'Orange begins with a vowel sound, so we use an.'),
    q('ENGLISH', 'Grammar', 'Subject-verb agreement', 'Choose the correct verb: The boys ___ playing football.', ['are', 'is', 'was', 'am'], 0, 'Boys is plural, so the verb must be are.'),
    q('ENGLISH', 'Grammar', 'Past tense', 'What is the past tense of the verb go?', ['went', 'goed', 'gone', 'goes'], 0, 'The past tense of go is went.'),
    q('ENGLISH', 'Grammar', 'Conjunctions', 'Choose the correct conjunction: I like tea ___ my brother likes coffee.', ['but', 'because', 'so', 'if'], 0, 'But joins two contrasting ideas.'),
    q('ENGLISH', 'Vocabulary', 'Synonyms', 'Which word means the same as rapid?', ['fast', 'slow', 'quiet', 'heavy'], 0, 'Rapid means fast.'),
    q('ENGLISH', 'Comprehension', 'Main idea', 'Read: "Bees move pollen from flower to flower, helping plants make seeds." What is the main idea?', ['Bees help plants reproduce', 'Bees make honey only', 'Bees fly very fast', 'Flowers have colours'], 0, 'The sentence explains how bees help plants produce seeds.'),
    q('ENGLISH', 'Writing', 'Question marks', 'Which sentence uses a question mark correctly?', ['Where do you live?', 'Where do you live.', 'Where do you live!', 'Where do you live,'], 0, 'A question needs a question mark at the end.'),
    q('ENGLISH', 'Spelling', 'Common words', 'Which spelling of beautiful is correct?', ['beautiful', 'beutiful', 'beatiful', 'beautifuly'], 0, 'Beautiful is spelt b-e-a-u-t-i-f-u-l.'),
  ],
  'BASIC SCIENCE': [
    q('BASIC SCIENCE', 'Plants', 'Photosynthesis basics', 'What do plants make during photosynthesis?', ['food', 'stone', 'air only', 'metal'], 0, 'Plants use sunlight to make food in their leaves.'),
    q('BASIC SCIENCE', 'Human Body', 'Digestive system', 'Which organ helps to digest food in the body?', ['stomach', 'knee', 'elbow', 'nose'], 0, 'The stomach churns and digests food.'),
    q('BASIC SCIENCE', 'Animals', 'Classification', 'Which animal is a mammal?', ['goat', 'snake', 'fish', 'bird'], 0, 'A goat has hair/fur and feeds its young with milk.'),
    q('BASIC SCIENCE', 'Forces', 'Gravity', 'What pulls objects towards the earth?', ['gravity', 'magnetism', 'friction', 'heat'], 0, 'Gravity is the force that pulls objects towards the earth.'),
    q('BASIC SCIENCE', 'Weather', 'Rain formation', 'Clouds form when water vapour ___.', ['cools and condenses', 'boils and expands', 'melts and freezes', 'evaporates and disappears'], 0, 'Cooling water vapour condenses into tiny droplets that form clouds.'),
    q('BASIC SCIENCE', 'Health', 'Balanced diet', 'Which group of foods helps the body grow and repair itself?', ['proteins', 'fats only', 'sugar only', 'water only'], 0, 'Proteins help the body grow and repair tissues.'),
    q('BASIC SCIENCE', 'Environment', 'Conservation', 'Which action saves water?', ['turning off the tap after use', 'leaving the tap running', 'washing with a running tap for hours', 'throwing water away'], 0, 'Closing the tap prevents wastage.'),
    q('BASIC SCIENCE', 'Matter', 'States', 'Which state of matter has a fixed shape?', ['solid', 'liquid', 'gas', 'plasma'], 0, 'Solids keep a fixed shape; liquids take the shape of their container.'),
  ],
  'VERBAL REASONING': [
    q('VERBAL REASONING', 'Classification', 'Odd one out', 'Which word is the odd one out: hammer, lion, goat, cow?', ['hammer', 'lion', 'goat', 'cow'], 0, 'Lion, goat and cow are animals; a hammer is a tool.'),
    q('VERBAL REASONING', 'Word Pairs', 'Worker and product', 'If farmer is to maize, then baker is to ___', ['bread', 'cloth', 'furniture', 'medicine'], 0, 'A baker makes bread just as a farmer grows maize.'),
    q('VERBAL REASONING', 'Synonyms', 'Meaning', 'Which word means the same as begin?', ['start', 'finish', 'stop', 'continue'], 0, 'Start and begin have the same meaning.'),
    q('VERBAL REASONING', 'Antonyms', 'Opposites', 'Which word is the opposite of dangerous?', ['safe', 'brave', 'loud', 'quick'], 0, 'Safe means free from danger.'),
    q('VERBAL REASONING', 'Patterns', 'Letter pattern', 'Complete: A, C, E, G, ___', ['I', 'H', 'J', 'F'], 0, 'The letters skip one letter each time: I follows G.'),
    q('VERBAL REASONING', 'Alphabet', 'Position', 'Which letter is the fifth letter of the alphabet?', ['E', 'F', 'D', 'G'], 0, 'A, B, C, D, E, so the fifth letter is E.'),
    q('VERBAL REASONING', 'Classification', 'Odd one out', 'Which word does not belong: red, table, blue, green?', ['red', 'table', 'blue', 'green'], 0, 'Red, blue and green are colours; a table is furniture.'),
    q('VERBAL REASONING', 'Analogies', 'Part and whole', 'If finger is to hand, then toe is to ___', ['foot', 'arm', 'head', 'leg'], 0, 'A toe is part of a foot just as a finger is part of a hand.'),
  ],
  'QUANTITATIVE REASONING': [
    q('QUANTITATIVE REASONING', 'Multiplication', 'Times tables', 'What is 8 x 7?', { correct: 56, distractors: [54, 63, 48] }, 'Eight times seven equals fifty-six.'),
    q('QUANTITATIVE REASONING', 'Number Patterns', 'Multiples of three', 'Complete: 3, 6, 9, 12, ___', { correct: 15, distractors: [14, 16, 18] }, 'Add three each time: 15.'),
    q('QUANTITATIVE REASONING', 'Division', 'Equal sharing', '42 sweets are shared equally among 6 children. How many each?', { correct: 7, distractors: [6, 8, 9] }, '42 / 6 = 7 sweets each.'),
    q('QUANTITATIVE REASONING', 'Fractions', 'Quarter of a number', 'What is one quarter of 28?', { correct: 7, distractors: [6, 8, 14] }, '28 / 4 = 7.'),
    q('QUANTITATIVE REASONING', 'Money', 'Total cost', 'Three notebooks cost N12 each. What is the total cost?', { correct: 36, distractors: [24, 35, 48] }, '3 x N12 = N36.'),
    q('QUANTITATIVE REASONING', 'Number Relations', 'Times more', 'How many times is 30 greater than 6?', { correct: 5, distractors: [4, 6, 24] }, '30 / 6 = 5 times.'),
    q('QUANTITATIVE REASONING', 'Patterns', 'Missing term', 'Complete: 2, 6, 18, ___, 162', { correct: 54, distractors: [36, 48, 72] }, 'Each term is multiplied by three: 18 x 3 = 54.'),
    q('QUANTITATIVE REASONING', 'Word Problems', 'Pages read', 'Ada reads 9 pages a day. How many pages in 5 days?', { correct: 45, distractors: [40, 44, 50] }, '9 x 5 = 45 pages.'),
  ],
};

// ---------------------------------------------------------------------------
// PRIMARY 4
// ---------------------------------------------------------------------------
const P4 = {
  MATHEMATICS: [
    q('MATHEMATICS', 'Operations', 'Order of operations', 'Calculate: 24 + 6 x 3', { correct: 42, distractors: [90, 30, 36] }, 'Multiply first: 6 x 3 = 18, then 24 + 18 = 42.'),
    q('MATHEMATICS', 'Factors and Multiples', 'Factors', 'Which number is a factor of 18?', { correct: 6, distractors: [5, 7, 8] }, '18 / 6 = 3 with no remainder, so 6 is a factor.'),
    q('MATHEMATICS', 'Fractions', 'Equivalent fractions', 'Which fraction is equivalent to 1/2?', ['2/4', '1/3', '3/5', '2/3'], 0, 'Multiplying numerator and denominator of 1/2 by 2 gives 2/4.'),
    q('MATHEMATICS', 'Decimals', 'Tenths and hundredths', 'What is 3.5 + 2.4?', ['5.9', '5.4', '6.9', '4.9'], 0, 'Adding the tenths gives 0.9 and the units give 5, so the sum is 5.9.'),
    q('MATHEMATICS', 'Measurement', 'Area of rectangle', 'A rectangle measures 8 cm by 5 cm. What is its area?', { correct: 40, distractors: [26, 36, 45] }, 'Area = length x width = 8 x 5 = 40 cm\u00b2.'),
    q('MATHEMATICS', 'Data', 'Reading a table', 'The table shows 12 pupils like football and 8 like tennis. How many pupils are in the survey?', { correct: 20, distractors: [18, 21, 24] }, '12 + 8 = 20 pupils.'),
    q('MATHEMATICS', 'Time', 'Elapsed time', 'A lesson starts at 9:15 and ends at 10:00. How long is it?', { correct: 45, distractors: [40, 50, 60] }, 'From 9:15 to 10:00 is 45 minutes.'),
    q('MATHEMATICS', 'Division', 'Long division', 'What is 144 / 12?', { correct: 12, distractors: [11, 14, 24] }, '12 x 12 = 144, so the quotient is 12.'),
  ],
  ENGLISH: [
    q('ENGLISH', 'Grammar', 'Adverbs', 'Which word is an adverb in the sentence: "She runs quickly"?', ['quickly', 'runs', 'she', 'the'], 0, 'Quickly describes how she runs, so it is an adverb.'),
    q('ENGLISH', 'Grammar', 'Prepositions', 'Choose the correct preposition: The book is ___ the table.', ['on', 'in', 'at', 'by'], 0, 'On is used when something rests on a surface.'),
    q('ENGLISH', 'Grammar', 'Present continuous', 'Choose the correct form: They ___ football now.', ['are playing', 'play', 'played', 'will play'], 0, 'Now signals the present continuous: are playing.'),
    q('ENGLISH', 'Vocabulary', 'Idioms basics', 'To "break the ice" means to ___.', ['start a conversation in a tense situation', 'break a window', 'freeze water', 'end a friendship'], 0, 'The idiom means to ease tension and start talking.'),
    q('ENGLISH', 'Writing', 'Paragraphs', 'What is the main job of a topic sentence?', ['to state the main idea of the paragraph', 'to end the essay', 'to give the date', 'to list references'], 0, 'A topic sentence tells the reader what the paragraph is about.'),
    q('ENGLISH', 'Comprehension', 'Sequencing', 'Which order is correct? 1. Plant seed 2. Water seed 3. See sprouts', ['1, 2, 3', '2, 1, 3', '3, 1, 2', '1, 3, 2'], 0, 'A seed is planted, watered, and then sprouts appear.'),
    q('ENGLISH', 'Vocabulary', 'Word formation', 'Which word is formed by adding -ful to hope?', ['hopeful', 'hopeless', 'hoping', 'hoper'], 0, 'The suffix -ful means full of, giving hopeful.'),
    q('ENGLISH', 'Writing', 'Commas', 'Which sentence uses commas correctly?', ['I bought bread, milk, and eggs.', 'I bought bread milk, and eggs.', 'I bought, bread milk and eggs.', 'I bought bread, milk and, eggs.'], 0, 'Commas separate items in a list correctly.'),
  ],
  'BASIC SCIENCE': [
    q('BASIC SCIENCE', 'Plants', 'Transpiration', 'What is the process by which plants lose water vapour through leaves called?', ['transpiration', 'photosynthesis', 'respiration', 'digestion'], 0, 'Transpiration is water loss as vapour from leaves.'),
    q('BASIC SCIENCE', 'Human Body', 'Circulatory system', 'Which organ pumps blood around the body?', ['heart', 'liver', 'lung', 'kidney'], 0, 'The heart is the pump of the circulatory system.'),
    q('BASIC SCIENCE', 'Matter', 'Changes of state', 'What happens when water boils?', ['it turns to steam', 'it turns to ice', 'it becomes solid', 'it disappears forever'], 0, 'Boiling changes liquid water into water vapour (steam).'),
    q('BASIC SCIENCE', 'Electricity', 'Conductors', 'Which of these is a good conductor of electricity?', ['copper', 'rubber', 'plastic', 'wood'], 0, 'Copper allows electric current to pass through easily.'),
    q('BASIC SCIENCE', 'Forces', 'Friction', 'Friction acts to ___ motion between surfaces.', ['oppose', 'increase without limit', 'create light', 'remove gravity'], 0, 'Friction resists the relative motion of surfaces.'),
    q('BASIC SCIENCE', 'Environment', 'Pollution', 'Which activity causes air pollution?', ['burning refuse in the open', 'planting trees', 'sweeping a room', 'washing clothes'], 0, 'Open burning releases smoke and harmful gases.'),
    q('BASIC SCIENCE', 'Animals', 'Reproduction', 'Which animal lays eggs and has feathers?', ['bird', 'goat', 'cow', 'dog'], 0, 'Birds lay eggs and are covered with feathers.'),
    q('BASIC SCIENCE', 'Health', 'Disease prevention', 'Which method helps prevent the spread of infectious disease?', ['regular handwashing', 'sharing used handkerchiefs', 'skipping immunisation', 'drinking dirty water'], 0, 'Handwashing removes germs that spread infection.'),
  ],
  'VERBAL REASONING': [
    q('VERBAL REASONING', 'Classification', 'Odd one out', 'Which word is the odd one out: carpenter, teacher, doctor, pencil?', ['carpenter', 'teacher', 'doctor', 'pencil'], 0, 'Carpenter, teacher and doctor are jobs; pencil is an object.'),
    q('VERBAL REASONING', 'Word Pairs', 'Relationship', 'If bird is to nest, then bee is to ___', ['hive', 'den', 'cave', 'stable'], 0, 'A bee lives in a hive as a bird lives in a nest.'),
    q('VERBAL REASONING', 'Synonyms', 'Meaning', 'Which word means the same as enormous?', ['huge', 'tiny', 'narrow', 'dull'], 0, 'Huge and enormous both mean very large.'),
    q('VERBAL REASONING', 'Antonyms', 'Opposites', 'Which word is the opposite of scarce?', ['plentiful', 'rare', 'short', 'weak'], 0, 'Plentiful means available in large amounts, the opposite of scarce.'),
    q('VERBAL REASONING', 'Patterns', 'Number-letter pattern', 'If A=1, B=2, C=3, what number is F?', { correct: 6, distractors: [5, 7, 8] }, 'F is the sixth letter, so F = 6.'),
    q('VERBAL REASONING', 'Analogies', 'Opposite relationship', 'If hot is to cold, then bright is to ___', ['dark', 'light', 'shiny', 'clear'], 0, 'Dark is the opposite of bright just as cold is the opposite of hot.'),
    q('VERBAL REASONING', 'Classification', 'Odd one out', 'Which word does not belong: hammer, screwdriver, spade, orange?', ['hammer', 'screwdriver', 'spade', 'orange'], 0, 'Orange is a fruit; the others are tools.'),
    q('VERBAL REASONING', 'Logic', 'Ordering', 'Ali is taller than Bola. Bola is taller than Chidi. Who is tallest?', ['Ali', 'Bola', 'Chidi', 'Cannot tell'], 0, 'If Ali is taller than Bola and Bola taller than Chidi, Ali is tallest.'),
  ],
  'QUANTITATIVE REASONING': [
    q('QUANTITATIVE REASONING', 'Number Patterns', 'Squares', 'Complete: 1, 4, 9, 16, ___', { correct: 25, distractors: [20, 24, 36] }, 'These are square numbers: 1\u00b2, 2\u00b2, 3\u00b2, 4\u00b2, so next is 5\u00b2 = 25.'),
    q('QUANTITATIVE REASONING', 'Fractions', 'Fraction of a group', 'Two thirds of 18 is ___.', { correct: 12, distractors: [9, 6, 15] }, '18 / 3 = 6, and 2 x 6 = 12.'),
    q('QUANTITATIVE REASONING', 'Money', 'Change from purchase', 'A pencil costs N18. What is the change from N50?', { correct: 32, distractors: [31, 33, 22] }, 'N50 - N18 = N32.'),
    q('QUANTITATIVE REASONING', 'Division', 'Remainder', 'What is the remainder when 47 is divided by 8?', { correct: 7, distractors: [5, 6, 3] }, '8 x 5 = 40, and 47 - 40 = 7.'),
    q('QUANTITATIVE REASONING', 'Number Relations', 'Missing number', '___ + 27 = 63. Find the missing number.', { correct: 36, distractors: [34, 37, 26] }, '63 - 27 = 36.'),
    q('QUANTITATIVE REASONING', 'Multiplication', 'Large products', 'What is 25 x 4?', { correct: 100, distractors: [95, 105, 80] }, '25 x 4 = 100.'),
    q('QUANTITATIVE REASONING', 'Measurement', 'Metres and centimetres', 'How many centimetres are there in 3 m 25 cm?', { correct: 325, distractors: [320, 350, 3025] }, '3 m = 300 cm; 300 + 25 = 325 cm.'),
    q('QUANTITATIVE REASONING', 'Word Problems', 'Equal groups', 'Chairs are arranged in 6 rows of 7. How many chairs are there?', { correct: 42, distractors: [36, 48, 40] }, '6 x 7 = 42 chairs.'),
  ],
};

// ---------------------------------------------------------------------------
// PRIMARY 5
// ---------------------------------------------------------------------------
const P5 = {
  MATHEMATICS: [
    q('MATHEMATICS', 'Fractions', 'Adding fractions', 'Calculate: 1/4 + 2/4', ['3/4', '3/8', '1/2', '2/8'], 0, 'With the same denominator, add the numerators: 1 + 2 = 3, so 3/4.'),
    q('MATHEMATICS', 'Decimals', 'Decimal addition', 'Calculate: 4.75 + 2.5', ['7.25', '6.25', '7.75', '5.25'], 0, '4.75 + 2.50 = 7.25.'),
    q('MATHEMATICS', 'Percentages', 'Finding a percentage', 'What is 25% of 80?', { correct: 20, distractors: [25, 16, 40] }, '25% = 1/4, and 1/4 of 80 is 20.'),
    q('MATHEMATICS', 'Ratio', 'Sharing in a ratio', 'Share N6,000 between A and B in the ratio 2:3. What does B get?', { correct: 3600, distractors: [2400, 3000, 4000] }, 'Total ratio = 5; B gets 3/5 x 6000 = N3,600.'),
    q('MATHEMATICS', 'Number Theory', 'HCF', 'Find the highest common factor of 12 and 18.', { correct: 6, distractors: [3, 9, 12] }, 'Factors common to both are 1, 2, 3, 6; the highest is 6.'),
    q('MATHEMATICS', 'Mensuration', 'Volume of cuboid', 'A box is 5 cm by 4 cm by 3 cm. What is its volume?', { correct: 60, distractors: [47, 50, 72] }, 'Volume = 5 x 4 x 3 = 60 cm\u00b3.'),
    q('MATHEMATICS', 'Statistics', 'Mean', 'Find the mean of 6, 8, 10 and 12.', { correct: 9, distractors: [8, 10, 12] }, 'Sum = 36; 36 / 4 = 9.'),
    q('MATHEMATICS', 'Word Problems', 'Speed', 'A car travels 150 km in 3 hours. What is its average speed?', { correct: 50, distractors: [45, 60, 75] }, 'Speed = distance / time = 150 / 3 = 50 km/h.'),
  ],
  ENGLISH: [
    q('ENGLISH', 'Grammar', 'Relative clauses', 'Choose the correct pronoun: The girl ___ won the prize is my cousin.', ['who', 'which', 'whom', 'whose'], 0, 'Who refers to a person performing the action.'),
    q('ENGLISH', 'Grammar', 'Conditionals', 'Choose the correct sentence.', ['If it rains, we will stay at home.', 'If it will rain, we stay at home.', 'If it rains, we stayed at home.', 'If it rained, we will stay at home.'], 0, 'First conditional uses if + present, will + verb.'),
    q('ENGLISH', 'Grammar', 'Active and Passive', 'Change to passive: "The cat chased the mouse."', ['The mouse was chased by the cat.', 'The cat was chased by the mouse.', 'The mouse chased the cat.', 'The mouse is chasing the cat.'], 0, 'In passive voice the object (mouse) becomes the subject.'),
    q('ENGLISH', 'Vocabulary', 'Phrasal verbs', 'What does "put off" mean in "They put off the meeting"?', ['postpone', 'cancel permanently', 'organise', 'attend'], 0, 'Put off means to postpone or delay.'),
    q('ENGLISH', 'Vocabulary', 'Idioms', 'To "hit the nail on the head" means to ___.', ['get something exactly right', 'make a loud noise', 'break a tool', 'finish quickly'], 0, 'The idiom describes an accurate or correct action or remark.'),
    q('ENGLISH', 'Comprehension', 'Inference', 'Read: "Bola carried an umbrella although the sky was clear." What can you infer?', ['She expected it might rain later', 'It was already raining', 'She dislikes umbrellas', 'The sky was dark'], 0, 'Carrying an umbrella on a clear sky suggests she expected rain later.'),
    q('ENGLISH', 'Writing', 'Summary', 'A good summary should ___.', ['include only the main points', 'copy every sentence', 'add new opinions', 'be longer than the passage'], 0, 'Summaries condense a text to its key ideas.'),
    q('ENGLISH', 'Literature', 'Figurative language', '"The moon was a silver coin in the sky" is an example of a ___.', ['metaphor', 'simile', 'hyperbole', 'pun'], 0, 'A metaphor compares directly without like or as.'),
  ],
  'BASIC SCIENCE': [
    q('BASIC SCIENCE', 'Cells', 'Basic unit of life', 'What is the basic unit of living things?', ['cell', 'organ', 'tissue', 'system'], 0, 'All living things are made of cells.'),
    q('BASIC SCIENCE', 'Human Body', 'Respiration', 'Which gas do humans take in during respiration?', ['oxygen', 'carbon dioxide', 'nitrogen', 'hydrogen'], 0, 'Respiration uses oxygen to release energy from food.'),
    q('BASIC SCIENCE', 'Plants', 'Pollination', 'What is the transfer of pollen from anther to stigma called?', ['pollination', 'germination', 'transpiration', 'fertilisation'], 0, 'Pollination is the transfer of pollen grains.'),
    q('BASIC SCIENCE', 'Electricity', 'Circuit', 'Which condition is needed for current to flow in a circuit?', ['the circuit must be closed', 'the circuit must be open', 'there must be no battery', 'the wire must be plastic'], 0, 'A closed circuit provides a complete path for current.'),
    q('BASIC SCIENCE', 'Forces', 'Pressure', 'Pressure is defined as force divided by ___.', ['area', 'time', 'mass', 'volume'], 0, 'Pressure = force / area.'),
    q('BASIC SCIENCE', 'Environment', 'Food chain', 'In the chain grass \u2192 goat \u2192 lion, the goat is a ___.', ['primary consumer', 'producer', 'decomposer', 'top predator'], 0, 'The goat eats the producer, so it is a primary consumer.'),
    q('BASIC SCIENCE', 'Matter', 'Density', 'An object floats on water if its density is ___ than water.', ['less', 'greater', 'equal', 'twice'], 0, 'Objects less dense than water float.'),
    q('BASIC SCIENCE', 'Health', 'Vitamins', 'Which vitamin does the body make when exposed to sunlight?', ['vitamin D', 'vitamin A', 'vitamin B12', 'vitamin K'], 0, 'Sunlight helps the skin produce vitamin D.'),
  ],
  'VERBAL REASONING': [
    q('VERBAL REASONING', 'Classification', 'Odd one out', 'Which word is the odd one out: physics, chemistry, biology, pencil?', ['physics', 'chemistry', 'biology', 'pencil'], 0, 'Physics, chemistry and biology are sciences; pencil is not.'),
    q('VERBAL REASONING', 'Analogies', 'Worker and tool', 'If doctor is to stethoscope, then carpenter is to ___', ['hammer', 'pen', 'spoon', 'brush'], 0, 'A carpenter uses a hammer as a doctor uses a stethoscope.'),
    q('VERBAL REASONING', 'Synonyms', 'Meaning', 'Which word means the same as ancient?', ['old', 'modern', 'new', 'brief'], 0, 'Ancient means very old.'),
    q('VERBAL REASONING', 'Antonyms', 'Opposites', 'Which word is the opposite of generous?', ['selfish', 'kind', 'helpful', 'wealthy'], 0, 'Selfish is the opposite of generous.'),
    q('VERBAL REASONING', 'Logic', 'Deduction', 'All birds have feathers. A parrot is a bird. Therefore a parrot ___.', ['has feathers', 'can talk', 'can fly', 'lives in water'], 0, 'The conclusion follows logically from the two statements.'),
    q('VERBAL REASONING', 'Patterns', 'Letter series', 'Complete the series: Z, X, V, T, ___', ['R', 'S', 'U', 'Q'], 0, 'Letters move back by two: R follows T.'),
    q('VERBAL REASONING', 'Word Pairs', 'Cause and effect', 'If rain is to flood, then fire is to ___', ['burn', 'water', 'smoke alarm', 'rain'], 0, 'Heavy rain can cause a flood; fire can cause burning.'),
    q('VERBAL REASONING', 'Classification', 'Odd one out', 'Which word does not belong: square, circle, triangle, blue?', ['square', 'circle', 'triangle', 'blue'], 0, 'Square, circle and triangle are shapes; blue is a colour.'),
  ],
  'QUANTITATIVE REASONING': [
    q('QUANTITATIVE REASONING', 'Percentages', 'Percentage of a number', 'What is 40% of 250?', { correct: 100, distractors: [90, 110, 125] }, '40% = 0.4; 0.4 x 250 = 100.'),
    q('QUANTITATIVE REASONING', 'Ratio', 'Equivalent ratio', 'Which ratio is equivalent to 2:5?', ['6:15', '4:7', '3:6', '5:2'], 0, 'Multiplying both parts of 2:5 by 3 gives 6:15.'),
    q('QUANTITATIVE REASONING', 'Number Patterns', 'Geometric sequence', 'Complete: 3, 6, 12, 24, ___', { correct: 48, distractors: [36, 42, 30] }, 'Each term doubles: 24 x 2 = 48.'),
    q('QUANTITATIVE REASONING', 'Fractions', 'Division of fractions', 'Calculate: 1/2 / 1/4', { correct: 2, distractors: [1, 4, 8] }, 'Dividing by 1/4 is multiplying by 4: 1/2 x 4 = 2.'),
    q('QUANTITATIVE REASONING', 'Measurement', 'Area', 'A rectangle is 12 m by 8 m. What is its area?', { correct: 96, distractors: [40, 86, 108] }, '12 x 8 = 96 m\u00b2.'),
    q('QUANTITATIVE REASONING', 'Profit and Loss', 'Percentage profit', 'An article bought for N500 is sold for N600. Find the percentage profit.', { correct: 20, distractors: [10, 25, 16] }, 'Profit = N100; 100/500 x 100 = 20%.'),
    q('QUANTITATIVE REASONING', 'Number Relations', 'Missing value', 'If 3x = 45, what is x?', { correct: 15, distractors: [12, 18, 42] }, 'Divide both sides by 3: x = 15.'),
    q('QUANTITATIVE REASONING', 'Word Problems', 'Total distance', 'A train travels 65 km in the morning and 78 km in the afternoon. How far does it travel altogether?', { correct: 143, distractors: [133, 153, 130] }, '65 + 78 = 143 km.'),
  ],
};

// ---------------------------------------------------------------------------
// PRIMARY 6
// ---------------------------------------------------------------------------
const P6 = {
  MATHEMATICS: [
    q('MATHEMATICS', 'Percentages', 'Percentage increase', 'A price rises from N400 to N500. What is the percentage increase?', { correct: 25, distractors: [20, 10, 100] }, 'Increase = N100; 100/400 x 100 = 25%.'),
    q('MATHEMATICS', 'Ratio', 'Proportion', 'If 5 books cost N750, how much do 8 books cost?', { correct: 1200, distractors: [1000, 1250, 1500] }, 'One book costs N150; 8 x 150 = N1,200.'),
    q('MATHEMATICS', 'Simple Interest', 'Interest calculation', 'Find the simple interest on N20,000 at 5% per annum for 2 years.', { correct: 2000, distractors: [1000, 2500, 4000] }, 'I = PRT/100 = 20000 x 5 x 2 / 100 = N2,000.'),
    q('MATHEMATICS', 'Algebra', 'Simple equations', 'Solve for x: 3x + 7 = 22', { correct: 5, distractors: [4, 6, 15] }, '3x = 15, so x = 5.'),
    q('MATHEMATICS', 'Geometry', 'Circle circumference', 'Find the circumference of a circle with radius 7 cm. Use pi = 22/7.', { correct: 44, distractors: [22, 49, 154] }, 'C = 2\u03c0r = 2 x 22/7 x 7 = 44 cm.'),
    q('MATHEMATICS', 'Statistics', 'Mode', 'Find the mode of 4, 6, 6, 8, 9, 6.', { correct: 6, distractors: [4, 8, 9] }, 'The number 6 appears most often (three times).'),
    q('MATHEMATICS', 'Fractions', 'Fractional equations', 'Solve: x/3 = 12', { correct: 36, distractors: [4, 15, 24] }, 'Multiply both sides by 3: x = 36.'),
    q('MATHEMATICS', 'Word Problems', 'Average speed', 'A cyclist covers 60 km in 4 hours. What is the average speed?', { correct: 15, distractors: [12, 20, 24] }, 'Speed = 60 / 4 = 15 km/h.'),
  ],
  ENGLISH: [
    q('ENGLISH', 'Grammar', 'Reported speech', 'Change to reported speech: "I am tired," she said.', ['She said she was tired.', 'She said she is tired.', 'She says she was tired.', 'She said I am tired.'], 0, 'In reported speech, am changes to was.'),
    q('ENGLISH', 'Grammar', 'Subjunctive mood', 'Choose the correct form: If I ___ you, I would study harder.', ['were', 'was', 'am', 'be'], 0, 'Hypothetical conditions use were: If I were you.'),
    q('ENGLISH', 'Grammar', 'Active and Passive', 'Change to active voice: "The letter was written by Ada."', ['Ada wrote the letter.', 'The letter wrote Ada.', 'Ada was writing the letter.', 'The letter is written by Ada.'], 0, 'The doer (Ada) becomes the subject in active voice.'),
    q('ENGLISH', 'Vocabulary', 'Connotation', 'Which word has a negative connotation?', ['stingy', 'frugal', 'thrifty', 'economical'], 0, 'Stingy suggests meanness, unlike the other words.'),
    q('ENGLISH', 'Comprehension', 'Author\u2019s purpose', 'A text begins: "Buy BrightSoap today and save 30%!" What is the author\u2019s purpose?', ['to persuade', 'to entertain', 'to inform only', 'to describe a process'], 0, 'Promotional language and a call to buy show persuasive purpose.'),
    q('ENGLISH', 'Writing', 'Formal letters', 'Which closing is correct for a letter beginning Dear Sir/Madam?', ['Yours faithfully', 'Yours sincerely', 'Cheers', 'Love'], 0, 'Yours faithfully is used when the recipient\u2019s name is unknown.'),
    q('ENGLISH', 'Literature', 'Theme', 'The central message or lesson of a story is its ___.', ['theme', 'plot', 'setting', 'characterisation'], 0, 'Theme is the underlying message about life.'),
    q('ENGLISH', 'Vocabulary', 'Root words', 'The Latin root aud in audience and audio relates to ___.', ['hearing', 'sight', 'writing', 'movement'], 0, 'Aud means to hear, as in audience and audio.'),
  ],
  'BASIC SCIENCE': [
    q('BASIC SCIENCE', 'Cells', 'Plant vs animal cells', 'Which structure is found in plant cells but not animal cells?', ['chloroplast', 'nucleus', 'mitochondrion', 'cell membrane'], 0, 'Chloroplasts carry out photosynthesis in plant cells.'),
    q('BASIC SCIENCE', 'Human Body', 'Endocrine system', 'Which gland produces insulin?', ['pancreas', 'thyroid', 'adrenal gland', 'pituitary'], 0, 'The pancreas produces insulin to regulate blood sugar.'),
    q('BASIC SCIENCE', 'Genetics', 'Heredity', 'The passing of traits from parents to offspring is called ___.', ['heredity', 'mutation', 'adaptation', 'evolution'], 0, 'Heredity is the transmission of traits to offspring.'),
    q('BASIC SCIENCE', 'Ecology', 'Ecosystem', 'Which of these is a producer in an ecosystem?', ['grass', 'rabbit', 'fox', 'fungus'], 0, 'Grass makes its own food by photosynthesis.'),
    q('BASIC SCIENCE', 'Electricity', 'Ohm\u2019s law', 'If the current is 2 A and the resistance is 5 ohms, what is the voltage?', { correct: 10, distractors: [7, 3, 25] }, 'V = I x R = 2 x 5 = 10 volts.'),
    q('BASIC SCIENCE', 'Forces', 'Newton\u2019s first law', 'An object at rest stays at rest unless acted upon by a ___.', ['net external force', 'magnet', 'shadow', 'light ray'], 0, 'This is Newton\u2019s first law of motion.'),
    q('BASIC SCIENCE', 'Waves', 'Sound', 'Sound cannot travel through ___.', ['vacuum', 'air', 'water', 'steel'], 0, 'Sound needs a medium and cannot travel in a vacuum.'),
    q('BASIC SCIENCE', 'Health', 'Immunisation', 'Vaccines help the body develop ___.', ['immunity', 'dehydration', 'allergy only', 'fatigue'], 0, 'Vaccines stimulate the immune system to develop immunity.'),
  ],
  'VERBAL REASONING': [
    q('VERBAL REASONING', 'Classification', 'Odd one out', 'Which word is the odd one out: metre, litre, gram, pencil?', ['meter', 'litre', 'gram', 'pencil'], 0, 'Metre, litre and gram are units of measurement; pencil is not.'),
    q('VERBAL REASONING', 'Analogies', 'Whole and part', 'If library is to book, then orchard is to ___', ['tree', 'fruit seller', 'farmhouse', 'basket'], 0, 'An orchard contains trees as a library contains books.'),
    q('VERBAL REASONING', 'Logic', 'Deduction', 'All rectangles have four sides. This shape is a rectangle. Therefore it ___.', ['has four sides', 'is a square', 'is blue', 'has equal sides'], 0, 'The property applies to every rectangle.'),
    q('VERBAL REASONING', 'Synonyms', 'Meaning', 'Which word means the same as candid?', ['frank', 'shy', 'careful', 'slow'], 0, 'Candid means frank or honest.'),
    q('VERBAL REASONING', 'Antonyms', 'Opposites', 'Which word is the opposite of abundant?', ['scarce', 'plenty', 'large', 'rich'], 0, 'Scarce means in short supply, the opposite of abundant.'),
    q('VERBAL REASONING', 'Patterns', 'Letter series', 'Complete: B, D, G, K, ___', ['P', 'M', 'N', 'O'], 0, 'The gaps grow by one: +2, +3, +4, so +5 gives P.'),
    q('VERBAL REASONING', 'Word Pairs', 'Function', 'If thermometer is to temperature, then ruler is to ___', ['length', 'weight', 'time', 'volume'], 0, 'A ruler measures length as a thermometer measures temperature.'),
    q('VERBAL REASONING', 'Classification', 'Odd one out', 'Which word does not belong?', ['honesty', 'kindness', 'courage', 'table'], 0, 'The first three are virtues; table is furniture.'),
  ],
  'QUANTITATIVE REASONING': [
    q('QUANTITATIVE REASONING', 'Percentages', 'Reverse percentage', 'If 20% of a number is 30, what is the number?', { correct: 150, distractors: [120, 180, 60] }, 'Number = 30 / 0.2 = 150.'),
    q('QUANTITATIVE REASONING', 'Simple Interest', 'Amount after interest', 'N10,000 is deposited at 4% simple interest for 3 years. What is the total amount?', { correct: 11200, distractors: [10400, 12000, 10800] }, 'Interest = 10000 x 4 x 3 / 100 = 1200; amount = 11,200.'),
    q('QUANTITATIVE REASONING', 'Ratio', 'Sharing ratio', 'Divide 72 in the ratio 3:5. What is the larger share?', { correct: 45, distractors: [27, 36, 40] }, 'Total parts = 8; 5/8 x 72 = 45.'),
    q('QUANTITATIVE REASONING', 'Number Patterns', 'Mixed sequence', 'Complete: 2, 3, 6, 11, 18, ___', { correct: 27, distractors: [25, 26, 29] }, 'Differences are 1, 3, 5, 7, so next difference is 9: 18 + 9 = 27.'),
    q('QUANTITATIVE REASONING', 'Fractions', 'Fractional division', 'Calculate: 3/4 / 1/8', { correct: 6, distractors: [3, 8, 12] }, '3/4 x 8 = 6.'),
    q('QUANTITATIVE REASONING', 'Measurement', 'Volume', 'A cuboid is 10 cm by 6 cm by 4 cm. Find its volume.', { correct: 240, distractors: [60, 200, 280] }, '10 x 6 x 4 = 240 cm\u00b3.'),
    q('QUANTITATIVE REASONING', 'Statistics', 'Mean', 'The mean of five numbers is 18. Four of them are 12, 15, 20 and 22. Find the fifth.', { correct: 21, distractors: [18, 19, 24] }, 'Total = 5 x 18 = 90; known sum = 69; fifth = 21.'),
    q('QUANTITATIVE REASONING', 'Word Problems', 'Work rate', 'A worker earns N1,500 per day. How much does he earn in 3 weeks (6 working days per week)?', { correct: 27000, distractors: [18000, 24000, 30000] }, '3 weeks = 18 days; 18 x 1,500 = N27,000.'),
  ],
};

const PRIMARY_ENTRIES = { P1, P2, P3, P4, P5, P6 };

module.exports = Object.fromEntries(
  EXAMS.filter((exam) => exam.key.startsWith('P')).map((exam) => [
    exam.key,
    assembleExam(exam, PRIMARY_ENTRIES[exam.key]),
  ]),
);
