/**
 * Run: node --env-file=.env seedQuizzes.js
 * Each quiz has gradeMin/gradeMax so the API can serve the right quiz
 * based on the student's actual class.
 *
 * Grade bands:
 *   1–4   → Easy
 *   5–7   → Easy/Medium
 *   8–10  → Medium
 *   11–12 → Hard
 */
import mongoose from 'mongoose';
import Quiz from './models/Quiz.js';

await mongoose.connect(process.env.MONGODB_URI);
console.log('Connected to MongoDB');

const Q = (question, options, correctAnswer, explanation) =>
  ({ question, options, correctAnswer, explanation });

const quizBank = [
  // ── MATHEMATICS ─────────────────────────────────────────────────────────
  {
    title: 'Mathematics – Grade 1–4 (Easy)',
    subject: 'Mathematics', difficultyLevel: 'Easy',
    gradeMin: 1, gradeMax: 4, duration: 10, passingPercentage: 60,
    description: 'Basic numbers, addition, subtraction for early learners.',
    questions: [
      Q('What is 5 + 3?', ['6','7','8','9'], 2, '5+3=8'),
      Q('What is 10 − 4?', ['5','6','7','8'], 1, '10−4=6'),
      Q('How many sides does a triangle have?', ['2','3','4','5'], 1, 'Triangle = 3 sides'),
      Q('Which number comes after 19?', ['18','20','21','17'], 1, '19→20'),
      Q('2 × 4 = ?', ['6','7','8','9'], 2, '2×4=8'),
    ],
  },
  {
    title: 'Mathematics – Grade 5–7 (Medium)',
    subject: 'Mathematics', difficultyLevel: 'Medium',
    gradeMin: 5, gradeMax: 7, duration: 15, passingPercentage: 60,
    description: 'Fractions, percentages, basic algebra for middle school.',
    questions: [
      Q('Solve: 3x = 21', ['5','6','7','8'], 2, '3x=21 → x=7'),
      Q('What is 25% of 80?', ['15','20','25','30'], 1, '25/100×80=20'),
      Q('LCM of 4 and 6?', ['12','18','24','6'], 0, 'LCM(4,6)=12'),
      Q('Area of rectangle 5cm × 3cm?', ['12','14','15','16'], 2, '5×3=15 cm²'),
      Q('0.5 as a fraction?', ['1/4','1/3','1/2','2/3'], 2, '0.5=1/2'),
    ],
  },
  {
    title: 'Mathematics – Grade 8–10 (Medium–Hard)',
    subject: 'Mathematics', difficultyLevel: 'Medium',
    gradeMin: 8, gradeMax: 10, duration: 20, passingPercentage: 60,
    description: 'Quadratics, geometry, statistics for secondary school.',
    questions: [
      Q('Roots of x²−5x+6=0?', ['2,3','1,6','2,4','3,4'], 0, '(x−2)(x−3)=0'),
      Q('Pythagoras: hypotenuse if sides 3,4?', ['5','6','7','8'], 0, '√(9+16)=5'),
      Q('Mean of 4,8,6,5,7?', ['5','6','7','8'], 1, '(4+8+6+5+7)/5=6'),
      Q('sin 30° = ?', ['√3/2','1/2','1','0'], 1, 'sin 30°=1/2'),
      Q('Slope of y=3x+2?', ['2','3','1','0'], 1, 'y=mx+c, m=3'),
    ],
  },
  {
    title: 'Mathematics – Grade 11–12 (Hard)',
    subject: 'Mathematics', difficultyLevel: 'Hard',
    gradeMin: 11, gradeMax: 12, duration: 25, passingPercentage: 60,
    description: 'Calculus, trigonometry, probability for senior secondary.',
    questions: [
      Q('Derivative of x³?', ['3x','3x²','x²','2x³'], 1, 'd/dx(x³)=3x²'),
      Q('∫x dx = ?', ['x','x²/2','2x','x²'], 1, '∫x dx=x²/2+C'),
      Q('log₁₀(1000)?', ['2','3','4','10'], 1, '10³=1000'),
      Q('cos(0°)?', ['0','1','−1','∞'], 1, 'cos(0°)=1'),
      Q('nCr formula?', ['n!/r!','n!/(r!(n−r)!)','n×r','(n+r)!'], 1, 'nCr=n!/(r!(n−r)!)'),
    ],
  },

  // ── SCIENCE ──────────────────────────────────────────────────────────────
  {
    title: 'Science – Grade 1–4 (Easy)',
    subject: 'Science', difficultyLevel: 'Easy',
    gradeMin: 1, gradeMax: 4, duration: 10, passingPercentage: 60,
    description: 'Living things, plants, and our environment.',
    questions: [
      Q('Which planet do we live on?', ['Mars','Venus','Earth','Jupiter'], 2, 'We live on Earth.'),
      Q('What do plants need to grow?', ['Darkness','Sunlight','Ice','Sand'], 1, 'Plants need sunlight.'),
      Q('Which is a mammal?', ['Crocodile','Eagle','Dog','Frog'], 2, 'Dogs are mammals.'),
      Q('Ice is which state of matter?', ['Gas','Liquid','Solid','Plasma'], 2, 'Ice is solid.'),
      Q('How many legs does an insect have?', ['4','6','8','10'], 1, 'Insects have 6 legs.'),
    ],
  },
  {
    title: 'Science – Grade 5–7 (Medium)',
    subject: 'Science', difficultyLevel: 'Medium',
    gradeMin: 5, gradeMax: 7, duration: 15, passingPercentage: 60,
    description: 'Physics, Chemistry, and Biology fundamentals.',
    questions: [
      Q('Formula of water?', ['HO','H2O','H2O2','OH'], 1, 'Water=H₂O'),
      Q('Unit of force?', ['Watt','Joule','Newton','Pascal'], 2, 'Force=Newton'),
      Q('Who discovered cells?', ['Newton','Darwin','Robert Hooke','Pasteur'], 2, 'Robert Hooke discovered cells.'),
      Q('Speed = Distance ÷ ?', ['Mass','Force','Time','Area'], 2, 'Speed=Distance/Time'),
      Q('Photosynthesis produces?', ['CO₂ and water','Glucose and O₂','Glucose and CO₂','O₂ and water'], 1, '6CO₂+6H₂O→C₆H₁₂O₆+6O₂'),
    ],
  },
  {
    title: 'Science – Grade 8–10 (Medium)',
    subject: 'Science', difficultyLevel: 'Medium',
    gradeMin: 8, gradeMax: 10, duration: 20, passingPercentage: 60,
    description: 'Electricity, atoms, and cell biology.',
    questions: [
      Q("Ohm's Law: V = ?", ['I/R','IR','I+R','I−R'], 1, 'V=IR'),
      Q('Atomic number of Carbon?', ['4','6','8','12'], 1, 'Carbon=6'),
      Q('pH of pure water?', ['5','6','7','8'], 2, 'Pure water pH=7'),
      Q('Mitosis produces how many cells?', ['2','3','4','8'], 0, 'Mitosis→2 daughter cells'),
      Q('Which gas is needed for combustion?', ['Nitrogen','Oxygen','CO₂','Hydrogen'], 1, 'Combustion needs O₂'),
    ],
  },
  {
    title: 'Science – Grade 11–12 (Hard)',
    subject: 'Science', difficultyLevel: 'Hard',
    gradeMin: 11, gradeMax: 12, duration: 25, passingPercentage: 60,
    description: 'Advanced Physics, Chemistry, and Biology.',
    questions: [
      Q("Newton's 2nd law: F = ?", ['mv','ma','m/a','v/t'], 1, 'F=ma'),
      Q('DNA stands for?', ['Deoxyribose Nucleic Acid','Di-Nitric Acid','Dual Nitrogen Acid','None'], 0, 'DNA=Deoxyribonucleic Acid'),
      Q('Valency of Oxygen?', ['1','2','3','4'], 1, 'Oxygen valency=2'),
      Q('Which particle has no charge?', ['Proton','Electron','Neutron','Ion'], 2, 'Neutrons are neutral'),
      Q('First law of thermodynamics states?', ['Energy created freely','Energy conserved','Energy destroyed','None'], 1, 'Energy can neither be created nor destroyed'),
    ],
  },

  // ── ENGLISH ───────────────────────────────────────────────────────────────
  {
    title: 'English – Grade 1–4 (Easy)',
    subject: 'English', difficultyLevel: 'Easy',
    gradeMin: 1, gradeMax: 4, duration: 10, passingPercentage: 60,
    description: 'Basic vocabulary, phonics and simple grammar.',
    questions: [
      Q('Which is a vowel?', ['B','C','E','G'], 2, 'Vowels: A,E,I,O,U'),
      Q('Plural of "cat"?', ['cats','cates','caties','cat'], 0, 'cat→cats'),
      Q('"The dog ___ happy."', ['is','are','am','be'], 0, 'Singular → is'),
      Q('Opposite of "big"?', ['Large','Small','Tall','Round'], 1, 'big↔small'),
      Q('How many letters in English alphabet?', ['24','25','26','27'], 2, '26 letters'),
    ],
  },
  {
    title: 'English – Grade 5–7 (Medium)',
    subject: 'English', difficultyLevel: 'Medium',
    gradeMin: 5, gradeMax: 7, duration: 15, passingPercentage: 60,
    description: 'Grammar, tenses and comprehension for middle school.',
    questions: [
      Q('Which is a noun?', ['Run','Happy','School','Quickly'], 2, 'School is a noun'),
      Q('Plural of "child"?', ['Childs','Children','Childes','Childer'], 1, 'child→children'),
      Q('Past tense of "go"?', ['Goed','Goes','Went','Gone'], 2, 'go→went'),
      Q('Identify the adjective: "The tall boy ran."', ['boy','ran','tall','the'], 2, 'tall describes boy'),
      Q('Synonym of "happy"?', ['Sad','Angry','Joyful','Tired'], 2, 'happy=joyful'),
    ],
  },
  {
    title: 'English – Grade 8–10 (Medium)',
    subject: 'English', difficultyLevel: 'Medium',
    gradeMin: 8, gradeMax: 10, duration: 20, passingPercentage: 60,
    description: 'Literature, advanced grammar and writing.',
    questions: [
      Q('Author of "Romeo and Juliet"?', ['Dickens','Shakespeare','Keats','Shelley'], 1, 'Written by Shakespeare'),
      Q('Passive of "She writes a letter."?', ['A letter is written by her.','She had written a letter.','A letter was written.','Letter writes itself.'], 0, 'Object becomes subject'),
      Q('"Neither X nor Y ___ correct." (X=students, Y=teacher)', ['were','are','was','been'], 2, 'Verb agrees with nearest noun—teacher (singular)'),
      Q('Figure of speech: "The wind whispered."', ['Simile','Metaphor','Personification','Alliteration'], 2, 'Human quality→personification'),
      Q('Antonym of "verbose"?', ['Wordy','Concise','Silent','Brief'], 1, 'verbose↔concise'),
    ],
  },
  {
    title: 'English – Grade 11–12 (Hard)',
    subject: 'English', difficultyLevel: 'Hard',
    gradeMin: 11, gradeMax: 12, duration: 20, passingPercentage: 60,
    description: 'Advanced literature, rhetoric and composition.',
    questions: [
      Q('What is a "soliloquy"?', ['Conversation between two','Speech to oneself on stage','Short poem','Letter form'], 1, 'Soliloquy = character speaking thoughts aloud alone'),
      Q('Identify the irony type: "What a beautiful day!" during a storm.', ['Dramatic','Situational','Verbal','Cosmic'], 2, 'Saying opposite of meaning = verbal irony'),
      Q('Who wrote "Pride and Prejudice"?', ['Charlotte Brontë','Jane Austen','George Eliot','Mary Shelley'], 1, 'Jane Austen wrote it in 1813'),
      Q('Correct: "Between you and __"', ['I','me','myself','mine'], 1, '"Between" takes object pronoun "me"'),
      Q('Literary term for repeated initial consonants?', ['Assonance','Alliteration','Onomatopoeia','Hyperbole'], 1, 'Repeated consonant sounds = alliteration'),
    ],
  },

  // ── COMPUTER SCIENCE ─────────────────────────────────────────────────────
  {
    title: 'Computer Science – Grade 1–6 (Easy)',
    subject: 'Computer Science', difficultyLevel: 'Easy',
    gradeMin: 1, gradeMax: 6, duration: 10, passingPercentage: 60,
    description: 'Introduction to computers and the internet.',
    questions: [
      Q('CPU stands for?', ['Central Processing Unit','Computer Power Unit','Control Process Unit','Central Power Unit'], 0, 'CPU=Central Processing Unit'),
      Q('Which is an input device?', ['Monitor','Printer','Keyboard','Speaker'], 2, 'Keyboard is input'),
      Q('What does HTML stand for?', ['Hyper Text Markup Language','High Text Making Language','Hyper Transfer Markup Language','None'], 0, 'HTML=HyperText Markup Language'),
      Q('Which is an operating system?', ['Python','Windows','Chrome','MySQL'], 1, 'Windows is an OS'),
      Q('Binary uses how many digits?', ['10','8','2','16'], 2, 'Binary=base 2'),
    ],
  },
  {
    title: 'Computer Science – Grade 7–10 (Medium)',
    subject: 'Computer Science', difficultyLevel: 'Medium',
    gradeMin: 7, gradeMax: 10, duration: 20, passingPercentage: 60,
    description: 'Programming basics, internet and data concepts.',
    questions: [
      Q('In Python, list.append() does?', ['Removes last','Adds at end','Sorts','Reverses'], 1, 'append() adds to end'),
      Q('Which loop runs at least once?', ['for','while','do-while','foreach'], 2, 'do-while runs body first'),
      Q('IP address is used for?', ['Password','Identifying device on network','Encrypting data','Storing files'], 1, 'IP=device identifier on network'),
      Q('What is a variable?', ['Fixed constant','Named storage location','Function','Loop'], 1, 'Variable=named storage'),
      Q('Output of print(2**3) in Python?', ['5','6','8','9'], 2, '2**3=2³=8'),
    ],
  },
  {
    title: 'Computer Science – Grade 11–12 (Hard)',
    subject: 'Computer Science', difficultyLevel: 'Hard',
    gradeMin: 11, gradeMax: 12, duration: 25, passingPercentage: 60,
    description: 'Data structures, algorithms and OOP.',
    questions: [
      Q('Time complexity of binary search?', ['O(n)','O(n²)','O(log n)','O(1)'], 2, 'Binary search=O(log n)'),
      Q('Stack uses which principle?', ['FIFO','LIFO','Random','Circular'], 1, 'Stack=LIFO'),
      Q('Which is NOT an OOP principle?', ['Encapsulation','Polymorphism','Compilation','Inheritance'], 2, 'Compilation is not an OOP principle'),
      Q('Worst case of bubble sort?', ['O(n)','O(n log n)','O(n²)','O(1)'], 2, 'Bubble sort worst=O(n²)'),
      Q('Primary key property?', ['Can be NULL','Must be unique','Can repeat','Optional'], 1, 'Primary key must be unique'),
    ],
  },

  // ── HINDI ─────────────────────────────────────────────────────────────────
  {
    title: 'Hindi – Grade 1–5 (Easy)',
    subject: 'Hindi', difficultyLevel: 'Easy',
    gradeMin: 1, gradeMax: 5, duration: 10, passingPercentage: 60,
    description: 'Hindi alphabet, basic vocabulary.',
    questions: [
      Q('"सूर्य" का अर्थ?', ['चाँद','Sun','तारा','बादल'], 1, 'सूर्य=Sun'),
      Q('"अम्मा" का अर्थ?', ['Father','Sister','Mother','Brother'], 2, 'अम्मा=Mother'),
      Q('हिंदी में स्वर कितने हैं?', ['10','11','12','13'], 1, 'हिंदी में 11 स्वर'),
      Q('"पुस्तक" का बहुवचन?', ['पुस्तकें','पुस्तको','पुस्तकों','पुस्तकाएं'], 0, 'पुस्तक→पुस्तकें'),
      Q('"खुश" का विलोम?', ['प्रसन्न','उदास','शांत','सुंदर'], 1, 'खुश↔उदास'),
    ],
  },
  {
    title: 'Hindi – Grade 6–10 (Medium)',
    subject: 'Hindi', difficultyLevel: 'Medium',
    gradeMin: 6, gradeMax: 10, duration: 15, passingPercentage: 60,
    description: 'Hindi grammar, comprehension and poetry.',
    questions: [
      Q('संज्ञा किसे कहते हैं?', ['क्रिया','विशेषण','व्यक्ति/वस्तु का नाम','सर्वनाम'], 2, 'संज्ञा=नाम'),
      Q('क्रिया का उदाहरण?', ['सुंदर','घर','दौड़ना','वह'], 2, 'दौड़ना=क्रिया'),
      Q('"आकाश" का पर्यायवाची?', ['सागर','नभ','धरा','वायु'], 1, 'आकाश=नभ'),
      Q('कारक कितने होते हैं?', ['5','6','7','8'], 3, 'हिंदी में 8 कारक'),
      Q('"राम घर गया।" में कर्ता?', ['घर','गया','राम','में'], 2, 'राम=कर्ता'),
    ],
  },

  // ── TELUGU ────────────────────────────────────────────────────────────────
  {
    title: 'Telugu – Grade 1–5 (Easy)',
    subject: 'Telugu', difficultyLevel: 'Easy',
    gradeMin: 1, gradeMax: 5, duration: 10, passingPercentage: 60,
    description: 'Telugu alphabet, basic vocabulary.',
    questions: [
      Q('"నీళ్ళు" అంటే?', ['Fire','Water','Air','Earth'], 1, 'నీళ్ళు=Water'),
      Q('"అమ్మ" అంటే?', ['Father','Sister','Mother','Brother'], 2, 'అమ్మ=Mother'),
      Q('తెలుగులో అచ్చులు ఎన్ని?', ['10','12','13','16'], 1, 'తెలుగులో 12 అచ్చులు'),
      Q('"పుస్తకం" బహువచనం?', ['పుస్తకాలు','పుస్తకము','పుస్తకంలు','పుస్తకన్'], 0, 'పుస్తకం→పుస్తకాలు'),
      Q('Telugu is written in?', ['Devanagari','Telugu script','Latin','Arabic'], 1, 'Telugu has its own script'),
    ],
  },
  {
    title: 'Telugu – Grade 6–10 (Medium)',
    subject: 'Telugu', difficultyLevel: 'Medium',
    gradeMin: 6, gradeMax: 10, duration: 15, passingPercentage: 60,
    description: 'Telugu grammar, poetry and comprehension.',
    questions: [
      Q('నామవాచకం అంటే?', ['క్రియ','విశేషణం','పేర్లు','సర్వనామం'], 2, 'నామవాచకం=నామాలు'),
      Q('"సూర్యుడు" యొక్క పర్యాయపదం?', ['చంద్రుడు','రవి','నక్షత్రం','మేఘం'], 1, 'సూర్యుడు=రవి'),
      Q('సంధి అంటే?', ['అక్షర విభజన','రెండు అక్షరాల కలయిక','వ్యాకరణ నియమం','పదాల అర్థం'], 1, 'సంధి=అక్షరాల కలయిక'),
      Q('"ఆకాశం" వ్యతిరేక పదం?', ['నేల','నీరు','అగ్ని','వాయువు'], 0, 'ఆకాశం↔నేల'),
      Q('విభక్తులు ఎన్ని?', ['5','6','7','8'], 3, 'తెలుగులో 8 విభక్తులు'),
    ],
  },

  // ── HISTORY ───────────────────────────────────────────────────────────────
  {
    title: 'History – Grade 1–5 (Easy)',
    subject: 'History', difficultyLevel: 'Easy',
    gradeMin: 1, gradeMax: 5, duration: 10, passingPercentage: 60,
    description: 'Basic Indian history for young learners.',
    questions: [
      Q('India became independent in?', ['1945','1947','1950','1952'], 1, 'Aug 15, 1947'),
      Q('First PM of India?', ['Patel','Nehru','Gandhi','Ambedkar'], 1, 'Jawaharlal Nehru'),
      Q('National bird of India?', ['Eagle','Parrot','Peacock','Crow'], 2, 'Peacock is national bird'),
      Q('National flower of India?', ['Rose','Lotus','Jasmine','Sunflower'], 1, 'Lotus is national flower'),
      Q('Who is called Father of the Nation?', ['Nehru','Ambedkar','Gandhi','Bose'], 2, 'Mahatma Gandhi'),
    ],
  },
  {
    title: 'History – Grade 6–10 (Medium)',
    subject: 'History', difficultyLevel: 'Medium',
    gradeMin: 6, gradeMax: 10, duration: 20, passingPercentage: 60,
    description: 'Indian and world history for secondary students.',
    questions: [
      Q('Indus Valley Civilization located in?', ['Egypt','Mesopotamia','Indian subcontinent','China'], 2, 'Present-day Pakistan/NW India'),
      Q('Salt March year?', ['1920','1930','1942','1945'], 1, 'Dandi March=1930'),
      Q('French Revolution began in?', ['1689','1776','1789','1815'], 2, 'French Revolution=1789'),
      Q('Mughal Empire founded by?', ['Akbar','Babur','Humayun','Aurangzeb'], 1, 'Babur founded Mughal Empire in 1526'),
      Q('UN was established in?', ['1944','1945','1946','1948'], 1, 'UN established Oct 24, 1945'),
    ],
  },
  {
    title: 'History – Grade 11–12 (Hard)',
    subject: 'History', difficultyLevel: 'Hard',
    gradeMin: 11, gradeMax: 12, duration: 25, passingPercentage: 60,
    description: 'Modern world history and Indian independence movement.',
    questions: [
      Q('Industrial Revolution began in?', ['France','USA','Britain','Germany'], 2, 'Began in Britain, 18th century'),
      Q('Quit India Movement year?', ['1930','1935','1942','1945'], 2, 'Quit India=Aug 1942'),
      Q('WWI started due to assassination of?', ['Kaiser Wilhelm','Archduke Franz Ferdinand','Tsar Nicholas','Winston Churchill'], 1, 'Assassination in Sarajevo 1914'),
      Q('Partition of Bengal by?', ['Dalhousie','Curzon','Mountbatten','Ripon'], 1, 'Lord Curzon partitioned Bengal 1905'),
      Q('Cold War was between?', ['USA and UK','USA and USSR','USSR and China','UK and France'], 1, 'USA vs USSR'),
    ],
  },

  // ── GEOGRAPHY ─────────────────────────────────────────────────────────────
  {
    title: 'Geography – Grade 1–5 (Easy)',
    subject: 'Geography', difficultyLevel: 'Easy',
    gradeMin: 1, gradeMax: 5, duration: 10, passingPercentage: 60,
    description: 'Continents, oceans and basic map skills.',
    questions: [
      Q('How many continents?', ['5','6','7','8'], 2, '7 continents'),
      Q('Largest ocean?', ['Atlantic','Indian','Arctic','Pacific'], 3, 'Pacific is largest'),
      Q('Capital of India?', ['Mumbai','Kolkata','New Delhi','Chennai'], 2, 'New Delhi'),
      Q('Longest river in the world?', ['Amazon','Nile','Ganga','Mississippi'], 1, 'Nile is longest'),
      Q('Equator passes through?', ['India','Australia','Brazil','Canada'], 2, 'Equator passes through Brazil'),
    ],
  },
  {
    title: 'Geography – Grade 6–10 (Medium)',
    subject: 'Geography', difficultyLevel: 'Medium',
    gradeMin: 6, gradeMax: 10, duration: 20, passingPercentage: 60,
    description: 'Physical geography, climate and Indian geography.',
    questions: [
      Q('Largest desert in world?', ['Gobi','Sahara','Thar','Arabian'], 1, 'Sahara is largest hot desert'),
      Q('Which layer of atmosphere has ozone?', ['Troposphere','Stratosphere','Mesosphere','Thermosphere'], 1, 'Ozone layer=stratosphere'),
      Q('Tropic of Cancer passes through?', ['Australia','India','Brazil','UK'], 2, 'Tropic of Cancer passes through India'),
      Q('Highest mountain in India?', ['K2','Kanchenjunga','Nanda Devi','Everest'], 1, 'K2 is highest in India-controlled territory; Kanchenjunga in India proper'),
      Q('River Ganga originates from?', ['Manasarovar','Gangotri','Yamunotri','Kedarnath'], 1, 'Ganga originates at Gangotri glacier'),
    ],
  },

  // ── ECONOMICS ─────────────────────────────────────────────────────────────
  {
    title: 'Economics – Grade 9–10 (Medium)',
    subject: 'Economics', difficultyLevel: 'Medium',
    gradeMin: 9, gradeMax: 10, duration: 15, passingPercentage: 60,
    description: 'Basic demand, supply and economic concepts.',
    questions: [
      Q('When price rises, demand generally?', ['Rises','Falls','Stays same','Doubles'], 1, 'Law of demand: price↑→demand↓'),
      Q('GDP stands for?', ['Gross Domestic Product','General Demand Price','Grand Development Plan','None'], 0, 'GDP=Gross Domestic Product'),
      Q('Barter system means?', ['Trading with money','Exchange of goods without money','Online shopping','None'], 1, 'Barter=exchange goods'),
      Q('Inflation means?', ['Decrease in prices','Increase in prices','Stable prices','None'], 1, 'Inflation=general rise in prices'),
      Q('Which is a factor of production?', ['Price','Profit','Land','Tax'], 2, 'Land, Labour, Capital, Enterprise'),
    ],
  },
  {
    title: 'Economics – Grade 11–12 (Hard)',
    subject: 'Economics', difficultyLevel: 'Hard',
    gradeMin: 11, gradeMax: 12, duration: 20, passingPercentage: 60,
    description: 'Macro and microeconomics for senior secondary.',
    questions: [
      Q('Price elasticity of demand measures?', ['Change in supply','Responsiveness of demand to price','Government policy','None'], 1, 'PED=% change demand / % change price'),
      Q('Fiscal policy refers to?', ['Central bank decisions','Government spending and taxation','Exchange rate control','Trade policy'], 1, 'Fiscal=government budget decisions'),
      Q('Perfect competition characteristic?', ['One seller','Price maker','Homogeneous products','Barriers to entry'], 2, 'Perfect competition: identical products'),
      Q('GDP = C + I + G + ?', ['T','NX','S','M'], 1, 'GDP=Consumption+Investment+Government+Net Exports'),
      Q('Reserve Bank of India controls?', ['Fiscal policy','Monetary policy','Trade policy','Foreign policy'], 1, 'RBI=monetary policy'),
    ],
  },
];

await Quiz.deleteMany({});
console.log('Cleared existing quizzes');
for (const q of quizBank) {
  await new Quiz({ ...q, isActive: true }).save();
  console.log(`  ✓ ${q.title}`);
}
console.log(`\nDone! Seeded ${quizBank.length} quizzes.`);
await mongoose.disconnect();
