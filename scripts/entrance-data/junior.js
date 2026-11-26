'use strict';

const { question: q, numericOptions: num, assembleExam, EXAMS } = require('./common');

// ---------------------------------------------------------------------------
// JSS 1
// ---------------------------------------------------------------------------
const J1 = {
  MATHEMATICS: [
    q('MATHEMATICS', 'Directed Numbers', 'Addition', 'Calculate: -3 + 8', { correct: 5, distractors: [11, -5, 3] }, 'Start at -3 and move 8 places right: 5.'),
    q('MATHEMATICS', 'Number Theory', 'LCM', 'Find the lowest common multiple of 4 and 6.', { correct: 12, distractors: [24, 18, 10] }, 'Multiples of 4: 4, 8, 12; of 6: 6, 12. The first common one is 12.'),
    q('MATHEMATICS', 'Algebra', 'Like terms', 'Simplify: 3a + 5a - 2a', ['6a', '10a', '8a', '5a'], 0, '3 + 5 - 2 = 6, so the expression is 6a.'),
    q('MATHEMATICS', 'Algebra', 'Linear equations', 'Solve for x: x + 7 = 15', { correct: 8, distractors: [7, 9, 22] }, 'Subtract 7 from both sides: x = 8.'),
    q('MATHEMATICS', 'Geometry', 'Angles on a straight line', 'One angle on a straight line is 65\u00b0. Find the other angle.', { correct: 115, distractors: [125, 105, 65] }, 'Angles on a straight line add to 180\u00b0: 180 - 65 = 115\u00b0.'),
    q('MATHEMATICS', 'Mensuration', 'Area of triangle', 'Find the area of a triangle with base 10 cm and height 6 cm.', { correct: 30, distractors: [60, 36, 16] }, 'Area = 1/2 x base x height = 1/2 x 10 x 6 = 30 cm\u00b2.'),
    q('MATHEMATICS', 'Fractions', 'Fraction of a quantity', 'Find 3/5 of 45.', { correct: 27, distractors: [25, 30, 15] }, '45 / 5 = 9; 3 x 9 = 27.'),
    q('MATHEMATICS', 'Word Problems', 'Profit', 'A trader buys a bag for N500 and sells it for N650. Find the profit.', { correct: 150, distractors: [100, 200, 1150] }, 'Profit = selling price - cost price = N650 - N500 = N150.'),
  ],
  ENGLISH: [
    q('ENGLISH', 'Grammar', 'Relative pronouns', 'Choose the correct word: The boy ___ bike was stolen reported to the police.', ['whose', 'who', 'which', 'whom'], 0, 'Whose shows possession.'),
    q('ENGLISH', 'Grammar', 'Present perfect tense', 'Identify the tense: "She has lived in Kano since 2019."', ['present perfect', 'simple past', 'past perfect', 'future simple'], 0, 'Has lived with since indicates the present perfect tense.'),
    q('ENGLISH', 'Grammar', 'Prepositions', 'Choose the correct word: He is afraid ___ snakes.', ['of', 'to', 'with', 'by'], 0, 'The adjective afraid is followed by the preposition of.'),
    q('ENGLISH', 'Comprehension', 'Inference', 'Read: "Musa checked the forecast, then packed three umbrellas." What is most likely?', ['He expects heavy rain', 'He is going to the beach', 'He hates umbrellas', 'It is already sunny'], 0, 'Checking a forecast and packing umbrellas suggests he expects rain.'),
    q('ENGLISH', 'Vocabulary', 'Synonyms', 'Which word means the same as obtain?', ['get', 'lose', 'give', 'hide'], 0, 'Obtain means to get or acquire.'),
    q('ENGLISH', 'Vocabulary', 'Antonyms', 'Which word is the opposite of rare?', ['common', 'unusual', 'scarce', 'special'], 0, 'Common means frequently seen, the opposite of rare.'),
    q('ENGLISH', 'Writing', 'Apostrophes', 'Which phrase shows correct possession?', ['the boy\u2019s book', 'the boys book', 'the boy\u2019 book', 'the boys\u2019s book'], 0, 'Add \u2019s to a singular noun to show possession.'),
    q('ENGLISH', 'Literature', 'Simile', '"Her smile was like sunshine" is an example of a ___.', ['simile', 'metaphor', 'personification', 'hyperbole'], 0, 'A simile uses like or as to compare.'),
  ],
  'BASIC SCIENCE': [
    q('BASIC SCIENCE', 'Cells', 'Cell structures', 'Which part of a cell controls what enters and leaves it?', ['cell membrane', 'nucleus', 'cytoplasm', 'vacuole'], 0, 'The cell membrane regulates movement in and out of the cell.'),
    q('BASIC SCIENCE', 'Plants', 'Photosynthesis', 'Which of these is not needed for photosynthesis?', ['oxygen', 'sunlight', 'carbon dioxide', 'water'], 0, 'Oxygen is a product of photosynthesis, not a raw material.'),
    q('BASIC SCIENCE', 'Human Body', 'Digestive system', 'Where does digestion of food begin?', ['mouth', 'stomach', 'small intestine', 'liver'], 0, 'Digestion starts in the mouth with chewing and saliva.'),
    q('BASIC SCIENCE', 'Human Body', 'Circulatory system', 'Which blood vessels carry blood away from the heart?', ['arteries', 'veins', 'capillaries', 'lymph vessels'], 0, 'Arteries carry blood away from the heart.'),
    q('BASIC SCIENCE', 'Forces', 'Simple machines', 'The fixed point about which a lever turns is called the ___.', ['fulcrum', 'load', 'effort', 'pivot point load'], 0, 'A lever turns about its fulcrum.'),
    q('BASIC SCIENCE', 'Mixtures', 'Separation techniques', 'Which method separates an insoluble solid from a liquid?', ['filtration', 'distillation', 'evaporation', 'condensation'], 0, 'Filtration traps the solid while the liquid passes through.'),
    q('BASIC SCIENCE', 'Safety', 'Laboratory safety', 'Why do we wear goggles in a science laboratory?', ['to protect the eyes', 'to keep hair neat', 'to look professional only', 'to avoid writing notes'], 0, 'Goggles protect the eyes from splashes and flying particles.'),
    q('BASIC SCIENCE', 'Environment', 'Conservation', 'Which activity conserves natural resources?', ['recycling paper and plastic', 'burning waste', 'cutting down forests', 'pouring oil into drains'], 0, 'Recycling reduces the need for new raw materials.'),
  ],
  'BUSINESS STUDIES': [
    q('BUSINESS STUDIES', 'Introduction to Business', 'Definition', 'What is the main aim of most businesses?', ['to make profit', 'to give free goods', 'to avoid customers', 'to close early'], 0, 'Businesses generally operate to earn profit.'),
    q('BUSINESS STUDIES', 'Goods and Services', 'Classification', 'Which of these is a service?', ['hair cutting', 'a book', 'a chair', 'a pen'], 0, 'Hair cutting is an intangible service.'),
    q('BUSINESS STUDIES', 'Trade', 'Producer and consumer', 'A person who buys goods for use is called a ___.', ['consumer', 'producer', 'wholesaler', 'manufacturer'], 0, 'A consumer buys and uses goods or services.'),
    q('BUSINESS STUDIES', 'Trade', 'Retailing', 'A shop that sells goods directly to final consumers is a ___.', ['retailer', 'wholesaler', 'producer', 'importer'], 0, 'Retailers sell directly to the final consumer.'),
    q('BUSINESS STUDIES', 'Money', 'Functions of money', 'Money that allows people to exchange goods easily is a ___.', ['medium of exchange', 'store of value only', 'unit of account only', 'means of payment only'], 0, 'A medium of exchange removes the need for barter.'),
    q('BUSINESS STUDIES', 'Profit', 'Calculation', 'A trader sells goods for N8,000 that cost N6,500. What is the profit?', { correct: 1500, distractors: [1000, 2000, 14500] }, 'Profit = N8,000 - N6,500 = N1,500.'),
    q('BUSINESS STUDIES', 'Promotion', 'Advertising', 'What is the main purpose of advertising?', ['to inform and persuade customers', 'to hide product information', 'to reduce production', 'to stop competition'], 0, 'Advertising informs potential buyers and persuades them to purchase.'),
    q('BUSINESS STUDIES', 'Record Keeping', 'Importance', 'Why do businesses keep records?', ['to track income and expenses accurately', 'to avoid writing receipts', 'to hide profits', 'to reduce customers'], 0, 'Good records show the true financial position of a business.'),
  ],
  'PRE-VOCATIONAL STUDIES': [
    q('PRE-VOCATIONAL STUDIES', 'Workshop Safety', 'Rules', 'What should you do first before using a hand tool in the workshop?', ['inspect it for damage', 'use it immediately', 'share it with a friend', 'put it in water'], 0, 'Checking tools for damage prevents accidents.'),
    q('PRE-VOCATIONAL STUDIES', 'Measurement', 'Measuring tape', 'Which tool is best for measuring a long curved length?', ['flexible measuring tape', 'ruler only', 'set square', 'vernier caliper only'], 0, 'A flexible tape follows curves that a rigid ruler cannot.'),
    q('PRE-VOCATIONAL STUDIES', 'Tools', 'Hammer', 'What is the main use of a claw hammer?', ['driving and removing nails', 'cutting wood lengthwise', 'tightening screws', 'measuring angles'], 0, 'The claw pulls nails while the head drives them in.'),
    q('PRE-VOCATIONAL STUDIES', 'First Aid', 'Minor cuts', 'What is the first step for a minor cut?', ['clean the wound with water', 'cover it with sawdust', 'ignore it', 'apply oil'], 0, 'Cleaning with water removes dirt before dressing the cut.'),
    q('PRE-VOCATIONAL STUDIES', 'Tools', 'Screwdriver', 'Which tool is used to drive screws?', ['screwdriver', 'chisel', 'hacksaw', 'file'], 0, 'A screwdriver turns screws into place.'),
    q('PRE-VOCATIONAL STUDIES', 'Electrical Safety', 'Repairs', 'Before repairing an electrical appliance, you should ___.', ['switch off the power supply', 'increase the voltage', 'wet your hands', 'remove the fuse while live'], 0, 'Isolating the supply prevents electric shock.'),
    q('PRE-VOCATIONAL STUDIES', 'Woodwork', 'Basic joints', 'Which joint is formed by cutting a slot and a matching tongue?', ['mortise and tenon', 'butt joint', 'lap joint', 'dovetail joint'], 0, 'A mortise and tenon joint has a slot (mortise) and tongue (tenon).'),
    q('PRE-VOCATIONAL STUDIES', 'Careers', 'Electrician', 'Which professional installs and repairs building wiring?', ['electrician', 'plumber', 'painter', 'tailor'], 0, 'Electricians work on electrical installations.'),
  ],
};

// ---------------------------------------------------------------------------
// JSS 2
// ---------------------------------------------------------------------------
const J2 = {
  MATHEMATICS: [
    q('MATHEMATICS', 'Simultaneous Equations', 'Linear equations', 'If x + y = 10 and x - y = 4, find x.', { correct: 7, distractors: [6, 8, 5] }, 'Adding the equations gives 2x = 14, so x = 7.'),
    q('MATHEMATICS', 'Algebra', 'Factorisation', 'Factorise completely: x\u00b2 + 5x + 6', ['(x + 2)(x + 3)', '(x + 1)(x + 6)', '(x + 5)(x + 1)', '(x - 2)(x - 3)'], 0, 'The numbers 2 and 3 multiply to 6 and add to 5.'),
    q('MATHEMATICS', 'Inequalities', 'Linear inequalities', 'Solve: 2x + 3 < 11', ['x < 4', 'x > 4', 'x < 7', 'x < 8'], 0, '2x < 8, so x < 4.'),
    q('MATHEMATICS', 'Scale and Measurement', 'Map scale', 'A map scale is 1:1000. How far is 5 cm on the map in real life?', ['50 m', '5 m', '500 m', '1000 m'], 0, '5 cm x 1000 = 5000 cm = 50 m.'),
    q('MATHEMATICS', 'Simple Interest', 'Interest', 'Find the simple interest on N40,000 at 5% per annum for 2 years.', { correct: 4000, distractors: [2000, 8000, 42000] }, 'I = PRT/100 = 40000 x 5 x 2 / 100 = N4,000.'),
    q('MATHEMATICS', 'Probability', 'Simple events', 'A bag has 3 red and 5 blue balls. What is P(red)?', ['3/8', '5/8', '3/5', '1/2'], 0, 'Total balls = 8; red = 3, so P(red) = 3/8.'),
    q('MATHEMATICS', 'Statistics', 'Mean', 'Find the mean of 10, 12, 14, 16 and 18.', { correct: 14, distractors: [12, 15, 16] }, 'Sum = 70; 70 / 5 = 14.'),
    q('MATHEMATICS', 'Mensuration', 'Circumference', 'Find the circumference of a circle of radius 14 cm. Use pi = 22/7.', { correct: 88, distractors: [44, 154, 28] }, 'C = 2\u03c0r = 2 x 22/7 x 14 = 88 cm.'),
  ],
  ENGLISH: [
    q('ENGLISH', 'Grammar', 'Second conditional', 'Which sentence uses the second conditional correctly?', ['If I had time, I would travel more.', 'If I have time, I would travel more.', 'If I had time, I will travel more.', 'If I will have time, I travel more.'], 0, 'Second conditional uses if + past, would + base verb.'),
    q('ENGLISH', 'Grammar', 'Reported speech', 'Change to reported speech: "I have left," he said.', ['He said he had left.', 'He said he has left.', 'He said he left yesterday.', 'He says he had left.'], 0, 'Present perfect changes to past perfect in reported speech.'),
    q('ENGLISH', 'Grammar', 'Conjunctive adverbs', 'Choose the correct word: She studied hard. ___, she passed.', ['Consequently', 'However', 'Meanwhile', 'Nevertheless'], 0, 'Consequently shows a result of the first sentence.'),
    q('ENGLISH', 'Grammar', 'Passive voice', 'Change to passive: "She has written the report."', ['The report has been written by her.', 'The report has written by her.', 'The report is written by her.', 'She has been written the report.'], 0, 'Present perfect passive is has/have been + past participle.'),
    q('ENGLISH', 'Comprehension', 'Tone', 'Read: "Oh wonderful, another exam tomorrow! Just what I wanted." The tone is ___.', ['sarcastic', 'joyful', 'formal', 'neutral'], 0, 'Positive words in a negative situation show sarcasm.'),
    q('ENGLISH', 'Vocabulary', 'Collocations', 'Choose the correct collocation.', ['make a decision', 'do a decision', 'take a decision of', 'give a decision to'], 0, 'The standard collocation is make a decision.'),
    q('ENGLISH', 'Literature', 'Conflict', 'A character struggling against a storm is experiencing ___.', ['external conflict', 'internal conflict', 'no conflict', 'flashback'], 0, 'External conflict is a struggle against an outside force.'),
    q('ENGLISH', 'Writing', 'Thesis statement', 'A thesis statement should ___.', ['state the main argument of an essay', 'be the last sentence of each paragraph', 'always be a question', 'contain a quotation'], 0, 'A thesis presents the central claim of an essay.'),
  ],
  'BASIC SCIENCE': [
    q('BASIC SCIENCE', 'Respiration', 'Energy release', 'What are the products of aerobic respiration?', ['carbon dioxide, water and energy', 'oxygen and glucose', 'glucose and nitrogen', 'water and oxygen only'], 0, 'Glucose and oxygen react to produce carbon dioxide, water and energy.'),
    q('BASIC SCIENCE', 'Nervous System', 'Neurones', 'The basic cell of the nervous system is the ___.', ['neurone', 'alveolus', 'nephron', 'osteocyte'], 0, 'Neurones transmit nerve impulses.'),
    q('BASIC SCIENCE', 'Reproduction', 'Fertilisation', 'Fertilisation occurs when ___.', ['a sperm fuses with an ovum', 'an ovum is released', 'the uterus contracts', 'a fetus is born'], 0, 'Fertilisation is the fusion of sperm and ovum.'),
    q('BASIC SCIENCE', 'Genetics', 'Dominant traits', 'A trait that shows even when only one allele is present is ___.', ['dominant', 'recessive', 'hidden', 'neutral'], 0, 'A dominant allele expresses itself in a heterozygote.'),
    q('BASIC SCIENCE', 'Chemistry', 'Elements', 'What is the chemical symbol for sodium?', ['Na', 'So', 'S', 'N'], 0, 'Sodium has the symbol Na from the Latin natrium.'),
    q('BASIC SCIENCE', 'Matter', 'Changes', 'Which of these is a chemical change?', ['rusting of iron', 'melting of ice', 'cutting paper', 'boiling water'], 0, 'Rusting forms a new substance, iron oxide.'),
    q('BASIC SCIENCE', 'Forces', 'Friction', 'Friction is useful when ___.', ['walking on a floor', 'wearing out machine parts', 'slowing a sliding box', 'causing heat in engines'], 0, 'Friction between shoes and the floor prevents slipping.'),
    q('BASIC SCIENCE', 'Ecology', 'Food web', 'A food web is best described as ___.', ['several interconnected food chains', 'one straight food chain', 'a list of producers only', 'a map of an ecosystem'], 0, 'A food web consists of many linked food chains.'),
  ],
  'BUSINESS STUDIES': [
    q('BUSINESS STUDIES', 'Business Ownership', 'Sole proprietorship', 'A business owned and managed by one person is a ___.', ['sole proprietorship', 'partnership', 'company', 'cooperative'], 0, 'A sole proprietorship has a single owner.'),
    q('BUSINESS STUDIES', 'Production', 'Division of labour', 'Division of labour means ___.', ['splitting work into specialised tasks', 'employing no workers', 'sharing profits only', 'closing a factory'], 0, 'Specialising tasks increases efficiency.'),
    q('BUSINESS STUDIES', 'Marketing', 'Marketing mix', 'Which is not one of the 4Ps of marketing?', ['Place', 'Product', 'Price', 'Profit'], 0, 'The 4Ps are Product, Price, Place and Promotion.'),
    q('BUSINESS STUDIES', 'Demand and Supply', 'Price changes', 'When demand for a product rises and supply stays the same, price usually ___.', ['rises', 'falls', 'stays the same', 'becomes zero'], 0, 'Excess demand pushes price upward.'),
    q('BUSINESS STUDIES', 'Finance', 'Budget', 'A budget is ___.', ['a plan of expected income and expenditure', 'a receipt for goods', 'a list of customers only', 'a type of advertisement'], 0, 'Budgets plan income and spending.'),
    q('BUSINESS STUDIES', 'Risk Management', 'Insurance', 'The main purpose of insurance is to ___.', ['transfer financial risk', 'guarantee profit', 'remove all taxes', 'replace record keeping'], 0, 'Insurance transfers risk to an insurer in return for premiums.'),
    q('BUSINESS STUDIES', 'Communication', 'Business messages', 'Which is an example of internal business communication?', ['a memo to staff', 'an advert on television', 'a newspaper article', 'a customer complaint advert'], 0, 'A memo sent to staff is internal communication.'),
    q('BUSINESS STUDIES', 'Taxation', 'Types of tax', 'A tax charged on income earned is called ___.', ['income tax', 'sales tax', 'import duty', 'stamp duty'], 0, 'Income tax is levied on earnings.'),
  ],
  'PRE-VOCATIONAL STUDIES': [
    q('PRE-VOCATIONAL STUDIES', 'Technical Drawing', 'Instruments', 'Which instrument is used to draw and measure angles?', ['protractor', 'compass only', 'ruler only', 'set square only'], 0, 'A protractor measures angles in degrees.'),
    q('PRE-VOCATIONAL STUDIES', 'Woodwork', 'Saws', 'Which saw is designed for cutting across the grain of wood?', ['cross-cut saw', 'rip saw', 'hacksaw only', 'coping saw only'], 0, 'A cross-cut saw cuts across wood grain.'),
    q('PRE-VOCATIONAL STUDIES', 'Woodwork', 'Planing', 'Which tool smooths and levels a wooden surface?', ['plane', 'hammer', 'chisel', 'brace'], 0, 'A plane removes thin shavings to smooth wood.'),
    q('PRE-VOCATIONAL STUDIES', 'Safety', 'Protective equipment', 'Which protective item should be worn when grinding metal?', ['safety glasses', 'sandals', 'loose sleeves', 'headphones only'], 0, 'Safety glasses protect eyes from flying sparks.'),
    q('PRE-VOCATIONAL STUDIES', 'Electrical Work', 'Circuit', 'Which component opens or closes an electrical circuit?', ['switch', 'resistor only', 'wire only', 'lamp only'], 0, 'A switch controls whether current flows.'),
    q('PRE-VOCATIONAL STUDIES', 'First Aid', 'Burns', 'What is the recommended first action for a minor burn?', ['cool it under cool running water', 'rub it with oil', 'apply ice directly', 'ignore it'], 0, 'Cool running water reduces heat and damage.'),
    q('PRE-VOCATIONAL STUDIES', 'Careers', 'Plumber', 'Which professional installs water pipes and fittings?', ['plumber', 'carpenter', 'tailor', 'painter'], 0, 'Plumbers work with pipes and water systems.'),
    q('PRE-VOCATIONAL STUDIES', 'Work Practice', 'Teamwork', 'Why is teamwork important in a workshop?', ['it combines skills and improves safety', 'it removes the need for tools', 'it makes planning unnecessary', 'it increases waste'], 0, 'Teamwork shares skills and helps monitor safety.'),
  ],
};

// ---------------------------------------------------------------------------
// JSS 3
// ---------------------------------------------------------------------------
const J3 = {
  MATHEMATICS: [
    q('MATHEMATICS', 'Quadratic Equations', 'Factorisation method', 'Solve: x\u00b2 - 5x + 6 = 0', ['x = 2 or x = 3', 'x = -2 or x = -3', 'x = 1 or x = 6', 'x = 5 or x = 6'], 0, 'The expression factorises as (x - 2)(x - 3).'),
    q('MATHEMATICS', 'Number Bases', 'Binary to decimal', 'Convert 1010 base 2 to decimal.', { correct: 10, distractors: [8, 12, 1010] }, '1 x 8 + 0 x 4 + 1 x 2 + 0 x 1 = 10.'),
    q('MATHEMATICS', 'Sets', 'Union', 'If A = {1, 2, 3} and B = {3, 4}, find A union B.', ['{1, 2, 3, 4}', '{3}', '{1, 2, 4}', '{1, 2, 3, 3, 4}'], 0, 'Union contains every element from both sets without repeats.'),
    q('MATHEMATICS', 'Geometry', 'Quadrilateral angles', 'The angles of a quadrilateral are 80\u00b0, 100\u00b0 and 90\u00b0. Find the fourth angle.', { correct: 90, distractors: [80, 100, 110] }, 'Angles in a quadrilateral sum to 360\u00b0: 360 - 270 = 90\u00b0.'),
    q('MATHEMATICS', 'Similarity', 'Scale factor', 'A map uses a scale factor of 1:50. A length of 3 cm on the map represents what real length?', ['150 cm', '50 cm', '300 cm', '153 cm'], 0, '3 x 50 = 150 cm.'),
    q('MATHEMATICS', 'Statistics', 'Median', 'Find the median of 7, 9, 12, 15, 18, 21, 24.', { correct: 15, distractors: [12, 16, 18] }, 'With seven ordered values, the median is the fourth: 15.'),
    q('MATHEMATICS', 'Probability', 'Dice', 'A fair die is rolled once. What is the probability of an even number?', ['1/2', '1/3', '1/6', '2/3'], 0, 'Even numbers are 2, 4, 6: 3 outcomes out of 6.'),
    q('MATHEMATICS', 'Word Problems', 'Age problem', 'A father is twice as old as his son. The sum of their ages is 54. How old is the son?', { correct: 18, distractors: [27, 36, 24] }, 'Let son = x, father = 2x; 3x = 54, so x = 18.'),
  ],
  ENGLISH: [
    q('ENGLISH', 'Grammar', 'Subjunctive', 'Choose the correct form: It is essential that every student ___ on time.', ['be', 'is', 'are', 'will be'], 0, 'Expressions of necessity take the base form: that he be present.'),
    q('ENGLISH', 'Grammar', 'Inversion', 'Choose the correct form: Never ___ such a bright student.', ['have I seen', 'I have seen', 'I saw', 'did I saw'], 0, 'Negative adverbials at the start invert the auxiliary and subject.'),
    q('ENGLISH', 'Comprehension', 'Bias detection', 'Headline: "Reckless Youth Destroy Public Property." Which is more neutral?', ['Youth Arrested After Property Damage', 'Wild Youths Strike Again', 'Evil Crowd Destroys Park', 'Angry Mob Wreaks Havoc'], 0, 'The neutral version reports facts without loaded labels.'),
    q('ENGLISH', 'Writing', 'Summary writing', 'When summarising a passage, you should ___.', ['keep only the essential points', 'copy the first paragraph only', 'add your own conclusions', 'repeat each example'], 0, 'A summary condenses the main ideas into fewer words.'),
    q('ENGLISH', 'Literature', 'Personification', '"The wind whispered through the trees" is an example of ___.', ['personification', 'simile', 'metaphor', 'hyperbole'], 0, 'Whispering is a human action given to the wind.'),
    q('ENGLISH', 'Vocabulary', 'Connotation', 'Which word has the most positive connotation?', ['slim', 'skinny', 'thin', 'scrawny'], 0, 'Slim is usually complimentary, unlike the other options.'),
    q('ENGLISH', 'Writing', 'Register', 'Which register suits a job application letter?', ['formal professional', ' colloquial', 'text-message style', 'poetic'], 0, 'Job applications require polite, formal language.'),
    q('ENGLISH', 'Writing', 'Semicolons', 'Which sentence uses a semicolon correctly?', ['I finished my work; then I left.', 'I finished my work; then, left.', 'I finished; my work then I left.', 'I finished my work; then left I.'], 0, 'A semicolon joins two complete clauses.'),
  ],
  'BASIC SCIENCE': [
    q('BASIC SCIENCE', 'Homeostasis', 'Internal balance', 'The maintenance of a stable internal environment is called ___.', ['homeostasis', 'metabolism', 'digestion', 'excretion'], 0, 'Homeostasis keeps conditions such as temperature and glucose steady.'),
    q('BASIC SCIENCE', 'Cells', 'Cell division', 'Which type of cell division produces gametes?', ['meiosis', 'mitosis', 'binary fission only', 'budding'], 0, 'Meiosis halves the chromosome number to form gametes.'),
    q('BASIC SCIENCE', 'Genetics', 'Punnett square', 'Crossing TT with tt for tallness gives offspring that are ___.', ['all tall', 'all short', 'half tall half short', 'all medium'], 0, 'All offspring are Tt and show the dominant tall trait.'),
    q('BASIC SCIENCE', 'Chemistry', 'Ionic bonding', 'Ionic bonds typically form between ___.', ['a metal and a non-metal', 'two non-metals', 'two metals', 'two noble gases'], 0, 'Electron transfer between a metal and non-metal forms ions.'),
    q('BASIC SCIENCE', 'Chemistry', 'Acids and bases', 'A solution with pH 3 is ___.', ['acidic', 'neutral', 'alkaline', 'basic'], 0, 'pH values below 7 are acidic.'),
    q('BASIC SCIENCE', 'Waves', 'Wave properties', 'The distance between two consecutive crests is the ___.', ['wavelength', 'amplitude', 'frequency', 'period'], 0, 'Wavelength is the distance between matching points on a wave.'),
    q('BASIC SCIENCE', 'Magnetism', 'Electromagnet', 'An electromagnet becomes magnetic when ___.', ['current flows through its coil', 'it is painted', 'it is heated strongly', 'it is placed in water'], 0, 'Electric current in the coil produces a magnetic field.'),
    q('BASIC SCIENCE', 'Environment', 'Pollution control', 'Which practice reduces air pollution in cities?', ['using public transport', 'burning more fossil fuels', 'increasing open refuse burning', 'removing trees'], 0, 'Public transport reduces the number of polluting vehicles.'),
  ],
  'BUSINESS STUDIES': [
    q('BUSINESS STUDIES', 'Business Ownership', 'Limited liability', 'A key advantage of a limited liability company is ___.', ['shareholders risk only their investment', 'no records are needed', 'no tax is paid', 'all decisions are made by government'], 0, 'Liability is limited to the amount invested.'),
    q('BUSINESS STUDIES', 'Finance', 'Stock exchange', 'A stock exchange is a market for ___.', ['shares and securities', 'food crops only', 'second-hand clothes only', 'government orders only'], 0, 'Shares and other securities are traded there.'),
    q('BUSINESS STUDIES', 'Costs', 'Break-even', 'At break-even point, total revenue ___.', ['equals total cost', 'exceeds total cost', 'is less than total cost', 'is zero'], 0, 'At break-even there is neither profit nor loss.'),
    q('BUSINESS STUDIES', 'Promotion', 'Advertising media', 'Which medium reaches a national audience quickly through sound?', ['radio', 'poster in one shop', 'local notice board', 'personal letter'], 0, 'Radio broadcasts to a wide audience.'),
    q('BUSINESS STUDIES', 'Ethics', 'Business ethics', 'Honest dealing with customers is part of ___.', ['business ethics', 'monopoly power', 'price fixing', 'tax evasion'], 0, 'Ethics concerns moral principles in business conduct.'),
    q('BUSINESS STUDIES', 'Documentation', 'Invoice', 'Which document requests or records payment for goods supplied?', ['invoice', 'receipt only', 'curriculum vitae', 'delivery note only'], 0, 'An invoice states what was supplied and the amount due.'),
    q('BUSINESS STUDIES', 'Distribution', 'Channel of distribution', 'A producer selling directly to consumers uses a ___.', ['direct channel', 'wholesaler only', 'agent only', 'no channel'], 0, 'Direct distribution removes intermediaries.'),
    q('BUSINESS STUDIES', 'Costs', 'Fixed costs', 'Which is an example of a fixed cost?', ['factory rent', 'raw materials', 'packaging per unit', 'commission per sale'], 0, 'Rent does not change with output in the short run.'),
  ],
  'PRE-VOCATIONAL STUDIES': [
    q('PRE-VOCATIONAL STUDIES', 'Technical Drawing', 'Scale drawing', 'A drawing is made to a scale of 1:20. A real length of 4 m is drawn as ___.', ['20 cm', '4 cm', '80 cm', '2 cm'], 0, '4 m = 400 cm; 400 / 20 = 20 cm.'),
    q('PRE-VOCATIONAL STUDIES', 'Technical Drawing', 'Set square', 'Which instrument helps draw accurate parallel and perpendicular lines?', ['set square', 'compass only', 'protractor only', 'hammer'], 0, 'A set square guides accurate straight lines at set angles.'),
    q('PRE-VOCATIONAL STUDIES', 'Woodwork', 'Joints', 'Which joint is strong for joining two pieces of wood at a corner?', ['mortise and tenon', 'butt joint only', 'tape joint', 'glue-only joint'], 0, 'The mortise and tenon gives a strong corner joint.'),
    q('PRE-VOCATIONAL STUDIES', 'Electrical Work', 'Fuse', 'What is the purpose of a fuse in a circuit?', ['to break the circuit when current is excessive', 'to increase voltage', 'to store energy', 'to measure length'], 0, 'A fuse melts and breaks the circuit during overload.'),
    q('PRE-VOCATIONAL STUDIES', 'Safety', 'Signs', 'A yellow triangular sign in a workshop usually means ___.', ['warning', 'fire equipment only', 'exit only', 'first aid only'], 0, 'Yellow triangles warn of possible danger.'),
    q('PRE-VOCATIONAL STUDIES', 'First Aid', 'Electric shock', 'What should you do first for someone in contact with a live wire?', ['isolate the power source', 'pull them with bare hands', 'pour water on them', 'ignore it'], 0, 'Cut the power before touching the person.'),
    q('PRE-VOCATIONAL STUDIES', 'Careers', 'Welder', 'Which professional joins metal parts using heat?', ['welder', 'tailor', 'electrician only', 'painter'], 0, 'Welders use heat to fuse metal parts.'),
    q('PRE-VOCATIONAL STUDIES', 'Quality Control', 'Inspection', 'Why do workshops inspect finished products?', ['to check they meet required standards', 'to make them heavier', 'to remove all records', 'to reduce customer feedback'], 0, 'Inspection ensures quality and safety standards are met.'),
  ],
};

const JUNIOR_ENTRIES = { J1, J2, J3 };

module.exports = Object.fromEntries(
  EXAMS.filter((exam) => exam.key.startsWith('J')).map((exam) => [
    exam.key,
    assembleExam(exam, JUNIOR_ENTRIES[exam.key]),
  ]),
);
