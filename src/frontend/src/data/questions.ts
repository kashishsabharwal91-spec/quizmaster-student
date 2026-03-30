export type Difficulty = "Easy" | "Medium" | "Hard";
export type Category = "GK" | "Science";

export interface Question {
  id: number;
  question: string;
  options: [string, string, string, string];
  answer: "A" | "B" | "C" | "D";
  category: Category;
  difficulty: Difficulty;
}

export const ALL_QUESTIONS: Question[] = [
  // ── GK EASY (10) ───────────────────────────────────────────────
  {
    id: 1,
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    answer: "C",
    category: "GK",
    difficulty: "Easy",
  },
  {
    id: 2,
    question: "How many continents are there on Earth?",
    options: ["5", "6", "7", "8"],
    answer: "C",
    category: "GK",
    difficulty: "Easy",
  },
  {
    id: 3,
    question: "Which is the largest ocean on Earth?",
    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
    answer: "D",
    category: "GK",
    difficulty: "Easy",
  },
  {
    id: 4,
    question: "What is the capital of Japan?",
    options: ["Seoul", "Beijing", "Tokyo", "Bangkok"],
    answer: "C",
    category: "GK",
    difficulty: "Easy",
  },
  {
    id: 5,
    question: "Which country has the most natural lakes?",
    options: ["Russia", "Canada", "USA", "Brazil"],
    answer: "B",
    category: "GK",
    difficulty: "Easy",
  },
  {
    id: 6,
    question: "How many sides does a hexagon have?",
    options: ["5", "7", "6", "8"],
    answer: "C",
    category: "GK",
    difficulty: "Easy",
  },
  {
    id: 7,
    question: "Which sport is played at Wimbledon?",
    options: ["Golf", "Cricket", "Tennis", "Badminton"],
    answer: "C",
    category: "GK",
    difficulty: "Easy",
  },
  {
    id: 8,
    question: "What color is the center of a rainbow?",
    options: ["Red", "Violet", "Green", "Yellow"],
    answer: "C",
    category: "GK",
    difficulty: "Easy",
  },
  {
    id: 9,
    question: "Who wrote 'Romeo and Juliet'?",
    options: [
      "Charles Dickens",
      "William Shakespeare",
      "Jane Austen",
      "Mark Twain",
    ],
    answer: "B",
    category: "GK",
    difficulty: "Easy",
  },
  {
    id: 10,
    question: "Which is the smallest planet in our Solar System?",
    options: ["Mars", "Venus", "Mercury", "Pluto"],
    answer: "C",
    category: "GK",
    difficulty: "Easy",
  },

  // ── GK MEDIUM (8) ──────────────────────────────────────────────
  {
    id: 11,
    question: "In which country is the Amazon River primarily located?",
    options: ["Peru", "Colombia", "Brazil", "Venezuela"],
    answer: "C",
    category: "GK",
    difficulty: "Medium",
  },
  {
    id: 12,
    question: "Who invented the telephone?",
    options: [
      "Thomas Edison",
      "Nikola Tesla",
      "Alexander Graham Bell",
      "Guglielmo Marconi",
    ],
    answer: "C",
    category: "GK",
    difficulty: "Medium",
  },
  {
    id: 13,
    question: "Which country is the largest by land area?",
    options: ["China", "USA", "Canada", "Russia"],
    answer: "D",
    category: "GK",
    difficulty: "Medium",
  },
  {
    id: 14,
    question: "The Sahara Desert is located on which continent?",
    options: ["Asia", "Africa", "Australia", "South America"],
    answer: "B",
    category: "GK",
    difficulty: "Medium",
  },
  {
    id: 15,
    question: "Who painted the 'Mona Lisa'?",
    options: ["Michelangelo", "Raphael", "Leonardo da Vinci", "Caravaggio"],
    answer: "C",
    category: "GK",
    difficulty: "Medium",
  },
  {
    id: 16,
    question: "What year did World War II end?",
    options: ["1943", "1944", "1946", "1945"],
    answer: "D",
    category: "GK",
    difficulty: "Medium",
  },
  {
    id: 17,
    question: "Which currency is used in Japan?",
    options: ["Won", "Yuan", "Yen", "Baht"],
    answer: "C",
    category: "GK",
    difficulty: "Medium",
  },
  {
    id: 18,
    question:
      "The Great Wall of China was primarily built to protect against whom?",
    options: [
      "Japanese invaders",
      "Mongol invasions",
      "Persian armies",
      "Roman legions",
    ],
    answer: "B",
    category: "GK",
    difficulty: "Medium",
  },

  // ── GK HARD (7) ────────────────────────────────────────────────
  {
    id: 19,
    question: "In what year did the Berlin Wall fall?",
    options: ["1987", "1991", "1989", "1990"],
    answer: "C",
    category: "GK",
    difficulty: "Hard",
  },
  {
    id: 20,
    question: "Who was the first female Prime Minister of the United Kingdom?",
    options: [
      "Theresa May",
      "Margaret Thatcher",
      "Angela Merkel",
      "Indira Gandhi",
    ],
    answer: "B",
    category: "GK",
    difficulty: "Hard",
  },
  {
    id: 21,
    question: "Which country won the FIFA World Cup in 2018?",
    options: ["Brazil", "Germany", "France", "Argentina"],
    answer: "C",
    category: "GK",
    difficulty: "Hard",
  },
  {
    id: 22,
    question: "The Treaty of Versailles was signed in which year?",
    options: ["1917", "1918", "1920", "1919"],
    answer: "D",
    category: "GK",
    difficulty: "Hard",
  },
  {
    id: 23,
    question: "Which ancient wonder was located in Alexandria, Egypt?",
    options: [
      "Colossus of Rhodes",
      "Hanging Gardens",
      "Lighthouse of Alexandria",
      "Temple of Artemis",
    ],
    answer: "C",
    category: "GK",
    difficulty: "Hard",
  },
  {
    id: 24,
    question: "Who received the first Nobel Prize in Physics (1901)?",
    options: [
      "Marie Curie",
      "Albert Einstein",
      "Wilhelm Röntgen",
      "Max Planck",
    ],
    answer: "C",
    category: "GK",
    difficulty: "Hard",
  },
  {
    id: 25,
    question: "The Peloponnesian War was fought between which two city-states?",
    options: [
      "Athens and Sparta",
      "Rome and Carthage",
      "Thebes and Corinth",
      "Troy and Mycenae",
    ],
    answer: "A",
    category: "GK",
    difficulty: "Hard",
  },

  // ── SCIENCE EASY (10) ──────────────────────────────────────────
  {
    id: 26,
    question: "What gas do plants absorb during photosynthesis?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    answer: "C",
    category: "Science",
    difficulty: "Easy",
  },
  {
    id: 27,
    question: "What is the chemical symbol for water?",
    options: ["WA", "H2O", "HO2", "W2O"],
    answer: "B",
    category: "Science",
    difficulty: "Easy",
  },
  {
    id: 28,
    question: "How many bones are in the adult human body?",
    options: ["196", "186", "206", "216"],
    answer: "C",
    category: "Science",
    difficulty: "Easy",
  },
  {
    id: 29,
    question: "What is the closest star to Earth?",
    options: ["Sirius", "Alpha Centauri", "The Sun", "Betelgeuse"],
    answer: "C",
    category: "Science",
    difficulty: "Easy",
  },
  {
    id: 30,
    question: "Which organ pumps blood through the human body?",
    options: ["Lung", "Liver", "Kidney", "Heart"],
    answer: "D",
    category: "Science",
    difficulty: "Easy",
  },
  {
    id: 31,
    question: "What is the hardest natural substance on Earth?",
    options: ["Gold", "Iron", "Diamond", "Quartz"],
    answer: "C",
    category: "Science",
    difficulty: "Easy",
  },
  {
    id: 32,
    question: "Which planet is known as the Red Planet?",
    options: ["Jupiter", "Saturn", "Venus", "Mars"],
    answer: "D",
    category: "Science",
    difficulty: "Easy",
  },
  {
    id: 33,
    question: "What force keeps planets in orbit around the Sun?",
    options: ["Magnetism", "Gravity", "Friction", "Electricity"],
    answer: "B",
    category: "Science",
    difficulty: "Easy",
  },
  {
    id: 34,
    question: "What is the powerhouse of the cell?",
    options: ["Nucleus", "Ribosome", "Cell wall", "Mitochondria"],
    answer: "D",
    category: "Science",
    difficulty: "Easy",
  },
  {
    id: 35,
    question: "What is the boiling point of water at sea level?",
    options: ["90°C", "100°C", "110°C", "120°C"],
    answer: "B",
    category: "Science",
    difficulty: "Easy",
  },

  // ── SCIENCE MEDIUM (8) ─────────────────────────────────────────
  {
    id: 36,
    question: "What is the chemical symbol for gold?",
    options: ["Go", "Gd", "Au", "Ag"],
    answer: "C",
    category: "Science",
    difficulty: "Medium",
  },
  {
    id: 37,
    question: "Which part of the brain controls balance and coordination?",
    options: ["Cerebrum", "Hippocampus", "Cerebellum", "Medulla"],
    answer: "C",
    category: "Science",
    difficulty: "Medium",
  },
  {
    id: 38,
    question: "What is the speed of light in a vacuum (approx.)?",
    options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "200,000 km/s"],
    answer: "A",
    category: "Science",
    difficulty: "Medium",
  },
  {
    id: 39,
    question: "Which element has atomic number 1?",
    options: ["Helium", "Oxygen", "Hydrogen", "Carbon"],
    answer: "C",
    category: "Science",
    difficulty: "Medium",
  },
  {
    id: 40,
    question: "DNA stands for which full form?",
    options: [
      "Deoxyribonucleic Acid",
      "Dioxynucleic Acid",
      "Deoxyribose Nucleotide Array",
      "Dinucleotide Acid",
    ],
    answer: "A",
    category: "Science",
    difficulty: "Medium",
  },
  {
    id: 41,
    question: "Which blood type is the universal donor?",
    options: ["AB+", "O-", "A+", "B-"],
    answer: "B",
    category: "Science",
    difficulty: "Medium",
  },
  {
    id: 42,
    question: "What is the process by which plants make their own food?",
    options: ["Respiration", "Digestion", "Photosynthesis", "Fermentation"],
    answer: "C",
    category: "Science",
    difficulty: "Medium",
  },
  {
    id: 43,
    question: "Which gas makes up most of Earth's atmosphere?",
    options: ["Oxygen", "Carbon Dioxide", "Argon", "Nitrogen"],
    answer: "D",
    category: "Science",
    difficulty: "Medium",
  },

  // ── SCIENCE HARD (7) ───────────────────────────────────────────
  {
    id: 44,
    question: "What is the half-life of Carbon-14 (approximately)?",
    options: ["1,500 years", "3,000 years", "5,730 years", "10,000 years"],
    answer: "C",
    category: "Science",
    difficulty: "Hard",
  },
  {
    id: 45,
    question: "Which equation represents Einstein's mass-energy equivalence?",
    options: ["E = mc", "E = mc²", "E = m²c", "E = m/c²"],
    answer: "B",
    category: "Science",
    difficulty: "Hard",
  },
  {
    id: 46,
    question: "What is the Heisenberg Uncertainty Principle about?",
    options: [
      "Energy and mass cannot both be precisely measured",
      "Position and momentum cannot both be precisely determined simultaneously",
      "Light travels at different speeds in different media",
      "Atoms cannot be split",
    ],
    answer: "B",
    category: "Science",
    difficulty: "Hard",
  },
  {
    id: 47,
    question: "Who discovered penicillin?",
    options: [
      "Louis Pasteur",
      "Marie Curie",
      "Alexander Fleming",
      "Joseph Lister",
    ],
    answer: "C",
    category: "Science",
    difficulty: "Hard",
  },
  {
    id: 48,
    question: "What is the most abundant element in the universe?",
    options: ["Helium", "Oxygen", "Carbon", "Hydrogen"],
    answer: "D",
    category: "Science",
    difficulty: "Hard",
  },
  {
    id: 49,
    question: "The pH of a neutral solution at 25°C is:",
    options: ["0", "7", "14", "5"],
    answer: "B",
    category: "Science",
    difficulty: "Hard",
  },
  {
    id: 50,
    question:
      "What type of bond involves the sharing of electron pairs between atoms?",
    options: ["Ionic bond", "Hydrogen bond", "Metallic bond", "Covalent bond"],
    answer: "D",
    category: "Science",
    difficulty: "Hard",
  },
  // ── Bonus questions ────────────────────────────────────────────
  {
    id: 51,
    question: "Which country is home to the kangaroo?",
    options: ["India", "South Africa", "Australia", "New Zealand"],
    answer: "C",
    category: "GK",
    difficulty: "Easy",
  },
  {
    id: 52,
    question: "How many hours are in a week?",
    options: ["148", "168", "152", "160"],
    answer: "B",
    category: "GK",
    difficulty: "Easy",
  },
  {
    id: 53,
    question: "What is the freezing point of water in Fahrenheit?",
    options: ["0°F", "100°F", "32°F", "212°F"],
    answer: "C",
    category: "Science",
    difficulty: "Easy",
  },
];

export function selectQuestions(difficulty: Difficulty): Question[] {
  const gkQ = ALL_QUESTIONS.filter(
    (q) => q.category === "GK" && q.difficulty === difficulty,
  );
  const sciQ = ALL_QUESTIONS.filter(
    (q) => q.category === "Science" && q.difficulty === difficulty,
  );

  const shuffle = <T>(arr: T[]) => [...arr].sort(() => Math.random() - 0.5);

  const gkSelected = shuffle(gkQ).slice(0, 10);
  const sciSelected = shuffle(sciQ).slice(0, 10);

  return shuffle([...gkSelected, ...sciSelected]);
}

export const DIFFICULTY_CONFIG: Record<
  Difficulty,
  { time: number; basePoints: number; label: string; color: string }
> = {
  Easy: {
    time: 30,
    basePoints: 10,
    label: "Easy",
    color: "oklch(0.75 0.18 145)",
  },
  Medium: {
    time: 20,
    basePoints: 20,
    label: "Medium",
    color: "oklch(0.73 0.165 54)",
  },
  Hard: {
    time: 15,
    basePoints: 30,
    label: "Hard",
    color: "oklch(0.65 0.22 27)",
  },
};
