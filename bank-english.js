/* STE Ready - English (grammar, vocabulary, reading comprehension). */
(function (B) {
  'use strict';
  var BOTH = B.LV.BOTH, PSHS = B.LV.PSHS, u = B.u;
  var R = [];
  function e(levels, topic, q, a, w, exp) { R.push([levels, topic, q, a, w, exp]); }

  /* ---- Grammar ---- */
  e(BOTH, 'Subject-verb agreement', 'Choose the correct sentence.', 'The group of students is waiting outside.', ['The group of students are waiting outside.', 'The group of students were waiting outside.', 'The group of students be waiting outside.'], 'The subject is "group" (singular), not "students".');
  e(BOTH, 'Subject-verb agreement', 'Choose the correct verb: "Neither Ana nor her sisters ____ late."', 'were', ['was', 'is', 'has been'], 'With "neither...nor", the verb agrees with the nearer subject, "sisters" (plural).');
  e(BOTH, 'Subject-verb agreement', 'Choose the correct verb: "Each of the boys ____ a medal."', 'received', ['receive', 'were receiving', 'have received'], '"Each" is singular.');
  e(BOTH, 'Subject-verb agreement', 'Choose the correct verb: "Mathematics ____ my favorite subject."', 'is', ['are', 'were', 'be'], 'Names of subjects like mathematics take singular verbs.');
  e(BOTH, 'Subject-verb agreement', 'Choose the correct verb: "The scissors ____ on the table."', 'are', ['is', 'was', 'has'], '"Scissors" is plural in form.');
  e(BOTH, 'Tenses', 'Choose the correct verb: "Yesterday, we ____ to the market."', 'went', ['go', 'gone', 'will go'], 'A past action needs the past tense.');
  e(BOTH, 'Tenses', 'Choose the correct verb: "By the time we arrived, the movie ____ already started."', 'had', ['has', 'have', 'will have'], 'Past perfect (had + verb) shows an earlier past action.');
  e(BOTH, 'Tenses', 'Choose the correct verb: "I ____ my homework when the lights went out."', 'was doing', ['am doing', 'do', 'will do'], 'Past continuous shows an action in progress in the past.');
  e(BOTH, 'Tenses', 'Choose the correct verb: "She has ____ in Manila since 2019."', 'lived', ['live', 'living', 'lives'], 'Present perfect: has/have + past participle.');
  e(BOTH, 'Tenses', 'Choose the correct verb: "Next week, we ____ our science project."', 'will present', ['presented', 'have presented', 'present yesterday'], '"Next week" signals the future tense.');
  e(BOTH, 'Pronouns', 'Choose the correct pronoun: "Maria and ____ went to the library."', 'I', ['me', 'myself', 'my'], 'Use the subject pronoun "I" as part of the subject.');
  e(BOTH, 'Pronouns', 'Choose the correct pronoun: "The teacher gave the prize to Ben and ____."', 'him', ['he', 'his', 'himself'], 'After a preposition, use an object pronoun.');
  e(BOTH, 'Pronouns', 'Choose the correct pronoun: "The dog wagged ____ tail."', 'its', ['it\'s', 'their', 'his or her'], '"Its" shows possession; "it\'s" means "it is".');
  e(BOTH, 'Pronouns', 'Choose the correct pronoun: "That book is ____, not yours."', 'mine', ['my', 'me', 'I'], '"Mine" is a possessive pronoun that stands alone.');
  e(BOTH, 'Adjectives and adverbs', 'Choose the correct word: "She sings ____."', 'beautifully', ['beautiful', 'beauty', 'more beautiful than'], 'An adverb (beautifully) describes the verb "sings".');
  e(BOTH, 'Adjectives and adverbs', 'Choose the correct form: "Of the three sisters, Lea is the ____."', 'tallest', ['taller', 'most tall', 'more tall'], 'Use the superlative for three or more.');
  e(BOTH, 'Adjectives and adverbs', 'Choose the correct form: "This bag is ____ than that one."', 'heavier', ['heaviest', 'more heavy', 'most heavy'], 'Use the comparative with "than".');
  e(BOTH, 'Adjectives and adverbs', 'Which is the comparative form of "good"?', 'better', ['gooder', 'more good', 'best'], '"Good" is irregular: good, better, best.');
  e(BOTH, 'Prepositions', 'Choose the correct preposition: "The meeting will start ____ 9 o\'clock."', 'at', ['on', 'in', 'by'], 'Use "at" with specific clock times.');
  e(BOTH, 'Prepositions', 'Choose the correct preposition: "She was born ____ July."', 'in', ['on', 'at', 'to'], 'Use "in" with months.');
  e(BOTH, 'Prepositions', 'Choose the correct preposition: "We are going to the beach ____ Saturday."', 'on', ['in', 'at', 'to'], 'Use "on" with days.');
  e(BOTH, 'Prepositions', 'Choose the correct word: "He is good ____ drawing."', 'at', ['on', 'for', 'with'], '"Good at" is the correct collocation.');
  e(BOTH, 'Articles', 'Choose the correct article: "He is ____ honest man."', 'an', ['a', 'the', 'no article'], '"Honest" starts with a vowel sound, so use "an".');
  e(BOTH, 'Articles', 'Choose the correct article: "She eats ____ apple every day."', 'an', ['a', 'the', 'some'], 'Use "an" before a vowel sound.');
  e(BOTH, 'Conjunctions', 'Choose the best conjunction: "I wanted to play outside, ____ it was raining."', 'but', ['and', 'so', 'or'], '"But" shows contrast.');
  e(BOTH, 'Conjunctions', 'Choose the best conjunction: "She studied hard ____ she could pass the exam."', 'so that', ['but', 'although', 'unless'], '"So that" shows purpose.');
  e(BOTH, 'Conjunctions', 'Choose the best word: "____ it was late, they kept working."', 'Although', ['Because', 'Since', 'So'], '"Although" introduces a contrast.');
  e(BOTH, 'Punctuation', 'Which sentence is punctuated correctly?', 'Yes, I will join the contest.', ['Yes I, will join the contest.', 'Yes. I will, join the contest', 'Yes; I will join, the contest.'], 'A comma follows an introductory "Yes".');
  e(BOTH, 'Punctuation', 'Which sentence uses the apostrophe correctly?', 'The children\'s toys are in the box.', ['The childrens\' toys are in the box.', 'The childrens toys are in the box.', 'The children toy\'s are in the box.'], '"Children" is already plural, so add \'s.');
  e(BOTH, 'Capitalization', 'Which sentence is capitalized correctly?', 'We visited Baguio City in December.', ['we visited baguio city in december.', 'We visited baguio city in December.', 'We Visited Baguio City in december.'], 'Capitalize the first word and proper nouns (places, months).');
  e(BOTH, 'Sentence types', 'What kind of sentence is this? "Please close the door."', 'Imperative', ['Declarative', 'Interrogative', 'Exclamatory'], 'It gives a command or request.');
  e(BOTH, 'Sentence types', 'Which sentence is a complete sentence?', 'The boy ran to school.', ['Running to school.', 'Because the boy ran.', 'The boy in the red shirt.'], 'It has a subject and a predicate and expresses a complete thought.');
  e(BOTH, 'Parts of speech', 'In "The quick fox jumped over the fence," which word is an adjective?', 'quick', ['fox', 'jumped', 'over'], '"Quick" describes the noun "fox".');
  e(BOTH, 'Parts of speech', 'In "She quietly closed the door," the word "quietly" is a(n):', 'Adverb', ['Adjective', 'Noun', 'Preposition'], 'It tells how she closed the door.');
  e(BOTH, 'Parts of speech', 'Which word is a collective noun?', 'Flock', ['Bird', 'Fly', 'Quickly'], 'A flock is a group of birds or sheep.');
  e(BOTH, 'Spelling', 'Choose the correctly spelled word.', 'Necessary', ['Neccessary', 'Necesary', 'Necessery'], 'One c, two s: necessary.');
  e(BOTH, 'Spelling', 'Choose the correctly spelled word.', 'Environment', ['Enviroment', 'Environmant', 'Envirenment'], 'Note the "n" before "ment": environment.');
  e(BOTH, 'Spelling', 'Choose the correctly spelled word.', 'Receive', ['Recieve', 'Receeve', 'Receve'], 'I before E except after C.');
  e(BOTH, 'Spelling', 'Choose the correctly spelled word.', 'Government', ['Goverment', 'Govenment', 'Governmant'], 'It contains "govern" + "ment".');
  e(BOTH, 'Homophones', 'Choose the right word: "The team lost ____ first game."', 'their', ['there', 'they\'re', 'thare'], '"Their" shows possession.');
  e(BOTH, 'Homophones', 'Choose the right word: "I would like ____ cups of tea."', 'two', ['to', 'too', 'tow'], '"Two" is the number.');
  e(BOTH, 'Homophones', 'Choose the right word: "Please ____ the answer on the board."', 'write', ['right', 'rite', 'wright'], '"Write" means to put words on paper or board.');
  e(PSHS, 'Grammar', 'Which sentence is in the passive voice?', 'The cake was baked by Lola.', ['Lola baked the cake.', 'Lola is baking the cake.', 'Lola will bake the cake.'], 'The subject receives the action.');
  e(PSHS, 'Grammar', 'Choose the correct sentence.', 'If I were you, I would apologize.', ['If I was you, I would apologize.', 'If I am you, I will apologize.', 'If I be you, I would apologize.'], 'Use "were" for a wish or contrary-to-fact condition.');
  e(PSHS, 'Grammar', 'Which sentence has a dangling modifier?', 'Walking to school, the rain started to fall.', ['Walking to school, I felt the rain fall.', 'While I was walking to school, it rained.', 'The rain fell as I walked to school.'], 'The rain was not walking to school.');
  e(PSHS, 'Grammar', 'Change to indirect speech: She said, "I am tired."', 'She said that she was tired.', ['She said that I am tired.', 'She said that she is tired yesterday.', 'She said I was being tired.'], 'Pronoun and tense shift in indirect speech.');
  e(BOTH, 'Figures of speech', '"The wind whispered through the trees" is an example of:', 'Personification', ['Simile', 'Metaphor', 'Hyperbole'], 'The wind is given a human action.');
  e(BOTH, 'Figures of speech', '"Her smile is as bright as the sun" is a:', 'Simile', ['Metaphor', 'Personification', 'Idiom'], 'It compares two things using "as".');
  e(BOTH, 'Figures of speech', '"Time is a thief" is a:', 'Metaphor', ['Simile', 'Hyperbole', 'Alliteration'], 'It compares without "like" or "as".');
  e(BOTH, 'Figures of speech', '"I have told you a million times!" is an example of:', 'Hyperbole', ['Simile', 'Irony', 'Onomatopoeia'], 'It is an exaggeration.');
  e(BOTH, 'Figures of speech', 'Which word is an example of onomatopoeia?', 'Buzz', ['Happy', 'Table', 'Quickly'], 'The word imitates a sound.');
  e(BOTH, 'Idioms', 'What does "It\'s raining cats and dogs" mean?', 'It is raining very hard.', ['Animals are falling from the sky.', 'It is a cold day.', 'It has stopped raining.'], 'It is an idiom for heavy rain.');
  e(BOTH, 'Idioms', 'What does "to break the ice" mean?', 'To start a conversation in an awkward situation', ['To smash frozen water', 'To feel very cold', 'To end a friendship'], 'An idiom for making people feel at ease.');
  e(BOTH, 'Idioms', 'What does "a piece of cake" mean?', 'Something very easy', ['Something sweet', 'Something expensive', 'A small snack'], 'Easy tasks are called "a piece of cake".');
  e(BOTH, 'Idioms', 'What does "once in a blue moon" mean?', 'Very rarely', ['Every night', 'Very often', 'During the full moon'], 'It describes something that seldom happens.');

  /* ---- Reading comprehension ---- */
  var P1 = 'Read: "The Philippine tarsier is one of the smallest primates in the world. It has huge eyes that help it see at night, and it can turn its head almost all the way around. Tarsiers eat insects and are found in Bohol, Samar and Mindanao. Because their forests are being cleared, they are now protected by law."';
  e(BOTH, 'Reading comprehension', P1 + ' -- Why can the tarsier see well at night?', 'It has huge eyes.', ['It eats insects.', 'It lives in Bohol.', 'It is protected by law.'], 'The passage says its huge eyes help it see at night.');
  e(BOTH, 'Reading comprehension', P1 + ' -- Why are tarsiers protected by law?', 'Their forests are being cleared.', ['They are very large.', 'They eat too many insects.', 'They can turn their heads.'], 'The last sentence gives the reason.');
  e(BOTH, 'Reading comprehension', P1 + ' -- What is the best title for this passage?', 'The Philippine Tarsier', ['Insects of Bohol', 'How to Protect Forests', 'Night Animals of Africa'], 'The whole passage describes the tarsier.');
  var P2 = 'Read: "Mang Tonyo gets up at four every morning to fish. He sells his catch at the market and uses the money to send his three children to school. Although he is tired by noon, he never complains. \'My children will have a better life,\' he says."';
  e(BOTH, 'Reading comprehension', P2 + ' -- Which trait best describes Mang Tonyo?', 'Hardworking and loving', ['Lazy and selfish', 'Careless and rude', 'Shy and fearful'], 'He works hard early each day for his children.');
  e(BOTH, 'Reading comprehension', P2 + ' -- Why does Mang Tonyo sell his catch?', 'To pay for his children\'s schooling', ['To buy a new boat', 'To go on vacation', 'To feed the fish'], 'The passage says he sends his children to school with the money.');
  e(BOTH, 'Reading comprehension', P2 + ' -- What can you infer about Mang Tonyo?', 'He values education.', ['He dislikes his work.', 'He has no family.', 'He wakes up late.'], 'He sacrifices to send his children to school.');
  var P3 = 'Read: "Plastic bags take hundreds of years to break down. They clog drains, cause floods and harm sea animals that mistake them for food. Many towns now ask shoppers to bring their own reusable bags."';
  e(BOTH, 'Reading comprehension', P3 + ' -- What is the main idea?', 'Plastic bags harm the environment, so people are asked to use reusable bags.', ['Plastic bags are cheap.', 'Floods happen only in towns.', 'Sea animals love plastic.'], 'The passage lists problems and a solution.');
  e(BOTH, 'Reading comprehension', P3 + ' -- Which is a result of plastic bags clogging drains?', 'Floods', ['Droughts', 'Earthquakes', 'Typhoons'], 'The passage says they clog drains and cause floods.');
  var P4 = 'Read: "Jose Rizal wrote two famous novels, Noli Me Tangere and El Filibusterismo. These books exposed the abuses of colonial rule and inspired many Filipinos to love their country and seek change. Rizal was executed in 1896 but his ideas lived on."';
  e(BOTH, 'Reading comprehension', P4 + ' -- What effect did Rizal\'s novels have?', 'They inspired Filipinos to seek change.', ['They ended the colonial rule at once.', 'They were forgotten.', 'They were written in 1896.'], 'The passage says the books inspired many Filipinos.');
  e(BOTH, 'Reading comprehension', P4 + ' -- The word "exposed" most nearly means:', 'Revealed', ['Hidden', 'Praised', 'Forgot'], 'To expose is to uncover or reveal.');
  var P5 = 'Read: "Coral reefs are called the rainforests of the sea. Although they cover less than one percent of the ocean floor, about a quarter of all marine fish depend on them. Warming seas and destructive fishing are killing reefs around the world."';
  e(PSHS, 'Reading comprehension', P5 + ' -- Which statement is supported by the passage?', 'Reefs are very important to marine life despite their small size.', ['Reefs cover most of the ocean floor.', 'Reefs are growing faster than ever.', 'Fish do not need reefs.'], 'The passage says reefs are small in area but support about a quarter of marine fish.');
  e(PSHS, 'Reading comprehension', P5 + ' -- What is the purpose of the phrase "rainforests of the sea"?', 'To show that reefs hold a rich variety of life', ['To say reefs need rain', 'To say reefs are on land', 'To say reefs are dry'], 'Like rainforests, reefs are full of different species.');
  var P6 = 'Read: "Lea practiced the piano every day for a year. At first her fingers hurt and she wanted to quit. But with her teacher\'s encouragement she kept going, and at the school program she played without a single mistake."';
  e(BOTH, 'Reading comprehension', P6 + ' -- What lesson does the story teach?', 'Practice and perseverance bring success.', ['Never listen to teachers.', 'Quit when something is hard.', 'Pianos are expensive.'], 'Lea kept going and succeeded.');
  e(BOTH, 'Reading comprehension', P6 + ' -- The word "encouragement" means:', 'Support that gives confidence', ['A strong scolding', 'A long delay', 'A loud sound'], 'A teacher who encourages helps you keep trying.');

  /* ---- Sentence/paragraph organization ---- */
  e(BOTH, 'Paragraph organization', 'Arrange to form a coherent paragraph: (1) Then she watered it every day. (2) Mia planted a mango seed. (3) After a few weeks, a small sprout appeared. (4) She placed it in a pot of soil.', '2, 4, 1, 3', ['2, 1, 4, 3', '4, 2, 3, 1', '1, 2, 3, 4'], 'Planting, potting, watering, then sprouting.');
  e(BOTH, 'Paragraph organization', 'Arrange the sentences: (1) He was very happy. (2) Paolo studied hard for the exam. (3) When the results came out, he passed. (4) He reviewed every night for a month.', '2, 4, 3, 1', ['2, 3, 4, 1', '4, 2, 1, 3', '1, 2, 3, 4'], 'Cause (study) leads to result (passing) and then feeling.');

  B.addHand('english', 'en', R);

  /* ---- vocabulary & usage generators ---- */
  var SYN = [
    ['abundant', 'plentiful'], ['accurate', 'exact'], ['assist', 'help'], ['brave', 'courageous'], ['brief', 'short'], ['cease', 'stop'], ['commence', 'begin'],
    ['conceal', 'hide'], ['diligent', 'hardworking'], ['enormous', 'huge'], ['fragile', 'delicate'], ['frugal', 'thrifty'], ['genuine', 'real'], ['hasty', 'rushed'],
    ['inquire', 'ask'], ['jolly', 'cheerful'], ['keen', 'eager'], ['mend', 'repair'], ['obtain', 'get'], ['rapid', 'fast'], ['reluctant', 'unwilling'],
    ['scarce', 'rare'], ['tranquil', 'calm'], ['vast', 'wide'], ['weary', 'tired'], ['ancient', 'very old'], ['bold', 'daring'], ['chilly', 'cold'], ['clever', 'smart'], ['gloomy', 'dark and sad'],
    ['humble', 'modest'], ['ignite', 'set on fire'], ['peculiar', 'strange'], ['sturdy', 'strong'], ['tidy', 'neat']
  ];
  var ANT = [
    ['ancient', 'modern'], ['brave', 'cowardly'], ['generous', 'selfish'], ['accept', 'reject'], ['ascend', 'descend'], ['arrive', 'depart'], ['victory', 'defeat'],
    ['expand', 'shrink'], ['simple', 'complex'], ['rough', 'smooth'], ['permit', 'forbid'], ['scarce', 'plentiful'], ['humble', 'proud'], ['include', 'exclude'],
    ['unite', 'divide'], ['transparent', 'opaque'], ['strengthen', 'weaken'], ['cheerful', 'gloomy'], ['optimistic', 'pessimistic'], ['increase', 'decrease'], ['hostile', 'friendly'],
    ['lenient', 'strict'], ['rapid', 'slow'], ['wise', 'foolish'], ['fertile', 'barren'], ['junior', 'senior'], ['major', 'minor'], ['export', 'import'], ['liquid', 'solid']
  ];
  var IRREG = [
    ['go', 'went'], ['eat', 'ate'], ['write', 'wrote'], ['run', 'ran'], ['buy', 'bought'], ['bring', 'brought'], ['sing', 'sang'], ['swim', 'swam'], ['teach', 'taught'],
    ['think', 'thought'], ['catch', 'caught'], ['drink', 'drank'], ['draw', 'drew'], ['fly', 'flew'], ['give', 'gave'], ['know', 'knew'], ['take', 'took'], ['see', 'saw'], ['speak', 'spoke'], ['begin', 'began']
  ];
  var PLURAL = [
    ['child', 'children'], ['mouse', 'mice'], ['foot', 'feet'], ['tooth', 'teeth'], ['man', 'men'], ['woman', 'women'], ['goose', 'geese'], ['leaf', 'leaves'],
    ['knife', 'knives'], ['wolf', 'wolves'], ['city', 'cities'], ['box', 'boxes'], ['potato', 'potatoes'], ['sheep', 'sheep'], ['fish', 'fish'], ['crisis', 'crises'], ['life', 'lives'], ['bus', 'buses']
  ];
  var COLLECT = [
    ['fish', 'school'], ['birds', 'flock'], ['cattle', 'herd'], ['bees', 'swarm'], ['wolves', 'pack'], ['lions', 'pride'], ['grapes', 'bunch'], ['singers', 'choir'], ['ships', 'fleet'], ['flowers', 'bouquet']
  ];

  B.addGen('english', [
    u.pairGen(BOTH, 'english', 'Vocabulary', SYN, function (p) { return 'Which word is closest in meaning to "' + p[0] + '"?'; }, function (p) { return '"' + p[0] + '" means "' + p[1] + '".'; }),
    u.pairGen(BOTH, 'english', 'Vocabulary', ANT, function (p) { return 'Which word is the opposite of "' + p[0] + '"?'; }, function (p) { return 'The opposite of "' + p[0] + '" is "' + p[1] + '".'; }),
    u.pairGen(BOTH, 'english', 'Grammar', IRREG, function (p) { return 'What is the past tense of "' + p[0] + '"?'; }, function (p) { return 'Irregular verb: ' + p[0] + ' - ' + p[1] + '.'; }),
    u.pairGen(BOTH, 'english', 'Grammar', PLURAL, function (p) { return 'What is the plural of "' + p[0] + '"?'; }, function (p) { return 'The plural of "' + p[0] + '" is "' + p[1] + '".'; }),
    u.pairGen(BOTH, 'english', 'Grammar', COLLECT, function (p) { return 'Complete: a ____ of ' + p[0] + '.'; }, function (p) { return 'The group name for ' + p[0] + ' is "' + p[1] + '".'; })
  ]);
})(window.STEBank);
