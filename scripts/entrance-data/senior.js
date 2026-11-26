'use strict';

const { question: q, numericOptions: num, assembleExam, EXAMS } = require('./common');

// ---------------------------------------------------------------------------
// SS 1
// ---------------------------------------------------------------------------
const S1 = {
  MATHEMATICS: [
    q('MATHEMATICS', 'Quadratic Equations', 'Factorisation', 'Solve: x\u00b2 - 7x + 12 = 0', ['x = 3 or x = 4', 'x = -3 or x = -4', 'x = 2 or x = 6', 'x = 1 or x = 12'], 0, 'The factors are (x - 3)(x - 4).'),
    q('MATHEMATICS', 'Functions', 'Function notation', 'If f(x) = 2x + 3, find f(4).', { correct: 11, distractors: [8, 10, 14] }, 'f(4) = 2 x 4 + 3 = 11.'),
    q('MATHEMATICS', 'Coordinate Geometry', 'Mid-point', 'Find the mid-point of (2, 3) and (6, 7).', ['(4, 5)', '(3, 4)', '(8, 10)', '(2, 2)'], 0, 'Mid-point = ((2+6)/2, (3+7)/2) = (4, 5).'),
    q('MATHEMATICS', 'Trigonometry', 'Standard ratios', 'What is sin 30\u00b0?', ['1/2', '1/\u221a2', '\u221a3/2', '1'], 0, 'In a 30-60-90 triangle, sin 30\u00b0 = opposite/hypotenuse = 1/2.'),
    q('MATHEMATICS', 'Statistics', 'Range', 'Find the range of 5, 12, 8, 20 and 3.', { correct: 17, distractors: [15, 12, 9] }, 'Range = highest - lowest = 20 - 3 = 17.'),
    q('MATHEMATICS', 'Indices', 'Laws of indices', 'Simplify: 2\u2075 / 2\u00b3', ['2\u00b2', '2\u2078', '2\u00b9\u2075', '4\u00b2'], 0, 'Subtract powers when dividing: 2\u2075\u207b\u00b3 = 2\u00b2.'),
    q('MATHEMATICS', 'Sets', 'Intersection', 'If A = {1, 2, 3} and B = {2, 3, 4}, find A \u2229 B.', ['{2, 3}', '{1, 2, 3, 4}', '{1, 4}', '{2, 3, 4}'], 0, 'Intersection contains only elements common to both sets.'),
  ],
  ENGLISH: [
    q('ENGLISH', 'Grammar', 'Reported speech', 'Change to reported speech: "I will call you," he promised.', ['He promised he would call me.', 'He promised he will call me.', 'He promised he calls me.', 'He promises he would call me.'], 0, 'In reported speech, will changes to would.'),
    q('ENGLISH', 'Grammar', 'Passive voice', 'Change to passive: "They had finished the work."', ['The work had been finished by them.', 'The work has been finished by them.', 'The work had finished by them.', 'The work was finishing by them.'], 0, 'Past perfect passive is had been + past participle.'),
    q('ENGLISH', 'Comprehension', 'Inference', 'Read: "The minister arrived late, yet the crowd still cheered loudly." What can be inferred?', ['The crowd remained supportive', 'The crowd was angry', 'The minister did not speak', 'The event was cancelled'], 0, 'Cheering despite lateness shows continued support.'),
    q('ENGLISH', 'Vocabulary', 'Advanced lexis', 'A meticulous worker is ___.', ['very careful and precise', 'careless', 'lazy', 'noisy'], 0, 'Meticulous means showing great attention to detail.'),
    q('ENGLISH', 'Literature', 'Irony', 'A fire station burning down is an example of ___.', ['situational irony', 'dramatic irony', 'verbal irony', 'foreshadowing'], 0, 'The outcome is the opposite of what is expected.'),
    q('ENGLISH', 'Writing', 'Cohesion', 'Which device best links ideas in an essay?', ['cohesive devices such as however and therefore', 'random quotations only', 'capital letters only', 'repeating the title'], 0, 'Cohesive devices show relationships between ideas.'),
    q('ENGLISH', 'Grammar', 'Concessions', 'Which sentence uses although correctly?', ['Although it rained, the match continued.', 'Despite it rained, the match continued.', 'Although of the rain, the match continued.', 'Despite of rain, the match continued.'], 0, 'Although is followed by a clause; despite is followed by a noun phrase.'),
  ],
  PHYSICS: [
    q('PHYSICS', 'Motion', 'Average speed', 'A runner covers 100 m in 20 s. What is the average speed?', { correct: 5, distractors: [10, 4, 20] }, 'Speed = distance / time = 100 / 20 = 5 m/s.'),
    q('PHYSICS', 'Forces', 'Newton\u2019s second law', 'A force acts on a 2 kg mass producing an acceleration of 3 m/s\u00b2. Find the force.', { correct: 6, distractors: [5, 9, 1.5] }, 'F = ma = 2 x 3 = 6 N.'),
    q('PHYSICS', 'Work and Energy', 'Work done', 'Calculate the work done by a 10 N force moving an object 5 m in its direction.', { correct: 50, distractors: [15, 2, 105] }, 'Work = force x distance = 10 x 5 = 50 J.'),
    q('PHYSICS', 'Waves', 'Wave speed', 'A wave has frequency 50 Hz and wavelength 0.4 m. Find its speed.', { correct: 20, distractors: [125, 50.4, 200] }, 'Speed = frequency x wavelength = 50 x 0.4 = 20 m/s.'),
    q('PHYSICS', 'Electricity', 'Ohm\u2019s law', 'A current of 3 A flows through a 4 \u03a9 resistor. What is the voltage?', { correct: 12, distractors: [7, 0.75, 34] }, 'V = IR = 3 x 4 = 12 V.'),
    q('PHYSICS', 'Heat', 'Specific heat capacity', 'Heating a substance with a high specific heat capacity requires ___.', ['more energy per degree rise', 'less energy per degree rise', 'no energy', 'energy only at boiling'], 0, 'High specific heat capacity means more energy is needed for each degree of temperature rise.'),
    q('PHYSICS', 'Energy', 'Kinetic energy', 'Doubling the speed of a moving object multiplies its kinetic energy by ___.', ['4', '2', '1/2', '8'], 0, 'Kinetic energy is proportional to speed squared: 2\u00b2 = 4.'),
  ],
  CHEMISTRY: [
    q('CHEMISTRY', 'Atomic Structure', 'Atomic number', 'The atomic number of an element equals the number of ___.', ['protons', 'neutrons only', 'electron shells only', 'nuclei'], 0, 'Atomic number is the number of protons in the nucleus.'),
    q('CHEMISTRY', 'Atomic Structure', 'Electronic configuration', 'What is the electronic configuration of sodium (atomic number 11)?', ['2, 8, 1', '2, 9', '1, 8, 2', '2, 8, 2'], 0, 'Eleven electrons fill shells as 2, 8, then 1.'),
    q('CHEMISTRY', 'Bonding', 'Valency', 'What is the usual valency of oxygen?', ['2', '1', '3', '4'], 0, 'Oxygen needs two electrons to complete its outer shell.'),
    q('CHEMISTRY', 'Acids and Bases', 'Neutralisation', 'An acid reacts with a base to produce ___.', ['salt and water', 'oxygen only', 'hydrogen only', 'a metal only'], 0, 'Neutralisation forms a salt and water.'),
    q('CHEMISTRY', 'Periodic Table', 'Group 1', 'Elements in Group 1 of the periodic table are called ___.', ['alkali metals', 'halogens', 'noble gases', 'transition metals'], 0, 'Group 1 elements are reactive alkali metals.'),
    q('CHEMISTRY', 'Molecules', 'Water', 'How many hydrogen atoms are in one molecule of water?', { correct: 2, distractors: [1, 3, 4] }, 'The formula H\u2082O shows two hydrogen atoms.'),
    q('CHEMISTRY', 'States of Matter', 'Solids', 'In a solid, particles are ___.', ['closely packed and vibrate in fixed positions', 'far apart and move freely', 'able to flow past one another', 'completely stationary'], 0, 'Solid particles are tightly packed and only vibrate about fixed positions.'),
  ],
  BIOLOGY: [
    q('BIOLOGY', 'Cells', 'Plant cell structures', 'Which structure gives plant cells their rigid shape?', ['cell wall', 'cell surface membrane', 'cytoplasm', 'nucleolus'], 0, 'The cellulose cell wall provides support and shape.'),
    q('BIOLOGY', 'Nutrition', 'Photosynthesis', 'Which of these is a product of photosynthesis?', ['glucose', 'carbon dioxide', 'nitrogen', 'water'], 0, 'Photosynthesis produces glucose and oxygen.'),
    q('BIOLOGY', 'Digestion', 'Enzymes', 'Which enzyme begins starch digestion in the mouth?', ['amylase', 'lipase', 'pepsin', 'trypsin'], 0, 'Salivary amylase breaks starch into simpler sugars.'),
    q('BIOLOGY', 'Circulation', 'Blood', 'Which component of blood carries oxygen?', ['haemoglobin in red blood cells', 'plasma only', 'platelets', 'white blood cells'], 0, 'Haemoglobin binds oxygen in red blood cells.'),
    q('BIOLOGY', 'Reproduction', 'Male reproductive system', 'Where are sperm cells produced?', ['testes', 'ovaries', 'kidneys', 'lungs'], 0, 'The testes produce sperm and testosterone.'),
    q('BIOLOGY', 'Ecology', 'Trophic levels', 'Plants occupy which trophic level?', ['producers', 'primary consumers', 'secondary consumers', 'decomposers'], 0, 'Plants make their own food and are producers.'),
  ],
  GEOGRAPHY: [
    q('GEOGRAPHY', 'Map Work', 'Latitude', 'The imaginary line at 0\u00b0 latitude is called the ___.', ['Equator', 'Prime Meridian', 'Tropic of Cancer', 'International Date Line'], 0, 'The Equator divides the earth into northern and southern hemispheres.'),
    q('GEOGRAPHY', 'Climate', 'Tropical rainforest', 'Which feature characterises a tropical rainforest climate?', ['high rainfall all year round', 'long dry winter only', 'permanent snow', 'very low rainfall'], 0, 'Tropical rainforests receive heavy rainfall throughout the year.'),
    q('GEOGRAPHY', 'Map Work', 'Scale conversion', 'On a 1:50,000 map, 2 cm represents what real distance?', ['1 km', '500 m', '50 km', '10 km'], 0, '2 cm x 50,000 = 100,000 cm = 1 km.'),
    q('GEOGRAPHY', 'Nigeria', 'Capital city', 'What is the capital city of Nigeria?', ['Abuja', 'Lagos', 'Kano', 'Port Harcourt'], 0, 'Abuja became Nigeria\u2019s capital in 1991.'),
    q('GEOGRAPHY', 'Rivers', 'Erosion', 'A deep narrow valley cut by a river is called a ___.', ['canyon', 'delta', 'floodplain', 'meander'], 0, 'Canyons form through strong vertical river erosion.'),
    q('GEOGRAPHY', 'Weather and Climate', 'Definitions', 'Climate differs from weather because it ___.', ['describes average conditions over a long period', 'changes every minute only', 'refers to today\u2019s rain only', 'is measured only by wind'], 0, 'Climate is the long-term average of weather conditions.'),
  ],
};

// ---------------------------------------------------------------------------
// SS 2
// ---------------------------------------------------------------------------
const S2 = {
  MATHEMATICS: [
    q('MATHEMATICS', 'Quadratic Equations', 'Quadratic formula', 'Solve x\u00b2 + 3x - 4 = 0.', ['x = 1 or x = -4', 'x = -1 or x = 4', 'x = 2 or x = -2', 'x = 4 or x = -1'], 0, 'The factors are (x - 1)(x + 4).'),
    q('MATHEMATICS', 'Matrices', 'Determinant', 'Find the determinant of the matrix [[2, 3], [1, 4]].', { correct: 5, distractors: [11, -5, 8] }, 'Determinant = 2 x 4 - 3 x 1 = 5.'),
    q('MATHEMATICS', 'Vectors', 'Magnitude', 'Find the magnitude of the vector (3, 4).', { correct: 5, distractors: [7, 12, 25] }, 'Magnitude = \u221a(3\u00b2 + 4\u00b2) = \u221a25 = 5.'),
    q('MATHEMATICS', 'Trigonometry', 'Standard ratios', 'What is tan 60\u00b0?', ['\u221a3', '1/\u221a3', '1/2', '\u221a2'], 0, 'In a 30-60-90 triangle, tan 60\u00b0 = \u221a3.'),
    q('MATHEMATICS', 'Calculus', 'Differentiation', 'Differentiate x\u00b3 with respect to x.', ['3x\u00b2', 'x\u00b2', '3x', 'x\u2074/4'], 0, 'By the power rule, d(x\u00b3)/dx = 3x\u00b2.'),
    q('MATHEMATICS', 'Sequences', 'nth term', 'The nth term of a sequence is 3n + 2. Find the 8th term.', { correct: 26, distractors: [24, 22, 11] }, '3 x 8 + 2 = 26.'),
    q('MATHEMATICS', 'Probability', 'Independent events', 'A fair coin is tossed twice. What is P(two heads)?', ['1/4', '1/2', '1/3', '1/8'], 0, 'P(head) = 1/2 each toss; 1/2 x 1/2 = 1/4.'),
  ],
  ENGLISH: [
    q('ENGLISH', 'Grammar', 'Cleft sentences', 'In "It was Ada who solved the problem", what is emphasised?', ['Ada', 'the problem', 'the solving', 'the time'], 0, 'The cleft structure It was ... who focuses attention on Ada.'),
    q('ENGLISH', 'Vocabulary', 'Advanced lexis', 'A laconic response is ___.', ['brief and concise', 'long and detailed', 'angry', 'confusing'], 0, 'Laconic means using very few words.'),
    q('ENGLISH', 'Comprehension', 'Rhetorical devices', 'A writer asks "Who can deny the evidence?" mainly to ___.', ['persuade the reader that the evidence is clear', 'ask for information', 'express doubt about everything', 'end the passage'], 0, 'A rhetorical question expects agreement and persuades.'),
    q('ENGLISH', 'Literature', 'Dramatic irony', 'Dramatic irony occurs when ___.', ['the audience knows more than a character', 'a character says the opposite of what they mean', 'an event is exaggerated', 'a story flashes back'], 0, 'The audience\u2019s superior knowledge creates dramatic irony.'),
    q('ENGLISH', 'Writing', 'Argumentation', 'A strong argument essay should ___.', ['address a counter-claim', 'ignore opposing views', 'use only emotional language', 'repeat the introduction'], 0, 'Considering counter-claims makes an argument more convincing.'),
    q('ENGLISH', 'Grammar', 'Modifiers', 'Which sentence has a dangling modifier?', ['Walking down the road, the tree looked tall.', 'Walking down the road, Ali saw a tall tree.', 'Ali walked down the road and saw a tree.', 'The tall tree stood by the road.'], 0, 'The first sentence makes it sound as if the tree was walking.'),
    q('ENGLISH', 'Comprehension', 'Fact and opinion', 'Which statement is an opinion?', ['The policy was poorly designed.', 'The policy began in 2020.', 'The policy has three sections.', 'The policy was signed in Abuja.'], 0, 'Saying a policy was poorly designed is a judgement, not a verifiable fact.'),
  ],
  PHYSICS: [
    q('PHYSICS', 'Momentum', 'Linear momentum', 'A 5 kg object moves at 4 m/s. Find its momentum.', { correct: 20, distractors: [9, 1.25, 45] }, 'Momentum = mass x velocity = 5 x 4 = 20 kg m/s.'),
    q('PHYSICS', 'Projectiles', 'Vertical velocity', 'At the highest point of a projectile\u2019s path, its vertical velocity is ___.', ['zero', 'maximum', 'equal to initial velocity', 'negative infinity'], 0, 'The object stops rising and starts falling at the top.'),
    q('PHYSICS', 'Pressure', 'Pressure calculation', 'A force of 200 N acts over 4 m\u00b2. Find the pressure.', { correct: 50, distractors: [800, 196, 204] }, 'Pressure = force / area = 200 / 4 = 50 Pa.'),
    q('PHYSICS', 'Optics', 'Refraction', 'Light travelling from air into glass bends ___.', ['towards the normal', 'away from the normal', 'not at all', 'back along its path'], 0, 'Entering a denser medium makes light bend towards the normal.'),
    q('PHYSICS', 'Waves', 'Period', 'A wave has frequency 25 Hz. What is its period?', ['0.04 s', '0.4 s', '4 s', '25 s'], 0, 'Period = 1 / frequency = 1 / 25 = 0.04 s.'),
    q('PHYSICS', 'Electricity', 'Electrical power', 'An appliance draws 3 A at 12 V. Find its power.', { correct: 36, distractors: [15, 4, 9] }, 'Power = VI = 12 x 3 = 36 W.'),
    q('PHYSICS', 'Nuclear Physics', 'Alpha particles', 'The charge of an alpha particle is ___.', ['+2', '-2', '+1', '0'], 0, 'An alpha particle contains two protons and has charge +2.'),
  ],
  CHEMISTRY: [
    q('CHEMISTRY', 'Mole Concept', 'Moles', 'How many moles are in 16 g of oxygen gas, O\u2082? (Molar mass = 32 g/mol)', ['0.5 mol', '1 mol', '2 mol', '0.25 mol'], 0, 'Moles = mass / molar mass = 16 / 32 = 0.5 mol.'),
    q('CHEMISTRY', 'Formulae', 'Ionic compounds', 'What is the formula of magnesium oxide?', ['MgO', 'Mg\u2082O', 'MgO\u2082', 'Mg\u2082O\u2082'], 0, 'Mg\u00b2\u207a and O\u00b2\u207b combine in a 1:1 ratio.'),
    q('CHEMISTRY', 'Organic Chemistry', 'Alkanes', 'What is the molecular formula of methane?', ['CH\u2084', 'C\u2082H\u2086', 'C\u2082H\u2084', 'CH\u2083'], 0, 'Methane is the simplest alkane with one carbon and four hydrogens.'),
    q('CHEMISTRY', 'Electrolysis', 'Electrodes', 'Which electrode is positive during electrolysis?', ['anode', 'cathode', 'salt bridge', 'electrolyte'], 0, 'The anode is the positive electrode.'),
    q('CHEMISTRY', 'Reaction Rates', 'Concentration', 'Increasing the concentration of a reactant usually ___.', ['increases the rate of reaction', 'stops the reaction', 'reduces collisions', 'changes the catalyst into a product'], 0, 'More particles per volume lead to more frequent successful collisions.'),
    q('CHEMISTRY', 'Acids and Bases', 'pH scale', 'A solution of pH 1 is ___.', ['strongly acidic', 'strongly alkaline', 'neutral', 'slightly acidic'], 0, 'Low pH values indicate strong acidity.'),
    q('CHEMISTRY', 'Organic Chemistry', 'Alkenes', 'Which feature distinguishes ethene from ethane?', ['a carbon-carbon double bond', 'an oxygen atom', 'a triple bond', 'a benzene ring'], 0, 'Ethene is an alkene with a C=C double bond.'),
  ],
  BIOLOGY: [
    q('BIOLOGY', 'Genetics', 'DNA structure', 'The shape of a DNA molecule is a ___.', ['double helix', 'single straight chain', 'square ring', 'triple helix'], 0, 'DNA consists of two coiled strands forming a double helix.'),
    q('BIOLOGY', 'Cell Division', 'Mitosis', 'Mitosis produces daughter cells that are ___.', ['genetically identical to the parent', 'haploid and different', 'gametes', 'half the chromosome number'], 0, 'Mitosis preserves the chromosome number and produces identical cells.'),
    q('BIOLOGY', 'Enzymes', 'Denaturation', 'Enzymes usually lose their shape and activity at ___.', ['very high temperatures', 'their optimum temperature', 'neutral pH only', 'low substrate concentration only'], 0, 'High temperatures break bonds maintaining the enzyme\u2019s shape.'),
    q('BIOLOGY', 'Photosynthesis', 'Calvin cycle', 'Where does the light-independent reaction of photosynthesis occur?', ['stroma', 'thylakoid membrane', 'nucleus', 'cell wall'], 0, 'The Calvin cycle takes place in the stroma of the chloroplast.'),
    q('BIOLOGY', 'Genetics', 'Carriers', 'A carrier of a recessive allele ___.', ['does not show the trait but can pass it on', 'always shows the trait', 'cannot reproduce', 'has two dominant alleles'], 0, 'Heterozygous carriers are unaffected but can pass on the recessive allele.'),
    q('BIOLOGY', 'Evolution', 'Natural selection', 'Natural selection favours organisms with ___.', ['heritable traits that improve survival and reproduction', 'the largest size only', 'random traits that cannot be inherited', 'no competition'], 0, 'Advantageous heritable traits become more common over generations.'),
  ],
  GEOGRAPHY: [
    q('GEOGRAPHY', 'Time and Longitude', 'Time zones', 'How many degrees of longitude correspond to one hour of time?', ['15\u00b0', '10\u00b0', '1\u00b0', '360\u00b0'], 0, 'The earth rotates 15\u00b0 in one hour (360\u00b0 / 24).'),
    q('GEOGRAPHY', 'Tectonics', 'Earthquakes', 'Earthquakes are most common ___.', ['at plate boundaries', 'in the centre of stable plates', 'only in deserts', 'only on coastlines'], 0, 'Movement and friction at plate boundaries cause earthquakes.'),
    q('GEOGRAPHY', 'Climate', 'Savanna', 'Which vegetation type is typical of tropical grassland climate?', ['savanna grassland with scattered trees', 'dense rainforest', 'tundra moss', 'cactus desert only'], 0, 'Savanna has grasses with scattered trees and a seasonal climate.'),
    q('GEOGRAPHY', 'Map Work', 'Contours', 'Contour lines that are close together indicate ___.', ['a steep slope', 'a gentle slope', 'flat land', 'a river delta'], 0, 'Closely spaced contours show a rapid change in height.'),
    q('GEOGRAPHY', 'Population', 'Density', 'Population density is calculated as ___.', ['population / area', 'area / population', 'births + deaths', 'population x area'], 0, 'Density is the number of people per unit area.'),
    q('GEOGRAPHY', 'Nigeria', 'Vegetation zones', 'Which Nigerian vegetation zone is found mainly in the south?', ['tropical rainforest', 'Sahel', 'Sahara desert', 'Montane grassland'], 0, 'High rainfall in the south supports tropical rainforest.'),
  ],
};

const SENIOR_ENTRIES = { S1, S2 };

module.exports = Object.fromEntries(
  EXAMS.filter((exam) => exam.key === 'S1' || exam.key === 'S2').map((exam) => [
    exam.key,
    assembleExam(exam, SENIOR_ENTRIES[exam.key]),
  ]),
);
