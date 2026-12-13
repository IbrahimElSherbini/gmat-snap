// GMAT SNAP — Complete GMAT Focus Reflex & Pattern Syllabus
// 6 Color-Coded Decks: Fixed Memory Cards + Infinite Smart Random Generators

window.GMAT_DECKS = [
  {
    id: 'arithmetic',
    name: 'Mental Math',
    sub: 'Live + − × ÷ tricks',
    emoji: '⚡',
    color: '#FDE047',
    soft: '#FEF9C3',
    hasLive: true
  },
  {
    id: 'powers',
    name: 'Powers & Roots',
    sub: '1²–25², cubes, 2¹⁰, √',
    emoji: '🚀',
    color: '#7DD3FC',
    soft: '#E0F2FE',
    hasLive: true
  },
  {
    id: 'fdp',
    name: 'Fractions & %',
    sub: '1/6–1/16, fast %, flips',
    emoji: '🥧',
    color: '#6EE7B7',
    soft: '#D1FAE5',
    hasLive: true
  },
  {
    id: 'traps',
    name: 'GMAT Traps',
    sub: 'Fake primes, div, n!',
    emoji: '🎯',
    color: '#FDA4AF',
    soft: '#FFE4E6',
    hasLive: true
  },
  {
    id: 'algebra',
    name: 'Algebra Patterns',
    sub: 'a²−b², 2¹⁰−2⁹, |x|',
    emoji: '🧩',
    color: '#C4B5FD',
    soft: '#EDE9FE',
    hasLive: true
  },
  {
    id: 'wordstats',
    name: 'Word & Stats',
    sub: 'Work, speed, SD, nC2',
    emoji: '📊',
    color: '#FDBA74',
    soft: '#FFEDD5',
    hasLive: true
  }
];

// ============================================================================
// 1. FIXED MEMORY CARDS (~170 High-Frequency GMAT Focus Reflexes)
// ============================================================================
window.FIXED_CARDS = [
  // --- DECK 1: CORE INSTANT BASICS (+, −, ×, ÷ MUSCLE MEMORY) ---
  // Quick Add & Subtract Bonds
  { id: 'bs_a1', deck: 'arithmetic', prompt: '7 + 8 = ?', momSay: 'What is 7 plus 8?', answer: '15', numAnswer: '15', tip: '7 + 7 = 14, plus 1 = 15.' },
  { id: 'bs_a2', deck: 'arithmetic', prompt: '8 + 9 = ?', momSay: 'What is 8 plus 9?', answer: '17', numAnswer: '17', tip: '8 + 10 − 1 = 17.' },
  { id: 'bs_a3', deck: 'arithmetic', prompt: '6 + 7 = ?', momSay: 'What is 6 plus 7?', answer: '13', numAnswer: '13', tip: '6 + 6 + 1 = 13.' },
  { id: 'bs_a4', deck: 'arithmetic', prompt: '9 + 6 = ?', momSay: 'What is 9 plus 6?', answer: '15', numAnswer: '15', tip: '10 + 6 − 1 = 15.' },
  { id: 'bs_a5', deck: 'arithmetic', prompt: '8 + 6 = ?', momSay: 'What is 8 plus 6?', answer: '14', numAnswer: '14', tip: '8 + 2 = 10, plus 4 = 14.' },
  { id: 'bs_a6', deck: 'arithmetic', prompt: '7 + 9 = ?', momSay: 'What is 7 plus 9?', answer: '16', numAnswer: '16', tip: '7 + 10 − 1 = 16.' },
  { id: 'bs_s1', deck: 'arithmetic', prompt: '15 − 8 = ?', momSay: 'What is 15 minus 8?', answer: '7', numAnswer: '7', tip: '8 + 7 = 15.' },
  { id: 'bs_s2', deck: 'arithmetic', prompt: '17 − 9 = ?', momSay: 'What is 17 minus 9?', answer: '8', numAnswer: '8', tip: 'Subtract 10 (7), add 1 back → 8.' },
  { id: 'bs_s3', deck: 'arithmetic', prompt: '14 − 6 = ?', momSay: 'What is 14 minus 6?', answer: '8', numAnswer: '8', tip: '14 − 4 = 10, minus 2 = 8.' },
  { id: 'bs_s4', deck: 'arithmetic', prompt: '16 − 7 = ?', momSay: 'What is 16 minus 7?', answer: '9', numAnswer: '9', tip: '9 + 7 = 16.' },
  { id: 'bs_s5', deck: 'arithmetic', prompt: '13 − 5 = ?', momSay: 'What is 13 minus 5?', answer: '8', numAnswer: '8', tip: '8 + 5 = 13.' },
  { id: 'bs_s6', deck: 'arithmetic', prompt: '15 − 7 = ?', momSay: 'What is 15 minus 7?', answer: '8', numAnswer: '8', tip: '8 + 7 = 15.' },

  // Core Times: 2×, 3×, 4×, 5×
  { id: 'bs_m37', deck: 'arithmetic', prompt: '3 × 7 = ?', momSay: 'What is 3 times 7?', answer: '21', numAnswer: '21', tip: '3 × 7 = 21.' },
  { id: 'bs_m38', deck: 'arithmetic', prompt: '3 × 8 = ?', momSay: 'What is 3 times 8?', answer: '24', numAnswer: '24', tip: '3 × 8 = 24.' },
  { id: 'bs_m39', deck: 'arithmetic', prompt: '3 × 9 = ?', momSay: 'What is 3 times 9?', answer: '27', numAnswer: '27', tip: '3 × 9 = 27.' },
  { id: 'bs_m46', deck: 'arithmetic', prompt: '4 × 6 = ?', momSay: 'What is 4 times 6?', answer: '24', numAnswer: '24', tip: 'Double 12 → 24.' },
  { id: 'bs_m47', deck: 'arithmetic', prompt: '4 × 7 = ?', momSay: 'What is 4 times 7?', answer: '28', numAnswer: '28', tip: 'Double 14 → 28.' },
  { id: 'bs_m48', deck: 'arithmetic', prompt: '4 × 8 = ?', momSay: 'What is 4 times 8?', answer: '32', numAnswer: '32', tip: 'Double 16 → 32.' },
  { id: 'bs_m49', deck: 'arithmetic', prompt: '4 × 9 = ?', momSay: 'What is 4 times 9?', answer: '36', numAnswer: '36', tip: 'Double 18 → 36.' },
  { id: 'bs_m57', deck: 'arithmetic', prompt: '5 × 7 = ?', momSay: 'What is 5 times 7?', answer: '35', numAnswer: '35', tip: '5 × 7 = 35.' },
  { id: 'bs_m58', deck: 'arithmetic', prompt: '5 × 8 = ?', momSay: 'What is 5 times 8?', answer: '40', numAnswer: '40', tip: 'Half of 8 is 4 → 40.' },
  { id: 'bs_m59', deck: 'arithmetic', prompt: '5 × 9 = ?', momSay: 'What is 5 times 9?', answer: '45', numAnswer: '45', tip: '5 × 9 = 45.' },
  { id: 'bs_m412', deck: 'arithmetic', prompt: '4 × 12 = ?', momSay: 'What is 4 times 12?', answer: '48', numAnswer: '48', tip: '4 × 10 + 4 × 2 = 48.' },
  { id: 'bs_m512', deck: 'arithmetic', prompt: '5 × 12 = ?', momSay: 'What is 5 times 12?', answer: '60', numAnswer: '60', tip: '60 minutes in an hour = 5 × 12.' },

  // Sticky Times: 6×, 7×, 8×, 9×
  { id: 'bs_m66', deck: 'arithmetic', prompt: '6 × 6 = ?', momSay: 'What is 6 times 6?', answer: '36', numAnswer: '36', tip: '6² = 36.' },
  { id: 'bs_m67', deck: 'arithmetic', prompt: '6 × 7 = ?', momSay: 'What is 6 times 7?', answer: '42', numAnswer: '42', tip: '6 × 7 = 42.' },
  { id: 'bs_m68', deck: 'arithmetic', prompt: '6 × 8 = ?', momSay: 'What is 6 times 8?', answer: '48', numAnswer: '48', tip: '6 × 8 = 48 ("six times eight is forty-eight!").' },
  { id: 'bs_m69', deck: 'arithmetic', prompt: '6 × 9 = ?', momSay: 'What is 6 times 9?', answer: '54', numAnswer: '54', tip: '60 − 6 = 54.' },
  { id: 'bs_m77', deck: 'arithmetic', prompt: '7 × 7 = ?', momSay: 'What is 7 times 7?', answer: '49', numAnswer: '49', tip: '7² = 49.' },
  { id: 'bs_m78', deck: 'arithmetic', prompt: '7 × 8 = ?', momSay: 'What is 7 times 8?', answer: '56', numAnswer: '56', tip: '5-6-7-8! 56 = 7 × 8.' },
  { id: 'bs_m79', deck: 'arithmetic', prompt: '7 × 9 = ?', momSay: 'What is 7 times 9?', answer: '63', numAnswer: '63', tip: '70 − 7 = 63.' },
  { id: 'bs_m88', deck: 'arithmetic', prompt: '8 × 8 = ?', momSay: 'What is 8 times 8?', answer: '64', numAnswer: '64', tip: '8² = 64 (a chessboard!).' },
  { id: 'bs_m89', deck: 'arithmetic', prompt: '8 × 9 = ?', momSay: 'What is 8 times 9?', answer: '72', numAnswer: '72', tip: '80 − 8 = 72.' },
  { id: 'bs_m99', deck: 'arithmetic', prompt: '9 × 9 = ?', momSay: 'What is 9 times 9?', answer: '81', numAnswer: '81', tip: '9² = 81.' },
  { id: 'bs_m712', deck: 'arithmetic', prompt: '7 × 12 = ?', momSay: 'What is 7 times 12?', answer: '84', numAnswer: '84', tip: '70 + 14 = 84.' },
  { id: 'bs_m812', deck: 'arithmetic', prompt: '8 × 12 = ?', momSay: 'What is 8 times 12?', answer: '96', numAnswer: '96', tip: '80 + 16 = 96.' },

  // Extended Times: 11× to 16×
  { id: 'bs_e126', deck: 'arithmetic', prompt: '12 × 6 = ?', momSay: 'What is 12 times 6?', answer: '72', numAnswer: '72', tip: '60 + 12 = 72.' },
  { id: 'bs_e129', deck: 'arithmetic', prompt: '12 × 9 = ?', momSay: 'What is 12 times 9?', answer: '108', numAnswer: '108', tip: '120 − 12 = 108.' },
  { id: 'bs_e134', deck: 'arithmetic', prompt: '13 × 4 = ?', momSay: 'What is 13 times 4?', answer: '52', numAnswer: '52', tip: '52 cards in a deck = 4 suits × 13!' },
  { id: 'bs_e136', deck: 'arithmetic', prompt: '13 × 6 = ?', momSay: 'What is 13 times 6?', answer: '78', numAnswer: '78', tip: '60 + 18 = 78.' },
  { id: 'bs_e137', deck: 'arithmetic', prompt: '13 × 7 = ?', momSay: 'What is 13 times 7?', answer: '91', numAnswer: '91', tip: '70 + 21 = 91 (also the famous fake prime!).' },
  { id: 'bs_e144', deck: 'arithmetic', prompt: '14 × 4 = ?', momSay: 'What is 14 times 4?', answer: '56', numAnswer: '56', tip: 'Double 28 → 56.' },
  { id: 'bs_e146', deck: 'arithmetic', prompt: '14 × 6 = ?', momSay: 'What is 14 times 6?', answer: '84', numAnswer: '84', tip: '60 + 24 = 84.' },
  { id: 'bs_e147', deck: 'arithmetic', prompt: '14 × 7 = ?', momSay: 'What is 14 times 7?', answer: '98', numAnswer: '98', tip: '70 + 28 = 98 (also 2 × 49).' },
  { id: 'bs_e154', deck: 'arithmetic', prompt: '15 × 4 = ?', momSay: 'What is 15 times 4?', answer: '60', numAnswer: '60', tip: 'Four 15-minute quarters = 60.' },
  { id: 'bs_e156', deck: 'arithmetic', prompt: '15 × 6 = ?', momSay: 'What is 15 times 6?', answer: '90', numAnswer: '90', tip: '30 × 3 = 90.' },
  { id: 'bs_e158', deck: 'arithmetic', prompt: '15 × 8 = ?', momSay: 'What is 15 times 8?', answer: '120', numAnswer: '120', tip: '30 × 4 = 120.' },
  { id: 'bs_e165', deck: 'arithmetic', prompt: '16 × 5 = ?', momSay: 'What is 16 times 5?', answer: '80', numAnswer: '80', tip: 'Half of 16 is 8 → 80.' },

  // Instant Clean Divisions
  { id: 'bs_d42', deck: 'arithmetic', prompt: '42 ÷ 7 = ?', momSay: 'What is 42 divided by 7?', answer: '6', numAnswer: '6', tip: '6 × 7 = 42.' },
  { id: 'bs_d48', deck: 'arithmetic', prompt: '48 ÷ 8 = ?', momSay: 'What is 48 divided by 8?', answer: '6', numAnswer: '6', tip: '6 × 8 = 48.' },
  { id: 'bs_d54', deck: 'arithmetic', prompt: '54 ÷ 6 = ?', momSay: 'What is 54 divided by 6?', answer: '9', numAnswer: '9', tip: '9 × 6 = 54.' },
  { id: 'bs_d56', deck: 'arithmetic', prompt: '56 ÷ 7 = ?', momSay: 'What is 56 divided by 7?', answer: '8', numAnswer: '8', tip: '5-6-7-8 → 56 ÷ 7 = 8.' },
  { id: 'bs_d63', deck: 'arithmetic', prompt: '63 ÷ 9 = ?', momSay: 'What is 63 divided by 9?', answer: '7', numAnswer: '7', tip: '7 × 9 = 63.' },
  { id: 'bs_d72', deck: 'arithmetic', prompt: '72 ÷ 8 = ?', momSay: 'What is 72 divided by 8?', answer: '9', numAnswer: '9', tip: '9 × 8 = 72.' },
  { id: 'bs_d84', deck: 'arithmetic', prompt: '84 ÷ 7 = ?', momSay: 'What is 84 divided by 7?', answer: '12', numAnswer: '12', tip: '(70 + 14) ÷ 7 = 10 + 2 = 12.' },
  { id: 'bs_d96', deck: 'arithmetic', prompt: '96 ÷ 8 = ?', momSay: 'What is 96 divided by 8?', answer: '12', numAnswer: '12', tip: '(80 + 16) ÷ 8 = 10 + 2 = 12.' },
  { id: 'bs_d108', deck: 'arithmetic', prompt: '108 ÷ 9 = ?', momSay: 'What is 108 divided by 9?', answer: '12', numAnswer: '12', tip: '(90 + 18) ÷ 9 = 10 + 2 = 12.' },
  { id: 'bs_d91', deck: 'arithmetic', prompt: '91 ÷ 7 = ?', momSay: 'What is 91 divided by 7?', answer: '13', numAnswer: '13', tip: '(70 + 21) ÷ 7 = 10 + 3 = 13.' },
  { id: 'bs_d78', deck: 'arithmetic', prompt: '78 ÷ 6 = ?', momSay: 'What is 78 divided by 6?', answer: '13', numAnswer: '13', tip: '(60 + 18) ÷ 6 = 10 + 3 = 13.' },
  { id: 'bs_d846', deck: 'arithmetic', prompt: '84 ÷ 6 = ?', momSay: 'What is 84 divided by 6?', answer: '14', numAnswer: '14', tip: '(60 + 24) ÷ 6 = 10 + 4 = 14.' },

  // --- DECK 2: POWERS, SQUARES, CUBES & ROOTS ---
  // Squares 3² to 10² (for Level 2 starter table)
  { id: 'pw_sq3', deck: 'powers', prompt: '3² = ?', momSay: 'What is 3 squared?', answer: '9', numAnswer: '9', tip: '3 × 3 = 9.' },
  { id: 'pw_sq4', deck: 'powers', prompt: '4² = ?', momSay: 'What is 4 squared?', answer: '16', numAnswer: '16', tip: '4 × 4 = 16.' },
  { id: 'pw_sq5', deck: 'powers', prompt: '5² = ?', momSay: 'What is 5 squared?', answer: '25', numAnswer: '25', tip: '5 × 5 = 25.' },
  { id: 'pw_sq6', deck: 'powers', prompt: '6² = ?', momSay: 'What is 6 squared?', answer: '36', numAnswer: '36', tip: '6 × 6 = 36.' },
  { id: 'pw_sq7', deck: 'powers', prompt: '7² = ?', momSay: 'What is 7 squared?', answer: '49', numAnswer: '49', tip: '7 × 7 = 49.' },
  { id: 'pw_sq8', deck: 'powers', prompt: '8² = ?', momSay: 'What is 8 squared?', answer: '64', numAnswer: '64', tip: '8 × 8 = 64.' },
  { id: 'pw_sq9', deck: 'powers', prompt: '9² = ?', momSay: 'What is 9 squared?', answer: '81', numAnswer: '81', tip: '9 × 9 = 81.' },
  { id: 'pw_sq10', deck: 'powers', prompt: '10² = ?', momSay: 'What is 10 squared?', answer: '100', numAnswer: '100', tip: '10 × 10 = 100.' },
  // Squares 11² to 25² + key 5-ending squares
  { id: 'pw_sq11', deck: 'powers', prompt: '11² = ?', momSay: 'What is 11 squared?', answer: '121', numAnswer: '121', tip: '11 × 11 = 121 (palindrome: 1-2-1).' },
  { id: 'pw_sq12', deck: 'powers', prompt: '12² = ?', momSay: 'What is 12 squared?', answer: '144', numAnswer: '144', tip: '12 × 12 = 144 (a gross = 12 dozen).' },
  { id: 'pw_sq13', deck: 'powers', prompt: '13² = ?', momSay: 'What is 13 squared?', answer: '169', numAnswer: '169', tip: '13² = 169 (notice 14² swaps the last two digits → 196!).' },
  { id: 'pw_sq14', deck: 'powers', prompt: '14² = ?', momSay: 'What is 14 squared?', answer: '196', numAnswer: '196', tip: '13² is 169 → flip 69 to 96 → 14² = 196.' },
  { id: 'pw_sq15', deck: 'powers', prompt: '15² = ?', momSay: 'What is 15 squared?', answer: '225', numAnswer: '225', tip: 'Numbers ending in 5: do 1 × 2 = 2, then stick 25 on the end → 225.' },
  { id: 'pw_sq16', deck: 'powers', prompt: '16² = ?', momSay: 'What is 16 squared?', answer: '256', numAnswer: '256', tip: '16 = 2⁴, so 16² = 2⁸ = 256.' },
  { id: 'pw_sq17', deck: 'powers', prompt: '17² = ?', momSay: 'What is 17 squared?', answer: '289', numAnswer: '289', tip: 'Ends in 7×7 = 9. Think (20 − 3)² = 400 − 120 + 9 = 289.' },
  { id: 'pw_sq18', deck: 'powers', prompt: '18² = ?', momSay: 'What is 18 squared?', answer: '324', numAnswer: '324', tip: 'Ends in 8×8 = 4. (20 − 2)² = 400 − 80 + 4 = 324.' },
  { id: 'pw_sq19', deck: 'powers', prompt: '19² = ?', momSay: 'What is 19 squared?', answer: '361', numAnswer: '361', tip: '(20 − 1)² = 400 − 40 + 1 = 361.' },
  { id: 'pw_sq20', deck: 'powers', prompt: '20² = ?', momSay: 'What is 20 squared?', answer: '400', numAnswer: '400', tip: '2² = 4, plus two zeros → 400.' },
  { id: 'pw_sq21', deck: 'powers', prompt: '21² = ?', momSay: 'What is 21 squared?', answer: '441', numAnswer: '441', tip: '(20 + 1)² = 400 + 40 + 1 = 441 (mirror of 12² = 144!).' },
  { id: 'pw_sq22', deck: 'powers', prompt: '22² = ?', momSay: 'What is 22 squared?', answer: '484', numAnswer: '484', tip: '2² × 11² = 4 × 121 = 484.' },
  { id: 'pw_sq23', deck: 'powers', prompt: '23² = ?', momSay: 'What is 23 squared?', answer: '529', numAnswer: '529', tip: '(20 + 3)² = 400 + 120 + 9 = 529.' },
  { id: 'pw_sq24', deck: 'powers', prompt: '24² = ?', momSay: 'What is 24 squared?', answer: '576', numAnswer: '576', tip: 'Just 1 below 25² (625): 625 − 25 − 24 = 576.' },
  { id: 'pw_sq25', deck: 'powers', prompt: '25² = ?', momSay: 'What is 25 squared?', answer: '625', numAnswer: '625', tip: 'Ends-in-5 trick: 2 × 3 = 6, attach 25 → 625.' },
  { id: 'pw_sq35', deck: 'powers', prompt: '35² = ?', momSay: 'What is 35 squared?', answer: '1,225', numAnswer: '1225', tip: 'Ends-in-5 trick: 3 × 4 = 12, attach 25 → 1,225.' },
  { id: 'pw_sq45', deck: 'powers', prompt: '45² = ?', momSay: 'What is 45 squared?', answer: '2,025', numAnswer: '2025', tip: 'Ends-in-5 trick: 4 × 5 = 20, attach 25 → 2,025.' },
  { id: 'pw_sq65', deck: 'powers', prompt: '65² = ?', momSay: 'What is 65 squared?', answer: '4,225', numAnswer: '4225', tip: 'Ends-in-5 trick: 6 × 7 = 42, attach 25 → 4,225.' },

  // Reverse Square Roots
  { id: 'pw_rt169', deck: 'powers', prompt: '√169 = ?', momSay: 'What is the square root of 169?', answer: '13', numAnswer: '13', tip: '13² = 169 (and √196 = 14).' },
  { id: 'pw_rt196', deck: 'powers', prompt: '√196 = ?', momSay: 'What is the square root of 196?', answer: '14', numAnswer: '14', tip: 'Ends in 6 and under 200 (14² = 196).' },
  { id: 'pw_rt225', deck: 'powers', prompt: '√225 = ?', momSay: 'What is the square root of 225?', answer: '15', numAnswer: '15', tip: '2 is 1×2, ends in 25 → 15.' },
  { id: 'pw_rt256', deck: 'powers', prompt: '√256 = ?', momSay: 'What is the square root of 256?', answer: '16', numAnswer: '16', tip: '256 is 2⁸ → half the exponent is 2⁴ = 16.' },
  { id: 'pw_rt289', deck: 'powers', prompt: '√289 = ?', momSay: 'What is the square root of 289?', answer: '17', numAnswer: '17', tip: 'Between 15² (225) and 20² (400), ends in 9 → 17² = 289.' },
  { id: 'pw_rt324', deck: 'powers', prompt: '√324 = ?', momSay: 'What is the square root of 324?', answer: '18', numAnswer: '18', tip: 'Just under 400, ends in 4 (8×8=64) → 18.' },
  { id: 'pw_rt361', deck: 'powers', prompt: '√361 = ?', momSay: 'What is the square root of 361?', answer: '19', numAnswer: '19', tip: 'Right below 20² (400), ends in 1 → 19.' },
  { id: 'pw_rt441', deck: 'powers', prompt: '√441 = ?', momSay: 'What is the square root of 441?', answer: '21', numAnswer: '21', tip: 'Just above 20² (400), ends in 1 → 21.' },
  { id: 'pw_rt529', deck: 'powers', prompt: '√529 = ?', momSay: 'What is the square root of 529?', answer: '23', numAnswer: '23', tip: 'Between 20² (400) and 25² (625), ends in 9 → 23.' },
  { id: 'pw_rt576', deck: 'powers', prompt: '√576 = ?', momSay: 'What is the square root of 576?', answer: '24', numAnswer: '24', tip: 'Just below 25² (625), even & ends in 6 → 24.' },

  // Cubes & Cube Roots
  { id: 'pw_cb3', deck: 'powers', prompt: '3³ = ?', momSay: 'What is 3 cubed?', answer: '27', numAnswer: '27', tip: '3 × 9 = 27.' },
  { id: 'pw_cb4', deck: 'powers', prompt: '4³ = ?', momSay: 'What is 4 cubed?', answer: '64', numAnswer: '64', tip: '16 × 4 = 64 (also 2⁶ and 8²!).' },
  { id: 'pw_cb5', deck: 'powers', prompt: '5³ = ?', momSay: 'What is 5 cubed?', answer: '125', numAnswer: '125', tip: '25 × 5 = 125.' },
  { id: 'pw_cb6', deck: 'powers', prompt: '6³ = ?', momSay: 'What is 6 cubed?', answer: '216', numAnswer: '216', tip: '36 × 6 = 180 + 36 = 216.' },
  { id: 'pw_cb7', deck: 'powers', prompt: '7³ = ?', momSay: 'What is 7 cubed?', answer: '343', numAnswer: '343', tip: '49 × 7 = (50 − 1) × 7 = 350 − 7 = 343.' },
  { id: 'pw_cb8', deck: 'powers', prompt: '8³ = ?', momSay: 'What is 8 cubed?', answer: '512', numAnswer: '512', tip: '8 = 2³, so 8³ = 2⁹ = 512.' },
  { id: 'pw_cb9', deck: 'powers', prompt: '9³ = ?', momSay: 'What is 9 cubed?', answer: '729', numAnswer: '729', tip: '81 × 9 = 720 + 9 = 729 (also 3⁶!).' },
  { id: 'pw_cbrt216', deck: 'powers', prompt: '∛216 = ?', momSay: 'What is the cube root of 216?', answer: '6', numAnswer: '6', tip: 'Ends in 6 → 6³ = 216.' },
  { id: 'pw_cbrt343', deck: 'powers', prompt: '∛343 = ?', momSay: 'What is the cube root of 343?', answer: '7', numAnswer: '7', tip: '3 + 4 = 7! 7³ = 343.' },
  { id: 'pw_cbrt512', deck: 'powers', prompt: '∛512 = ?', momSay: 'What is the cube root of 512?', answer: '8', numAnswer: '8', tip: '5 + 1 + 2 = 8! And 512 = 2⁹ = 8³.' },

  // Powers of 2, 3, 4, 5
  { id: 'pw_2_5', deck: 'powers', prompt: '2⁵ = ?', momSay: 'What is 2 to the power of 5?', answer: '32', numAnswer: '32', tip: 'Anchor: 2⁵ = 32 (five → thirty-two).' },
  { id: 'pw_2_6', deck: 'powers', prompt: '2⁶ = ?', momSay: 'What is 2 to the power of 6?', answer: '64', numAnswer: '64', tip: 'Double 2⁵ (32) → 64.' },
  { id: 'pw_2_7', deck: 'powers', prompt: '2⁷ = ?', momSay: 'What is 2 to the power of 7?', answer: '128', numAnswer: '128', tip: 'Double 64 → 128.' },
  { id: 'pw_2_8', deck: 'powers', prompt: '2⁸ = ?', momSay: 'What is 2 to the power of 8?', answer: '256', numAnswer: '256', tip: '16² = 256.' },
  { id: 'pw_2_9', deck: 'powers', prompt: '2⁹ = ?', momSay: 'What is 2 to the power of 9?', answer: '512', numAnswer: '512', tip: 'Half of 2¹⁰ (1,024) → 512.' },
  { id: 'pw_2_10', deck: 'powers', prompt: '2¹⁰ = ?', momSay: 'What is 2 to the power of 10?', answer: '1,024', numAnswer: '1024', tip: '1 kilobyte = 2¹⁰ = 1,024 ≈ 1,000.' },
  { id: 'pw_3_4', deck: 'powers', prompt: '3⁴ = ?', momSay: 'What is 3 to the power of 4?', answer: '81', numAnswer: '81', tip: '3⁴ = (3²)² = 9² = 81.' },
  { id: 'pw_3_5', deck: 'powers', prompt: '3⁵ = ?', momSay: 'What is 3 to the power of 5?', answer: '243', numAnswer: '243', tip: '81 × 3 = 243.' },
  { id: 'pw_3_6', deck: 'powers', prompt: '3⁶ = ?', momSay: 'What is 3 to the power of 6?', answer: '729', numAnswer: '729', tip: '(3³)² = 27² = 729 (same as 9³!).' },
  { id: 'pw_4_4', deck: 'powers', prompt: '4⁴ = ?', momSay: 'What is 4 to the power of 4?', answer: '256', numAnswer: '256', tip: '4⁴ = (2²)⁴ = 2⁸ = 256.' },
  { id: 'pw_5_4', deck: 'powers', prompt: '5⁴ = ?', momSay: 'What is 5 to the power of 4?', answer: '625', numAnswer: '625', tip: '(5²)² = 25² = 625.' },

  // Root Estimates & Exponent Traps
  { id: 'pw_est2', deck: 'powers', prompt: '√2 ≈ ? (2 decimals)', momSay: 'What is the square root of 2 to two decimal places?', answer: '1.41', numAnswer: '1.41', tip: '√2 ≈ 1.414 (Valentine\'s Day: 2/14 → 1.414).' },
  { id: 'pw_est3', deck: 'powers', prompt: '√3 ≈ ? (2 decimals)', momSay: 'What is the square root of 3 to two decimal places?', answer: '1.73', numAnswer: '1.73', tip: '√3 ≈ 1.732 (St. Patrick\'s Day: 3/17 → 1.73).' },
  { id: 'pw_est5', deck: 'powers', prompt: '√5 ≈ ? (2 decimals)', momSay: 'What is the square root of 5 to two decimal places?', answer: '2.24', numAnswer: '2.24', tip: '2.2² = 4.84, so √5 ≈ 2.24 (2.236).' },
  { id: 'pw_zero', deck: 'powers', prompt: '7⁰ = ?', momSay: 'What is 7 to the power of zero?', answer: '1', numAnswer: '1', tip: 'Any non-zero number to the 0th power equals 1.' },
  { id: 'pw_neg', deck: 'powers', prompt: '2⁻³ = ? (as a fraction)', momSay: 'What is 2 to the power of negative 3 as a fraction?', answer: '1/8', tip: 'Negative exponent means reciprocal (never negative!): 1 / 2³ = 1/8.' },
  { id: 'pw_tower', deck: 'powers', prompt: 'Compare (2³)² vs 2^(3²)', momSay: 'What are 2 cubed all squared, versus 2 to the power of 3 squared?', answer: '64 vs 512', tip: '(2³)² multiplies exponents → 2⁶ = 64. Without parens, 3² = 9 first → 2⁹ = 512!' },
  { id: 'pw_unit7', deck: 'powers', prompt: 'Units digit of 7⁴³?', momSay: 'What is the units digit of 7 to the power of 43?', answer: '3', numAnswer: '3', tip: '7 cycles every 4 powers (7, 9, 3, 1). 43 ÷ 4 leaves remainder 3 → 3rd in cycle is 3!' },
  { id: 'pw_unit3', deck: 'powers', prompt: 'Units digit of 3⁵⁰?', momSay: 'What is the units digit of 3 to the power of 50?', answer: '9', numAnswer: '9', tip: '3 cycles every 4 powers (3, 9, 7, 1). 50 ÷ 4 leaves remainder 2 → 2nd in cycle is 9!' },
  { id: 'pw_unit9', deck: 'powers', prompt: 'Units digit of 9⁸⁷?', momSay: 'What is the units digit of 9 to the power of 87?', answer: '9', numAnswer: '9', tip: '9 cycles in 2s: odd power → ends in 9; even power → ends in 1!' },
  { id: 'pw_2_4', deck: 'powers', prompt: '2⁴ = ?', momSay: 'What is 2 to the power of 4?', answer: '16', numAnswer: '16', tip: '2 × 2 × 2 × 2 = 16.' },
  { id: 'pw_4_5', deck: 'powers', prompt: '4⁵ = ?', momSay: 'What is 4 to the power of 5?', answer: '1,024', numAnswer: '1024', tip: '4⁵ = (2²)⁵ = 2¹⁰ = 1,024!' },
  { id: 'pw_rt484', deck: 'powers', prompt: '√484 = ?', momSay: 'What is the square root of 484?', answer: '22', numAnswer: '22', tip: '484 = 4 × 121 → √4 × √121 = 2 × 11 = 22.' },
  { id: 'pw_rt625', deck: 'powers', prompt: '√625 = ?', momSay: 'What is the square root of 625?', answer: '25', numAnswer: '25', tip: '6 = 2×3 and ends in 25 → 25² = 625.' },
  { id: 'pw_cbrt125', deck: 'powers', prompt: '∛125 = ?', momSay: 'What is the cube root of 125?', answer: '5', numAnswer: '5', tip: '5 × 5 × 5 = 125.' },
  { id: 'pw_cbrt729', deck: 'powers', prompt: '∛729 = ?', momSay: 'What is the cube root of 729?', answer: '9', numAnswer: '9', tip: '729 = 9³ (and also 27² and 3⁶!).' },
  { id: 'pw_est6', deck: 'powers', prompt: '√6 ≈ ? (2 decimals)', momSay: 'What is the square root of 6 to two decimal places?', answer: '2.45', numAnswer: '2.45', tip: '√2 × √3 ≈ 1.414 × 1.732 ≈ 2.45.' },
  { id: 'pw_est10', deck: 'powers', prompt: '√10 ≈ ? (2 decimals)', momSay: 'What is the square root of 10 to two decimal places?', answer: '3.16', numAnswer: '3.16', tip: '3.1² = 9.61 and 3.2² = 10.24 → √10 ≈ 3.16.' },
  { id: 'pw_unit_cyc', deck: 'powers', prompt: 'Which digits never change their units digit when raised to any power?', momSay: 'Which digits keep the exact same units digit for every positive power?', answer: '0, 1, 5, 6', tip: '0, 1, 5, 6 stay constant; 4 & 9 cycle in 2s; 2, 3, 7, 8 cycle in 4s.' },

  // Backwards Base-Spotting (Huge GMAT Exponent Shortcut!)
  { id: 'pw_b64', deck: 'powers', prompt: '64 = 2^? (What power of 2?)', momSay: '64 is 2 to what power?', answer: '6 (2⁶)', numAnswer: '6', tip: '2⁵ = 32, so double it → 2⁶ = 64 (also 4³ and 8²!).' },
  { id: 'pw_b128', deck: 'powers', prompt: '128 = 2^? (What power of 2?)', momSay: '128 is 2 to what power?', answer: '7 (2⁷)', numAnswer: '7', tip: '2⁶ = 64 → double once → 2⁷ = 128.' },
  { id: 'pw_b256', deck: 'powers', prompt: '256 = 2^? (What power of 2?)', momSay: '256 is 2 to what power?', answer: '8 (2⁸)', numAnswer: '8', tip: '256 = 16² = (2⁴)² = 2⁸.' },
  { id: 'pw_b512', deck: 'powers', prompt: '512 = 2^? (What power of 2?)', momSay: '512 is 2 to what power?', answer: '9 (2⁹)', numAnswer: '9', tip: 'Half of 1,024 (2¹⁰) → 2⁹ = 512 (also 8³!).' },
  { id: 'pw_b1024', deck: 'powers', prompt: '1,024 = 2^? (What power of 2?)', momSay: '1,024 is 2 to what power?', answer: '10 (2¹⁰)', numAnswer: '10', tip: 'Classic anchor: 2¹⁰ = 1,024 (also 4⁵!).' },
  { id: 'pw_b81', deck: 'powers', prompt: '81 = 3^? (What power of 3?)', momSay: '81 is 3 to what power?', answer: '4 (3⁴)', numAnswer: '4', tip: '9² = (3²)² = 3⁴ = 81.' },
  { id: 'pw_b243', deck: 'powers', prompt: '243 = 3^? (What power of 3?)', momSay: '243 is 3 to what power?', answer: '5 (3⁵)', numAnswer: '5', tip: '81 × 3 = 243 → 3⁵.' },
  { id: 'pw_b729', deck: 'powers', prompt: '729 = 3^? (What power of 3?)', momSay: '729 is 3 to what power?', answer: '6 (3⁶)', numAnswer: '6', tip: '729 = 9³ = (3²)³ = 3⁶ (and 27²!).' },
  { id: 'pw_b125', deck: 'powers', prompt: '125 = 5^? (What power of 5?)', momSay: '125 is 5 to what power?', answer: '3 (5³)', numAnswer: '3', tip: '25 × 5 = 125 → 5³.' },
  { id: 'pw_b625', deck: 'powers', prompt: '625 = 5^? (What power of 5?)', momSay: '625 is 5 to what power?', answer: '4 (5⁴)', numAnswer: '4', tip: '625 = 25² = (5²)² = 5⁴.' },
  { id: 'pw_b343', deck: 'powers', prompt: '343 = 7^? (What power of 7?)', momSay: '343 is 7 to what power?', answer: '3 (7³)', numAnswer: '3', tip: '3 + 4 = 7! 7³ = 343.' },

  // Decimal Powers & Roots Traps
  { id: 'pw_dec02sq', deck: 'powers', prompt: '(0.2)² = ?', momSay: 'What is 0.2 squared?', answer: '0.04', numAnswer: '0.04', tip: 'NOT 0.4! 1 decimal place × 2 = 2 decimal places → 0.04.' },
  { id: 'pw_dec03sq', deck: 'powers', prompt: '(0.3)² = ?', momSay: 'What is 0.3 squared?', answer: '0.09', numAnswer: '0.09', tip: '3² = 9, with 2 decimal places → 0.09.' },
  { id: 'pw_dec005sq', deck: 'powers', prompt: '(0.05)² = ?', momSay: 'What is 0.05 squared?', answer: '0.0025', numAnswer: '0.0025', tip: '5² = 25; 2 decimal places doubled = 4 decimal places → 0.0025.' },
  { id: 'pw_dec02cb', deck: 'powers', prompt: '(0.2)³ = ?', momSay: 'What is 0.2 cubed?', answer: '0.008', numAnswer: '0.008', tip: '2³ = 8; 1 decimal place × 3 = 3 decimal places → 0.008.' },
  { id: 'pw_dec03cb', deck: 'powers', prompt: '(0.3)³ = ?', momSay: 'What is 0.3 cubed?', answer: '0.027', numAnswer: '0.027', tip: '3³ = 27; 3 decimal places → 0.027.' },
  { id: 'pw_drt004', deck: 'powers', prompt: '√0.04 = ?', momSay: 'What is the square root of 0.04?', answer: '0.2', numAnswer: '0.2', tip: 'Halve the decimal places (2 → 1) and take √4 = 2 → 0.2 (bigger than 0.04!).' },
  { id: 'pw_drt009', deck: 'powers', prompt: '√0.09 = ?', momSay: 'What is the square root of 0.09?', answer: '0.3', numAnswer: '0.3', tip: '2 decimal places halved → 1 decimal place: 0.3.' },
  { id: 'pw_drt0009', deck: 'powers', prompt: '√0.0009 = ?', momSay: 'What is the square root of 0.0009?', answer: '0.03', numAnswer: '0.03', tip: '4 decimal places halved → 2 decimal places, and √9 = 3 → 0.03.' },
  { id: 'pw_drt0016', deck: 'powers', prompt: '√0.0016 = ?', momSay: 'What is the square root of 0.0016?', answer: '0.04', numAnswer: '0.04', tip: '4 decimal places halved → 2 decimal places, √16 = 4 → 0.04.' },

  // Fractional & Negative Exponents
  { id: 'pw_f27_23', deck: 'powers', prompt: '27^(2/3) = ?', momSay: 'What is 27 to the power of two-thirds?', answer: '9', numAnswer: '9', tip: 'Bottom = root, top = power! Always take root first: (∛27)² = 3² = 9.' },
  { id: 'pw_f16_34', deck: 'powers', prompt: '16^(3/4) = ?', momSay: 'What is 16 to the power of three-fourths?', answer: '8', numAnswer: '8', tip: 'Take 4th root first (⁴√16 = 2), then cube it → 2³ = 8.' },
  { id: 'pw_f8_23', deck: 'powers', prompt: '8^(2/3) = ?', momSay: 'What is 8 to the power of two-thirds?', answer: '4', numAnswer: '4', tip: '(∛8)² = 2² = 4.' },
  { id: 'pw_f64_23', deck: 'powers', prompt: '64^(2/3) = ?', momSay: 'What is 64 to the power of two-thirds?', answer: '16', numAnswer: '16', tip: '(∛64)² = 4² = 16.' },
  { id: 'pw_n_half3', deck: 'powers', prompt: '(1/2)⁻³ = ?', momSay: 'What is one-half to the power of negative 3?', answer: '8', numAnswer: '8', tip: 'Negative exponent flips the fraction: (1/2)⁻³ = 2³ = 8!' },
  { id: 'pw_n_23sq', deck: 'powers', prompt: '(2/3)⁻² = ? (as a fraction)', momSay: 'What is two-thirds to the power of negative 2 as a fraction?', answer: '9/4', tip: 'Flip the fraction (3/2), then square it → 9/4.' },
  { id: 'pw_n_8_23', deck: 'powers', prompt: '8^(−2/3) = ? (as a fraction)', momSay: 'What is 8 to the power of negative two-thirds as a fraction?', answer: '1/4', tip: 'Negative = reciprocal, 2/3 = (∛8)² = 4 → 1/4.' },
  { id: 'pw_n_9_half', deck: 'powers', prompt: '9^(−1/2) = ? (as a fraction)', momSay: 'What is 9 to the power of negative one-half as a fraction?', answer: '1/3', tip: '1/2 power is square root (√9 = 3); negative flips it → 1/3.' },

  // --- DECK 3: FRACTIONS ↔ DECIMALS ↔ PERCENTS ---
  // Improper (>100%) Growth Multipliers, Thirds, Fifths, Sixths, Sevenths, Eighths, Ninths, Elevenths, Small Unit Fractions
  { id: 'fdp_3_2', deck: 'fdp', prompt: '3/2 as a decimal & %?', momSay: 'What is 3 over 2 as a decimal and percent?', answer: '1.5 · 150%', numAnswer: '150', unit: '%', tip: '1 + 1/2 = 1.5 = 150% (also the multiplier for "+50%"!).' },
  { id: 'fdp_5_4', deck: 'fdp', prompt: '5/4 as a decimal & %?', momSay: 'What is 5 over 4 as a decimal and percent?', answer: '1.25 · 125%', numAnswer: '125', unit: '%', tip: '1 + 1/4 = 1.25 = 125% (multiplier for "+25%"!).' },
  { id: 'fdp_7_4', deck: 'fdp', prompt: '7/4 as a decimal & %?', momSay: 'What is 7 over 4 as a decimal and percent?', answer: '1.75 · 175%', numAnswer: '175', unit: '%', tip: '1 + 3/4 = 1.75 = 175% (multiplier for "+75%"!).' },
  { id: 'fdp_4_3', deck: 'fdp', prompt: '4/3 as a decimal & %?', momSay: 'What is 4 over 3 as a decimal and percent?', answer: '1.333 · 133.3%', numAnswer: '133.3', altNumAnswers: ['133.33'], unit: '%', tip: '1 + 1/3 ≈ 1.333 = 133.3% (multiplier for "+33.3%"!).' },
  { id: 'fdp_1_3', deck: 'fdp', prompt: '1/3 as a decimal & %?', momSay: 'What is 1 over 3 as a decimal and percent?', answer: '0.333 · 33.3%', numAnswer: '33.3', altNumAnswers: ['33.33'], unit: '%', tip: '1/3 = 2/6 = 0.333… ≈ 33.3%.' },
  { id: 'fdp_2_3', deck: 'fdp', prompt: '2/3 as a decimal & %?', momSay: 'What is 2 over 3 as a decimal and percent?', answer: '0.667 · 66.7%', numAnswer: '66.7', altNumAnswers: ['66.67'], unit: '%', tip: '2/3 = 4/6 = 0.666… ≈ 66.7%.' },
  { id: 'fdp_1_5', deck: 'fdp', prompt: '1/5 as a decimal & %?', momSay: 'What is 1 over 5 as a decimal and percent?', answer: '0.2 · 20%', numAnswer: '20', unit: '%', tip: '1/5 = 2/10 = 0.2 = 20%.' },
  { id: 'fdp_2_5', deck: 'fdp', prompt: '2/5 as a decimal & %?', momSay: 'What is 2 over 5 as a decimal and percent?', answer: '0.4 · 40%', numAnswer: '40', unit: '%', tip: '2/5 = 4/10 = 0.4 = 40%.' },
  { id: 'fdp_3_5', deck: 'fdp', prompt: '3/5 as a decimal & %?', momSay: 'What is 3 over 5 as a decimal and percent?', answer: '0.6 · 60%', numAnswer: '60', unit: '%', tip: '3/5 = 6/10 = 0.6 = 60%.' },
  { id: 'fdp_4_5', deck: 'fdp', prompt: '4/5 as a decimal & %?', momSay: 'What is 4 over 5 as a decimal and percent?', answer: '0.8 · 80%', numAnswer: '80', unit: '%', tip: '4/5 = 8/10 = 0.8 = 80% (multiplier for "−20%"!).' },
  { id: 'fdp_1_6', deck: 'fdp', prompt: '1/6 as a decimal & %?', momSay: 'What is 1 over 6 as a decimal and percent?', answer: '0.167 · 16.7%', numAnswer: '16.7', altNumAnswers: ['16.67'], unit: '%', tip: 'Half of 1/3 (33.3%) → 0.167 ≈ 16.7%.' },
  { id: 'fdp_5_6', deck: 'fdp', prompt: '5/6 as a decimal & %?', momSay: 'What is 5 over 6 as a decimal and percent?', answer: '0.833 · 83.3%', numAnswer: '83.3', altNumAnswers: ['83.33'], unit: '%', tip: '100% − 1/6 (16.7%) = 83.3% (0.833).' },
  { id: 'fdp_1_7', deck: 'fdp', prompt: '1/7 as a %?', momSay: 'What is 1 over 7 as a percent?', answer: '0.143 · 14.3%', numAnswer: '14.3', altNumAnswers: ['14.28', '14.29'], unit: '%', tip: 'Memorize "14-28-57": 1/7 ≈ 14.28% → 14.3%.' },
  { id: 'fdp_2_7', deck: 'fdp', prompt: '2/7 as a %?', momSay: 'What is 2 over 7 as a percent?', answer: '0.286 · 28.6%', numAnswer: '28.6', altNumAnswers: ['28.57'], unit: '%', tip: 'Double 14.3% → 28.6%.' },
  { id: 'fdp_3_7', deck: 'fdp', prompt: '3/7 as a %?', momSay: 'What is 3 over 7 as a percent?', answer: '0.429 · 42.9%', numAnswer: '42.9', altNumAnswers: ['42.86'], unit: '%', tip: '3 × 14.3% = 42.9%.' },
  { id: 'fdp_1_8', deck: 'fdp', prompt: '1/8 as a decimal & %?', momSay: 'What is 1 over 8 as a decimal and percent?', answer: '0.125 · 12.5%', numAnswer: '12.5', unit: '%', tip: 'Half of 1/4 (25%) → 0.125 = 12.5%.' },
  { id: 'fdp_3_8', deck: 'fdp', prompt: '3/8 as a decimal & %?', momSay: 'What is 3 over 8 as a decimal and percent?', answer: '0.375 · 37.5%', numAnswer: '37.5', unit: '%', tip: '3 × 12.5% = 37.5% (0.375).' },
  { id: 'fdp_5_8', deck: 'fdp', prompt: '5/8 as a decimal & %?', momSay: 'What is 5 over 8 as a decimal and percent?', answer: '0.625 · 62.5%', numAnswer: '62.5', unit: '%', tip: '50% + 12.5% = 62.5% (0.625).' },
  { id: 'fdp_7_8', deck: 'fdp', prompt: '7/8 as a decimal & %?', momSay: 'What is 7 over 8 as a decimal and percent?', answer: '0.875 · 87.5%', numAnswer: '87.5', unit: '%', tip: '100% − 12.5% = 87.5% (0.875).' },
  { id: 'fdp_1_9', deck: 'fdp', prompt: '1/9 as a decimal & %?', momSay: 'What is 1 over 9 as a decimal and percent?', answer: '0.111 · 11.1%', numAnswer: '11.1', altNumAnswers: ['11.11'], unit: '%', tip: '9s repeat single digits (0.111 ≈ 11.1%); 11s repeat pairs with 9 (1/11 = 9.09%)!' },
  { id: 'fdp_4_9', deck: 'fdp', prompt: '4/9 as a decimal & %?', momSay: 'What is 4 over 9 as a decimal and percent?', answer: '0.444 · 44.4%', numAnswer: '44.4', altNumAnswers: ['44.44'], unit: '%', tip: 'Any k/9 just repeats k: 4/9 = 0.444… ≈ 44.4%.' },
  { id: 'fdp_1_11', deck: 'fdp', prompt: '1/11 as a %?', momSay: 'What is 1 over 11 as a percent?', answer: '0.091 · 9.09%', numAnswer: '9.09', altNumAnswers: ['9.1'], unit: '%', tip: 'Multiply numerator by 9 and repeat: 1 × 9 → 09.09% = 9.09%.' },
  { id: 'fdp_2_11', deck: 'fdp', prompt: '2/11 as a %?', momSay: 'What is 2 over 11 as a percent?', answer: '0.182 · 18.18%', numAnswer: '18.18', altNumAnswers: ['18.2'], unit: '%', tip: '11s multiply top by 9 and repeat: 2 × 9 = 18 → 18.18%.' },
  { id: 'fdp_3_11', deck: 'fdp', prompt: '3/11 as a %?', momSay: 'What is 3 over 11 as a percent?', answer: '0.273 · 27.27%', numAnswer: '27.27', altNumAnswers: ['27.3'], unit: '%', tip: '3 × 9 = 27 → repeats 27.27%!' },
  { id: 'fdp_1_12', deck: 'fdp', prompt: '1/12 as a %?', momSay: 'What is 1 over 12 as a percent?', answer: '0.083 · 8.33%', numAnswer: '8.3', altNumAnswers: ['8.33'], unit: '%', tip: 'Half of 1/6 (16.7%) → 8.33%.' },
  { id: 'fdp_5_12', deck: 'fdp', prompt: '5/12 as a %?', momSay: 'What is 5 over 12 as a percent?', answer: '0.417 · 41.7%', numAnswer: '41.7', altNumAnswers: ['41.67'], unit: '%', tip: '5/12 = 1/2 (50%) − 1/12 (8.33%) = 41.67%!' },
  { id: 'fdp_1_15', deck: 'fdp', prompt: '1/15 as a %?', momSay: 'What is 1 over 15 as a percent?', answer: '0.067 · 6.67%', numAnswer: '6.7', altNumAnswers: ['6.67'], unit: '%', tip: 'One-third of 1/5 (20%) → 6.67%.' },
  { id: 'fdp_1_16', deck: 'fdp', prompt: '1/16 as a %?', momSay: 'What is 1 over 16 as a percent?', answer: '0.0625 · 6.25%', numAnswer: '6.25', unit: '%', tip: 'Half of 1/8 (12.5%) → 6.25%.' },
  { id: 'fdp_1_20', deck: 'fdp', prompt: '1/20 as a decimal & %?', momSay: 'What is 1 over 20 as a decimal and percent?', answer: '0.05 · 5%', numAnswer: '5', unit: '%', tip: '100 ÷ 20 = 5% (0.05).' },
  { id: 'fdp_1_25', deck: 'fdp', prompt: '1/25 as a decimal & %?', momSay: 'What is 1 over 25 as a decimal and percent?', answer: '0.04 · 4%', numAnswer: '4', unit: '%', tip: '100 ÷ 25 = 4% (0.04).' },
  { id: 'fdp_1_40', deck: 'fdp', prompt: '1/40 as a decimal & %?', momSay: 'What is 1 over 40 as a decimal and percent?', answer: '0.025 · 2.5%', numAnswer: '2.5', unit: '%', tip: 'One-tenth of 1/4 (25%) → 2.5% (0.025).' },
  { id: 'fdp_1_50', deck: 'fdp', prompt: '1/50 as a decimal & %?', momSay: 'What is 1 over 50 as a decimal and percent?', answer: '0.02 · 2%', numAnswer: '2', unit: '%', tip: '100 ÷ 50 = 2% (0.02).' },

  // Reverse Percent / Decimal → Fraction
  { id: 'fdp_r125', deck: 'fdp', prompt: '1.25 (125%) as a fraction?', momSay: 'What is 1.25 or 125 percent as a simplified fraction?', answer: '5/4', tip: '1 + 1/4 = 5/4 (instant multiplier for a 25% increase!).' },
  { id: 'fdp_r175', deck: 'fdp', prompt: '1.75 (175%) as a fraction?', momSay: 'What is 1.75 or 175 percent as a simplified fraction?', answer: '7/4', tip: '1 + 3/4 = 7/4 (instant multiplier for a 75% increase!).' },
  { id: 'fdp_r133', deck: 'fdp', prompt: '133.3% (1.333…) as a fraction?', momSay: 'What is 133.3 percent as a simplified fraction?', answer: '4/3', tip: '1 + 1/3 = 4/3 (instant multiplier for a 33.3% increase!).' },
  { id: 'fdp_r375', deck: 'fdp', prompt: '37.5% (0.375) as a fraction?', momSay: 'What is 37.5 percent as a simplified fraction?', answer: '3/8', tip: '37.5 = 3 × 12.5 → 3/8.' },
  { id: 'fdp_r625', deck: 'fdp', prompt: '62.5% (0.625) as a fraction?', momSay: 'What is 62.5 percent as a simplified fraction?', answer: '5/8', tip: '50% (4/8) + 12.5% (1/8) = 5/8.' },
  { id: 'fdp_r875', deck: 'fdp', prompt: '87.5% (0.875) as a fraction?', momSay: 'What is 87.5 percent as a simplified fraction?', answer: '7/8', tip: '100% − 12.5% (1/8) = 7/8.' },
  { id: 'fdp_r833', deck: 'fdp', prompt: '83.3% (0.833…) as a fraction?', momSay: 'What is 83.3 percent as a simplified fraction?', answer: '5/6', tip: '100% − 16.7% (1/6) = 5/6.' },
  { id: 'fdp_r1818', deck: 'fdp', prompt: '0.1818… as a fraction?', momSay: 'What is repeating decimal 0.1818 as a simplified fraction?', answer: '2/11', tip: '2-digit repeat = put over 99 → 18/99 = 2/11.' },

  // Successive & Reverse Percent Traps
  { id: 'fdp_up20dn20', deck: 'fdp', prompt: 'Up 20%, then down 20% = net % change?', momSay: 'A price goes up 20 percent, then down 20 percent. What is the net percent change?', answer: '−4%', numAnswer: '-4', unit: '%', tip: 'Never 0%! 1.2 × 0.8 = 0.96 → down 4% (shortcut: −(20²/100)% = −4%).' },
  { id: 'fdp_up25rev', deck: 'fdp', prompt: 'Price rises 25%. What % drop brings it back?', momSay: 'A price rises by 25 percent. What percent drop brings it back to the original?', answer: '20%', numAnswer: '20', unit: '%', tip: '+25% multiplies by 5/4 → reverse multiplies by 4/5, which is a 20% drop!' },
  { id: 'fdp_dn20rev', deck: 'fdp', prompt: 'Price drops 20%. What % rise brings it back?', momSay: 'A price drops by 20 percent. What percent increase brings it back to the original?', answer: '25%', numAnswer: '25', unit: '%', tip: '−20% multiplies by 4/5 → reverse multiplies by 5/4, which is a 25% rise!' },
  { id: 'fdp_up50rev', deck: 'fdp', prompt: 'Up 50% (×3/2). What % drop resets it?', momSay: 'A value rises 50 percent. What percent drop brings it back to the start?', answer: '33.3% (1/3)', tip: '× 3/2 reversed is × 2/3 → drop of 1/3 (33.3%).' },
  { id: 'fdp_up10up20', deck: 'fdp', prompt: 'Up 10%, then up 20% = total % rise?', momSay: 'A value increases by 10 percent, then increases by 20 percent. What is the total percent increase?', answer: '32%', numAnswer: '32', unit: '%', tip: 'Never 30%! 1.10 × 1.20 = 1.32 → +32% (shortcut: 10 + 20 + (10×20)/100 = 32%).' },
  { id: 'fdp_up10dn10', deck: 'fdp', prompt: 'Up 10%, then down 10% = net % change?', momSay: 'Up 10 percent, then down 10 percent equals what net percent change?', answer: '−1%', numAnswer: '-1', unit: '%', tip: '1.1 × 0.9 = 0.99 → −1%.' },
  { id: 'fdp_moretrap', deck: 'fdp', prompt: '"300% MORE than x" equals how many x?', momSay: '300 percent MORE than x equals how many x?', answer: '4x', tip: 'Trap! "300% OF x" = 3x, but "300% MORE than x" = x + 3x = 4x.' },
  { id: 'fdp_sci1', deck: 'fdp', prompt: '0.0004 × 50,000 = ?', momSay: 'What is 0.0004 times 50,000?', answer: '20', numAnswer: '20', tip: 'Move decimals in opposite directions (4 places each): 4 × 5 = 20!' },
  { id: 'fdp_sci2', deck: 'fdp', prompt: '0.006 × 2,000 = ?', momSay: 'What is 0.006 times 2,000?', answer: '12', numAnswer: '12', tip: '6 × 10⁻³ × 2 × 10³ → tens cancel completely → 6 × 2 = 12!' },
  { id: 'fdp_div025', deck: 'fdp', prompt: '12 ÷ 0.25 = ?', momSay: 'What is 12 divided by 0.25?', answer: '48', numAnswer: '48', tip: '0.25 = 1/4 → dividing by 1/4 means multiplying by 4: 12 × 4 = 48!' },
  { id: 'fdp_div075', deck: 'fdp', prompt: '15 ÷ 0.75 = ?', momSay: 'What is 15 divided by 0.75?', answer: '20', numAnswer: '20', tip: '0.75 = 3/4 → flip and multiply: 15 × (4/3) = 5 × 4 = 20!' },
  { id: 'fdp_rule72', deck: 'fdp', prompt: 'Rule of 72: Money grows 9%/yr → doubles in ~? yrs', momSay: 'Using the Rule of 72, about how many years does money take to double at 9 percent per year?', answer: '8 yrs', numAnswer: '8', unit: 'yrs', tip: 'Doubling time ≈ 72 ÷ interest rate → 72 ÷ 9 = 8 years!' },

  // --- DECK 4: GMAT TRAPS, PRIMES, DIVISIBILITY & FACTORIALS ---
  { id: 'tr_51', deck: 'traps', prompt: 'Is 51 prime?', momSay: 'Is 51 a prime number? If not, factor it.', answer: 'No (3 × 17)', tip: 'Digit sum 5 + 1 = 6 (divisible by 3!): 51 = 30 + 21 = 3 × 17.' },
  { id: 'tr_57', deck: 'traps', prompt: 'Is 57 prime?', momSay: 'Is 57 a prime number? If not, factor it.', answer: 'No (3 × 19)', tip: 'Digit sum 5 + 7 = 12 (divisible by 3!): 57 = 60 − 3 = 3 × 19.' },
  { id: 'tr_87', deck: 'traps', prompt: 'Is 87 prime?', momSay: 'Is 87 a prime number? If not, factor it.', answer: 'No (3 × 29)', tip: 'Digit sum 8 + 7 = 15 (divisible by 3!): 87 = 90 − 3 = 3 × 29.' },
  { id: 'tr_91', deck: 'traps', prompt: 'Is 91 prime?', momSay: 'Is 91 a prime number? If not, factor it.', answer: 'No (7 × 13)', tip: 'GMAT\'s #1 fake prime! 91 = 70 + 21 = 7 × 13.' },
  { id: 'tr_111', deck: 'traps', prompt: 'Is 111 prime?', momSay: 'Is 111 a prime number? If not, factor it.', answer: 'No (3 × 37)', tip: '1 + 1 + 1 = 3! Memorize 3 × 37 = 111 (super common in GMAT).' },
  { id: 'tr_119', deck: 'traps', prompt: 'Is 119 prime?', momSay: 'Is 119 a prime number? If not, factor it.', answer: 'No (7 × 17)', tip: '119 = 70 + 49 = 7 × 17.' },
  { id: 'tr_133', deck: 'traps', prompt: 'Is 133 prime?', momSay: 'Is 133 a prime number? If not, factor it.', answer: 'No (7 × 19)', tip: '133 = 140 − 7 = 7 × 19.' },
  { id: 'tr_143', deck: 'traps', prompt: 'Is 143 prime?', momSay: 'Is 143 a prime number? If not, factor it.', answer: 'No (11 × 13)', tip: '143 = 12² − 1 = (12−1)(12+1) = 11 × 13! Also 1+3 = middle 4 (×11 rule).' },
  { id: 'tr_221', deck: 'traps', prompt: 'Is 221 prime?', momSay: 'Is 221 a prime number? If not, factor it.', answer: 'No (13 × 17)', tip: '221 = 15² − 2² = 225 − 4 = (15−2)(15+2) = 13 × 17!' },
  { id: 'tr_89', deck: 'traps', prompt: 'Are 83, 89, and 97 prime?', momSay: 'Are 83, 89, and 97 all prime numbers?', answer: 'Yes — all 3 are prime!', tip: '97 is the largest 2-digit prime.' },
  { id: 'tr_pcount', deck: 'traps', prompt: 'How many primes are under 100?', momSay: 'How many prime numbers are there less than 100?', answer: '25', numAnswer: '25', tip: 'There are exactly 25 primes under 100 (15 of them are under 50).' },
  { id: 'tr_p1', deck: 'traps', prompt: 'Smallest prime & only even prime?', momSay: 'What is the smallest prime number?', answer: '2', numAnswer: '2', tip: '1 is NOT prime, and negative numbers are never prime. 2 is the smallest and ONLY even prime.' },
  { id: 'tr_zero_even', deck: 'traps', prompt: 'Is 0 even/odd and pos/neg?', momSay: 'Is zero even or odd, and is it positive or negative?', answer: 'Even, and NEITHER pos nor neg', tip: '0 is an EVEN integer, and it is neither positive nor negative!' },

  // Factorials & Trailing Zeros
  { id: 'tr_f0', deck: 'traps', prompt: '0! = ?', momSay: 'What is zero factorial?', answer: '1', numAnswer: '1', tip: 'By definition, 0! = 1 (crucial trap in combinatorics!).' },
  { id: 'tr_f4', deck: 'traps', prompt: '4! = ?', momSay: 'What is 4 factorial?', answer: '24', numAnswer: '24', tip: '4 × 3 × 2 × 1 = 24.' },
  { id: 'tr_f5', deck: 'traps', prompt: '5! = ?', momSay: 'What is 5 factorial?', answer: '120', numAnswer: '120', tip: '24 × 5 = 120.' },
  { id: 'tr_f6', deck: 'traps', prompt: '6! = ?', momSay: 'What is 6 factorial?', answer: '720', numAnswer: '720', tip: '120 × 6 = 720.' },
  { id: 'tr_f7', deck: 'traps', prompt: '7! = ?', momSay: 'What is 7 factorial?', answer: '5,040', numAnswer: '5040', tip: '720 × 7 = 4,900 + 140 = 5,040.' },
  { id: 'tr_z25', deck: 'traps', prompt: 'How many trailing zeros in 25! ?', momSay: 'How many trailing zeros are at the end of 25 factorial?', answer: '6', numAnswer: '6', tip: 'Count 5s: 25÷5 = 5, PLUS 25÷25 = 1 extra five → 5 + 1 = 6 zeros!' },
  { id: 'tr_z100', deck: 'traps', prompt: 'How many trailing zeros in 100! ?', momSay: 'How many trailing zeros are at the end of 100 factorial?', answer: '24', numAnswer: '24', tip: '100÷5 = 20, plus 100÷25 = 4 → 20 + 4 = 24 trailing zeros.' },

  // Divisibility & Number Properties
  { id: 'tr_div48', deck: 'traps', prompt: 'Divisibility rule for 4 vs 8?', momSay: 'How do you instantly test divisibility by 4 and by 8?', answer: 'Last 2 digits (÷4) · Last 3 digits (÷8)', tip: '4 = 2² → check last 2 digits. 8 = 2³ → check last 3 digits.' },
  { id: 'tr_div11', deck: 'traps', prompt: 'Fast divisibility rule for 11?', momSay: 'What is the divisibility rule for 11?', answer: '(Odd-place digits) − (Even-place digits) = 0 or ±11', tip: 'Example 2,728: (2 + 2) − (7 + 8) = 4 − 15 = −11 → divisible by 11!' },
  { id: 'tr_term', deck: 'traps', prompt: 'When does fraction a/b terminate as a decimal?', momSay: 'When does a reduced fraction terminate instead of repeating forever?', answer: 'Reduced denominator has ONLY 2s and 5s', tip: 'First reduce fully! Then prime-factor denominator: only 2^m × 5^n terminates.' },
  { id: 'tr_oddfac', deck: 'traps', prompt: 'Which numbers have an ODD total number of factors?', momSay: 'What kind of integer has an odd number of positive factors?', answer: 'Perfect Squares ONLY', tip: 'Factor pairs twin up, except √N pairs with itself! (e.g. 36 has 9 factors; primes have 2; squares of primes have 3).' },
  { id: 'tr_3consec', deck: 'traps', prompt: 'Product of any 3 consecutive integers is always divisible by…?', momSay: 'The product of any k consecutive integers is always divisible by what?', answer: '6 (and in general, k!)', tip: '3 consecutive integers always contain a multiple of 2 and 3 → divisible by 3! = 6 (4 consecutive → ÷24).' },
  { id: 'tr_xsqx', deck: 'traps', prompt: 'If x² < x, what must be true about x?', momSay: 'If x squared is strictly less than x, where is x on the number line?', answer: '0 < x < 1', tip: 'Huge Data Sufficiency trap! Negative numbers make x² positive (> x), and x > 1 makes x² > x. Only proper positive fractions shrink when squared.' },
  { id: 'tr_69', deck: 'traps', prompt: 'Is 69 prime?', momSay: 'Is 69 a prime number? If not, factor it.', answer: 'No (3 × 23)', tip: '6 + 9 = 15 (÷3) → 69 = 3 × 23.' },
  { id: 'tr_161', deck: 'traps', prompt: 'Is 161 prime?', momSay: 'Is 161 a prime number? If not, factor it.', answer: 'No (7 × 23)', tip: '161 = 140 + 21 = 7 × 23.' },
  { id: 'tr_f3', deck: 'traps', prompt: '3! = ?', momSay: 'What is 3 factorial?', answer: '6', numAnswer: '6', tip: '3 × 2 × 1 = 6.' },
  { id: 'tr_div39', deck: 'traps', prompt: 'Divisibility rule for 3, 6, and 9?', momSay: 'How do you check divisibility by 3, by 6, and by 9?', answer: 'Digit sum ÷3 · Even & ÷3 (for 6) · Digit sum ÷9', tip: 'Example 432: 4+3+2 = 9 (divisible by 9 & 3) and ends in even 2 → divisible by 3, 6, and 9!' },
  { id: 'tr_numfac', deck: 'traps', prompt: 'How many positive factors does 2³ × 3² have?', momSay: 'How many total positive factors does 2 cubed times 3 squared have?', answer: '12', numAnswer: '12', tip: 'Add 1 to each prime exponent and multiply: (3 + 1)(2 + 1) = 4 × 3 = 12 factors!' },
  { id: 'tr_lcmgcd', deck: 'traps', prompt: 'Formula linking LCM(a,b) and GCD(a,b)?', momSay: 'What equals the LCM of a and b multiplied by the GCD of a and b?', answer: 'a × b', tip: 'For any two positive integers: LCM(a, b) × GCD(a, b) = a × b.' },

  // --- DECK 5: ALGEBRA & FACTORING PATTERNS ---
  { id: 'al_diffsq', deck: 'algebra', prompt: 'Factor: a² − b²', momSay: 'How does a squared minus b squared factor?', answer: '(a − b)(a + b)', tip: 'GMAT\'s #1 favorite identity! Anytime you see two squares subtracted, factor immediately.' },
  { id: 'al_sumtrap', deck: 'algebra', prompt: 'Expand (a + b)² — what is the trap?', momSay: 'What does a plus b, all squared, expand to?', answer: 'a² + 2ab + b² (don\'t forget 2ab!)', tip: '(a + b)² = a² + b² ONLY when a = 0 or b = 0!' },
  { id: 'al_exp1', deck: 'algebra', prompt: 'Simplify: 2¹⁰ − 2⁹', momSay: 'Simplify 2 to the 10th minus 2 to the 9th.', answer: '2⁹ (which is 512)', tip: 'Factor out the smaller power: 2⁹(2¹ − 1) = 2⁹ × 1 = 2⁹!' },
  { id: 'al_exp2', deck: 'algebra', prompt: 'Simplify: 2¹⁰ + 2¹⁰', momSay: 'Simplify 2 to the 10th plus 2 to the 10th.', answer: '2¹¹', tip: 'Two copies of 2¹⁰ = 2 × 2¹⁰ = 2¹¹ (NOT 2²⁰ and NOT 4¹⁰!).' },
  { id: 'al_exp3', deck: 'algebra', prompt: 'Simplify: 3⁷ + 3⁷ + 3⁷', momSay: 'Simplify 3 to the 7th added together three times.', answer: '3⁸', tip: 'Three copies of 3⁷ = 3 × 3⁷ = 3⁸.' },
  { id: 'al_exp4', deck: 'algebra', prompt: 'Simplify: 5⁸ − 5⁷', momSay: 'Simplify 5 to the 8th minus 5 to the 7th.', answer: '4 × 5⁷', tip: 'Factor out 5⁷: 5⁷(5 − 1) = 4 × 5⁷.' },
  { id: 'al_sqrtx2', deck: 'algebra', prompt: 'What does √(x²) simplify to?', momSay: 'What does the square root of x squared equal?', answer: '|x| (absolute value of x)', tip: 'Trap! √ symbol ALWAYS outputs ≥ 0. If x = −5, √((−5)²) = √25 = +5 = |x|.' },
  { id: 'al_absdist', deck: 'algebra', prompt: 'Solve fast: |x − 4| = 7', momSay: 'What values of x solve absolute value of x minus 4 equals 7?', answer: '11 or −3', tip: 'Read |x − 4| = 7 as "distance from 4 is 7": 4 + 7 = 11 and 4 − 7 = −3.' },
  { id: 'al_vieta', deck: 'algebra', prompt: 'For x² + bx + c = 0, quick Sum & Product of roots?', momSay: 'In x squared plus b x plus c equals zero, what are the sum and product of the two roots?', answer: 'Sum = −b · Product = c', tip: 'Saves full factoring! e.g. x² − 9x + 14 = 0 → sum of roots is +9, product is 14.' },
  { id: 'al_ineqflip', deck: 'algebra', prompt: 'Can you multiply an inequality by x?', momSay: 'Why can you not cross-multiply an inequality by variable x without knowing its sign?', answer: 'Only if you know x\'s sign! (x < 0 flips < to >)', tip: 'In Data Sufficiency, never cross-multiply by an unknown variable unless you know it\'s positive or negative.' },
  { id: 'al_x2y2', deck: 'algebra', prompt: 'If x² = y², does x = y?', momSay: 'If x squared equals y squared, what are the two possibilities?', answer: 'x = y OR x = −y (|x| = |y|)', tip: 'Classic Data Sufficiency trap! Even exponents hide negative signs.' },
  { id: 'al_minus2', deck: 'algebra', prompt: 'Expand (a − b)²', momSay: 'What does a minus b, all squared, expand to?', answer: 'a² − 2ab + b² (note +b²!)', tip: 'Last term is ALWAYS +b² because (−b)(−b) = +b².' },
  { id: 'al_harm', deck: 'algebra', prompt: 'Simplify 1 / (1/a + 1/b)', momSay: 'What does 1 divided by the sum of 1 over a plus 1 over b simplify to?', answer: '(a × b) / (a + b)', tip: 'Add fractions on bottom ((a+b)/ab) and flip → ab/(a+b) (the exact Combined Work formula!).' },

  // --- DECK 6: WORD PROBLEMS, RATES, SETS & STATS SHORTCUTS ---
  { id: 'ws_workform', deck: 'wordstats', prompt: '2-Worker Combined Time shortcut (times A and B)?', momSay: 'If worker 1 takes A hours and worker 2 takes B hours, how long together?', answer: '(A × B) / (A + B)', tip: 'Product over Sum! Example: 6 hrs & 3 hrs → (6×3)/(6+3) = 18/9 = 2 hrs in 2 seconds.' },
  { id: 'ws_avgspeed', deck: 'wordstats', prompt: 'Same-distance round-trip speeds a & b → Average Speed?', momSay: 'You go there at speed a and return the same distance at speed b. What is the average speed?', answer: '2ab / (a + b)', tip: 'Never (a+b)/2! Average speed is ALWAYS closer to the slower speed (you spend more time going slow).' },
  { id: 'ws_incl', deck: 'wordstats', prompt: 'Count of integers from 14 to 53 INCLUSIVE?', momSay: 'How many integers are from 14 to 53 inclusive?', answer: '40', numAnswer: '40', tip: 'Inclusive = Last − First + 1 ("add 1 before you\'re done!"): 53 − 14 + 1 = 40.' },
  { id: 'ws_multcnt', deck: 'wordstats', prompt: 'How many multiples of 4 from 12 to 60 inclusive?', momSay: 'How many multiples of 4 are between 12 and 60 inclusive?', answer: '13', numAnswer: '13', tip: '((Last − First) ÷ Step) + 1 = ((60 − 12) ÷ 4) + 1 = 12 + 1 = 13.' },
  { id: 'ws_sum100', deck: 'wordstats', prompt: 'Sum of integers 1 to 100?', momSay: 'What is the sum of all integers from 1 to 100?', answer: '5,050', numAnswer: '5050', tip: 'n(n + 1)/2 = 100 × 101 / 2 = 50 × 101 = 5,050 (1 to 10 = 55; 1 to 20 = 210).' },
  { id: 'ws_sum20', deck: 'wordstats', prompt: 'Sum of integers 1 to 20?', momSay: 'What is the sum of all integers from 1 to 20?', answer: '210', numAnswer: '210', tip: '20 × 21 / 2 = 10 × 21 = 210.' },
  { id: 'ws_evenset', deck: 'wordstats', prompt: 'In ANY evenly spaced set, Mean equals…?', momSay: 'In any evenly spaced list of numbers, what shortcut gives both the Mean and the Median?', answer: 'Median = (First + Last) / 2', tip: 'Zero summing needed! And Total Sum = ((First + Last) / 2) × Count.' },
  { id: 'ws_sd_add', deck: 'wordstats', prompt: 'Add +15 to every number in a list → Standard Deviation?', momSay: 'If you add 15 to every number in a dataset, what happens to the standard deviation?', answer: 'Unchanged! (0% change)', tip: 'Shifting every point together doesn\'t change the spread between them!' },
  { id: 'ws_sd_mul', deck: 'wordstats', prompt: 'Multiply every number in a list by −3 → Standard Deviation?', momSay: 'If you multiply every number in a dataset by negative 3, what happens to the standard deviation?', answer: 'Multiplies by 3 (always ≥ 0)', tip: 'Scaling by k multiplies SD by |k| (SD can never be negative!).' },
  { id: 'ws_5c2', deck: 'wordstats', prompt: '5 choose 2 (pairs from 5 people)?', momSay: 'What is 5 choose 2 — how many pairs from 5 items?', answer: '10', numAnswer: '10', tip: 'n(n − 1)/2 → 5 × 4 / 2 = 10.' },
  { id: 'ws_6c2', deck: 'wordstats', prompt: '6 choose 2 (pairs from 6 people)?', momSay: 'What is 6 choose 2?', answer: '15', numAnswer: '15', tip: '6 × 5 / 2 = 15.' },
  { id: 'ws_8c2', deck: 'wordstats', prompt: '8 choose 2 (handshakes among 8 people)?', momSay: 'What is 8 choose 2?', answer: '28', numAnswer: '28', tip: '8 × 7 / 2 = 28.' },
  { id: 'ws_10c2', deck: 'wordstats', prompt: '10 choose 2 (handshakes among 10 people)?', momSay: 'What is 10 choose 2?', answer: '45', numAnswer: '45', tip: '10 × 9 / 2 = 45.' },
  { id: 'ws_atleast1', deck: 'wordstats', prompt: 'Shortcut for P(at least one success)?', momSay: 'What is the fastest formula for the probability of at least one event happening?', answer: '1 − P(none)', tip: 'Almost always 5× faster than adding separate cases!' },
  { id: 'ws_2sets', deck: 'wordstats', prompt: '2-Group Overlap Formula (Total = …)?', momSay: 'What is the 2-set overlapping groups formula?', answer: 'Group A + Group B − Both + Neither', tip: 'Subtract Both once because people in Both got counted in A and in B!' },
  { id: 'ws_excl', deck: 'wordstats', prompt: 'Count of integers STRICTLY BETWEEN 10 and 20?', momSay: 'How many integers are strictly between 10 and 20, not including 10 or 20?', answer: '9', numAnswer: '9', tip: 'Exclusive ("between") = Last − First − 1: 20 − 10 − 1 = 9.' },
  { id: 'ws_4c2', deck: 'wordstats', prompt: '4 choose 2 (pairs from 4 items)?', momSay: 'What is 4 choose 2?', answer: '6', numAnswer: '6', tip: '4 × 3 / 2 = 6.' },
  { id: 'ws_7c2', deck: 'wordstats', prompt: '7 choose 2 (pairs from 7 items)?', momSay: 'What is 7 choose 2?', answer: '21', numAnswer: '21', tip: '7 × 6 / 2 = 21.' },
  { id: 'ws_circ', deck: 'wordstats', prompt: 'Ways to seat 5 people around a circular table?', momSay: 'How many distinct ways can 5 people sit around a circular table?', answer: '24 (which is (5 − 1)! = 4!)', numAnswer: '24', tip: 'Circle arrangements of n items = (n − 1)! → (5 − 1)! = 4! = 24.' },
  { id: 'ws_seesaw', deck: 'wordstats', prompt: 'Mix 10% and 40% solutions to get 30% → Ratio of 10% to 40%?', momSay: 'You mix a 10 percent solution and a 40 percent solution to get 30 percent. What is the ratio of the 10 percent to the 40 percent?', answer: '1 : 2', tip: 'Weighted Average Seesaw! Distances to 30 are 20 (from 10) and 10 (from 40). Flip distances → 10 : 20 = 1 : 2 (more of the 40%, since 30% is closer to 40%).' }
];

// ============================================================================
// 2. SMART LIVE RANDOM GENERATORS (Fresh Numbers + Custom Coach Tip Every Time)
// ============================================================================
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

window.LIVE_GENERATORS = {
  arithmetic: [
    // 1. Fast rounding addition (e.g. 164 + 79)
    () => {
      const a = randInt(45, 240);
      const tens = randInt(3, 9) * 10;
      const offset = pick([1, 2, 3]);
      const b = tens - offset;
      const ans = a + b;
      return {
        id: 'live_add_' + Date.now() + Math.random(),
        deck: 'arithmetic',
        isLive: true,
        prompt: `${a} + ${b} = ?`,
        momSay: `What is ${a} plus ${b}?`,
        answer: String(ans),
        numAnswer: String(ans),
        tip: `Round ${b} up to ${tens}: ${a} + ${tens} = ${a + tens}, then subtract ${offset} → ${ans}.`
      };
    },
    // 2. Fast rounding subtraction (e.g. 164 − 78)
    () => {
      const tens = randInt(3, 9) * 10;
      const offset = pick([1, 2, 3]);
      const b = tens - offset;
      const a = b + randInt(28, 165);
      const ans = a - b;
      return {
        id: 'live_sub_' + Date.now() + Math.random(),
        deck: 'arithmetic',
        isLive: true,
        prompt: `${a} − ${b} = ?`,
        momSay: `What is ${a} minus ${b}?`,
        answer: String(ans),
        numAnswer: String(ans),
        tip: `Subtract ${tens} instead of ${b}: ${a} − ${tens} = ${a - tens}, then add back ${offset} → ${ans}.`
      };
    },
    // 3. Extended multiplication 12..19 × 3..9
    () => {
      const a = randInt(12, 19);
      const b = randInt(4, 9);
      const ans = a * b;
      const u = a - 10;
      return {
        id: 'live_tbl_' + Date.now() + Math.random(),
        deck: 'arithmetic',
        isLive: true,
        prompt: `${a} × ${b} = ?`,
        momSay: `What is ${a} times ${b}?`,
        answer: String(ans),
        numAnswer: String(ans),
        tip: `Split left-to-right: (10 × ${b} = ${10 * b}) + (${u} × ${b} = ${u * b}) = ${ans}.`
      };
    },
    // 4. Multiply by 25
    () => {
      const q = randInt(4, 24);
      const rem = pick([0, 0, 2]);
      const n = q * 4 + rem;
      const ans = n * 25;
      return {
        id: 'live_x25_' + Date.now() + Math.random(),
        deck: 'arithmetic',
        isLive: true,
        prompt: `${n} × 25 = ?`,
        momSay: `What is ${n} times 25?`,
        answer: ans.toLocaleString(),
        numAnswer: String(ans),
        tip: `25 = 100 ÷ 4! Divide ${n} by 4 (${n / 4}), then multiply by 100 → ${ans.toLocaleString()}.`
      };
    },
    // 5. Multiply by 5 or Divide by 5
    () => {
      if (Math.random() < 0.5) {
        const n = randInt(14, 96);
        const ans = n * 5;
        return {
          id: 'live_x5_' + Date.now() + Math.random(),
          deck: 'arithmetic',
          isLive: true,
          prompt: `${n} × 5 = ?`,
          momSay: `What is ${n} times 5?`,
          answer: String(ans),
          numAnswer: String(ans),
          tip: `Never multiply by 5 — take half of ${n} (${n / 2}), then × 10 → ${ans}!`
        };
      } else {
        const n = randInt(13, 85) * 5;
        // actually make non-trivial ÷ 5 or clean integer ÷ 5 like 340 ÷ 5 or 235 ÷ 5
        const ans = n / 5;
        return {
          id: 'live_d5_' + Date.now() + Math.random(),
          deck: 'arithmetic',
          isLive: true,
          prompt: `${n} ÷ 5 = ?`,
          momSay: `What is ${n} divided by 5?`,
          answer: String(ans),
          numAnswer: String(ans),
          tip: `Divide by 5 = double it, then drop a zero! (${n} × 2 = ${n * 2} → ÷ 10 = ${ans}).`
        };
      }
    },
    // 6. Multiply by 11 (2-digit trick)
    () => {
      const d1 = randInt(2, 8);
      const d2 = randInt(1, 9);
      const n = d1 * 10 + d2;
      const ans = n * 11;
      const sum = d1 + d2;
      const tipText = sum < 10
        ? `×11 trick: outer digits ${d1} and ${d2}, put ${d1}+${d2}=${sum} in the middle → ${ans}!`
        : `×11 trick: ${d1} and ${d2} outside, middle ${d1}+${d2}=${sum} (keep ${sum % 10}, carry 1 to ${d1} → ${d1 + 1}) → ${ans}!`;
      return {
        id: 'live_x11_' + Date.now() + Math.random(),
        deck: 'arithmetic',
        isLive: true,
        prompt: `${n} × 11 = ?`,
        momSay: `What is ${n} times 11?`,
        answer: String(ans),
        numAnswer: String(ans),
        tip: tipText
      };
    },
    // 7. Doubling & Halving (e.g. 16 × 35 = 8 × 70 = 560)
    () => {
      const a = pick([12, 14, 16, 18, 24, 28]);
      const b = pick([15, 35, 45]);
      const ans = a * b;
      return {
        id: 'live_dh_' + Date.now() + Math.random(),
        deck: 'arithmetic',
        isLive: true,
        prompt: `${a} × ${b} = ?`,
        momSay: `What is ${a} times ${b}?`,
        answer: ans.toLocaleString(),
        numAnswer: String(ans),
        tip: `Halve & Double! Half of ${a} is ${a / 2}, double ${b} is ${b * 2} → ${a / 2} × ${b * 2} = ${ans}.`
      };
    },
    // 8. Multiply by 125
    () => {
      const k = randInt(2, 12);
      const n = k * 8;
      const ans = n * 125;
      return {
        id: 'live_x125_' + Date.now() + Math.random(),
        deck: 'arithmetic',
        isLive: true,
        prompt: `${n} × 125 = ?`,
        momSay: `What is ${n} times 125?`,
        answer: ans.toLocaleString(),
        numAnswer: String(ans),
        tip: `125 = 1,000 ÷ 8! Divide ${n} by 8 (${k}), then × 1,000 → ${ans.toLocaleString()}.`
      };
    }
  ],

  fdp: [
    // 1. 15% of even number
    () => {
      const n = pick([60, 80, 120, 140, 160, 180, 220, 240, 260, 320, 360, 420]);
      const p10 = n / 10;
      const p5 = p10 / 2;
      const ans = p10 + p5;
      return {
        id: 'live_p15_' + Date.now() + Math.random(),
        deck: 'fdp',
        isLive: true,
        prompt: `15% of ${n} = ?`,
        momSay: `What is 15 percent of ${n}?`,
        answer: String(ans),
        numAnswer: String(ans),
        tip: `10% is ${p10}, half of that (5%) is ${p5} → ${p10} + ${p5} = ${ans}.`
      };
    },
    // 2. Percent Flip Trick (X% of 25 or 50 or 75)
    () => {
      const base = pick([25, 25, 50]);
      const x = base === 25 ? randInt(3, 19) * 4 : randInt(7, 45) * 2;
      const ans = (x * base) / 100;
      const frac = base === 25 ? '1/4' : '1/2';
      return {
        id: 'live_pflip_' + Date.now() + Math.random(),
        deck: 'fdp',
        isLive: true,
        prompt: `${x}% of ${base} = ?`,
        momSay: `What is ${x} percent of ${base}?`,
        answer: String(ans),
        numAnswer: String(ans),
        tip: `Flip Trick! ${x}% of ${base} = ${base}% of ${x} (${frac} of ${x}) = ${ans}!`
      };
    },
    // 3. Fraction-Percent Snap (12.5%, 37.5%, 62.5% of 8k)
    () => {
      const item = pick([
        { pct: '12.5%', num: 1, den: 8 },
        { pct: '37.5%', num: 3, den: 8 },
        { pct: '62.5%', num: 5, den: 8 },
        { pct: '87.5%', num: 7, den: 8 }
      ]);
      const k = randInt(3, 12);
      const n = k * 8;
      const ans = k * item.num;
      return {
        id: 'live_pf8_' + Date.now() + Math.random(),
        deck: 'fdp',
        isLive: true,
        prompt: `${item.pct} of ${n} = ?`,
        momSay: `What is ${item.pct} of ${n}?`,
        answer: String(ans),
        numAnswer: String(ans),
        tip: `Spot the eighth! ${item.pct} = ${item.num}/8 → (${n} ÷ 8 = ${k}) × ${item.num} = ${ans}.`
      };
    },
    // 4. Live Divide by Clean Decimal (0.5, 0.25, 0.2, 0.125, 0.75)
    () => {
      const mode = pick([
        { dec: '0.5', frac: '1/2', mult: 2, n: randInt(13, 65) },
        { dec: '0.25', frac: '1/4', mult: 4, n: randInt(7, 32) },
        { dec: '0.2', frac: '1/5', mult: 5, n: randInt(7, 29) },
        { dec: '0.125', frac: '1/8', mult: 8, n: randInt(4, 15) },
        { dec: '0.75', frac: '3/4', mult: 4 / 3, n: randInt(3, 12) * 3 }
      ]);
      const ans = Math.round(mode.n * mode.mult);
      const tipText = mode.dec === '0.75'
        ? `0.75 = 3/4 → flip & multiply: (${mode.n} ÷ 3 = ${mode.n / 3}) × 4 = ${ans}!`
        : `${mode.dec} = ${mode.frac} → flip & multiply by ${mode.mult}: ${mode.n} × ${mode.mult} = ${ans}!`;
      return {
        id: 'live_ddec_' + Date.now() + Math.random(),
        deck: 'fdp',
        isLive: true,
        prompt: `${mode.n} ÷ ${mode.dec} = ?`,
        momSay: `What is ${mode.n} divided by ${mode.dec}?`,
        answer: String(ans),
        numAnswer: String(ans),
        tip: tipText
      };
    },
    // 5. Live Fraction Comparison (Cross-Multiply Shortcut!)
    () => {
      const pairs = [
        [[7, 12], [5, 8]],
        [[4, 9], [5, 11]],
        [[3, 7], [4, 9]],
        [[5, 12], [3, 7]],
        [[6, 11], [5, 9]],
        [[7, 15], [1, 2]],
        [[5, 8], [7, 11]],
        [[4, 7], [5, 9]],
        [[3, 8], [4, 11]],
        [[8, 13], [5, 8]]
      ];
      let [f1, f2] = pick(pairs);
      if (Math.random() < 0.5) [f1, f2] = [f2, f1];
      const left = f1[0] * f2[1];
      const right = f2[0] * f1[1];
      const winner = left > right ? `${f1[0]}/${f1[1]}` : `${f2[0]}/${f2[1]}`;
      return {
        id: 'live_fcmp_' + Date.now() + Math.random(),
        deck: 'fdp',
        isLive: true,
        prompt: `Bigger fraction: ${f1[0]}/${f1[1]} or ${f2[0]}/${f2[1]}?`,
        momSay: `Which fraction is larger: ${f1[0]} over ${f1[1]}, or ${f2[0]} over ${f2[1]}?`,
        answer: winner,
        tip: `Cross-multiply upward! Left: ${f1[0]} × ${f2[1]} = ${left} vs Right: ${f2[0]} × ${f1[1]} = ${right} → ${winner} is bigger!`
      };
    },
    // 6. Live DI "X is what % of Y?" Snap
    () => {
      const bench = pick([
        { num: 1, den: 4, pct: '25' },
        { num: 3, den: 4, pct: '75' },
        { num: 1, den: 5, pct: '20' },
        { num: 2, den: 5, pct: '40' },
        { num: 3, den: 5, pct: '60' },
        { num: 4, den: 5, pct: '80' },
        { num: 1, den: 8, pct: '12.5' },
        { num: 3, den: 8, pct: '37.5' },
        { num: 5, den: 8, pct: '62.5' },
        { num: 7, den: 8, pct: '87.5' }
      ]);
      const k = randInt(3, 14);
      const part = bench.num * k;
      const whole = bench.den * k;
      return {
        id: 'live_di_pctof_' + Date.now() + Math.random(),
        deck: 'fdp',
        isLive: true,
        prompt: `${part} is what % of ${whole}?`,
        momSay: `${part} is what percent of ${whole}?`,
        answer: `${bench.pct}%`,
        numAnswer: bench.pct,
        unit: '%',
        tip: `Simplify ${part}/${whole} by dividing both by ${k} → ${bench.num}/${bench.den} = ${bench.pct}%!`
      };
    },
    // 7. Live Fast Percent Change (Old → New)
    () => {
      const spec = pick([
        { num: 1, den: 4, pct: 25 },
        { num: 1, den: 5, pct: 20 },
        { num: 2, den: 5, pct: 40 },
        { num: 3, den: 5, pct: 60 },
        { num: 1, den: 2, pct: 50 },
        { num: 3, den: 4, pct: 75 },
        { num: 1, den: 8, pct: 12.5 }
      ]);
      const up = Math.random() < 0.6;
      const k = randInt(4, 24);
      const oldVal = spec.den * k;
      const delta = spec.num * k;
      const newVal = up ? oldVal + delta : oldVal - delta;
      const signed = up ? spec.pct : -spec.pct;
      return {
        id: 'live_pctchg_' + Date.now() + Math.random(),
        deck: 'fdp',
        isLive: true,
        prompt: `% change: ${oldVal} → ${newVal} = ?`,
        momSay: `A number changes from ${oldVal} to ${newVal}. What is the percent change?`,
        answer: `${up ? '+' : '−'}${spec.pct}%`,
        numAnswer: String(signed),
        unit: '%',
        tip: `Change ÷ Original = ${up ? '+' : '−'}${delta} ÷ ${oldVal} = ${up ? '+' : '−'}${spec.num}/${spec.den} = ${up ? '+' : '−'}${spec.pct}%!`
      };
    },
    // 8. Live Weighted Average Seesaw
    () => {
      const cfg = pick([
        { a: 10, b: 40, r1: 1, r2: 2 },
        { a: 10, b: 40, r1: 2, r2: 1 },
        { a: 20, b: 50, r1: 1, r2: 2 },
        { a: 20, b: 60, r1: 1, r2: 3 },
        { a: 20, b: 60, r1: 3, r2: 1 },
        { a: 10, b: 50, r1: 1, r2: 3 },
        { a: 15, b: 45, r1: 2, r2: 1 },
        { a: 30, b: 70, r1: 3, r2: 1 }
      ]);
      const ans = (cfg.a * cfg.r1 + cfg.b * cfg.r2) / (cfg.r1 + cfg.r2);
      return {
        id: 'live_seesaw_' + Date.now() + Math.random(),
        deck: 'fdp',
        isLive: true,
        prompt: `Mix ${cfg.a}% & ${cfg.b}% in ratio ${cfg.r1}:${cfg.r2} → Final %?`,
        momSay: `Mix a ${cfg.a} percent solution and a ${cfg.b} percent solution in ratio ${cfg.r1} to ${cfg.r2}. What is the final percent?`,
        answer: `${ans}%`,
        numAnswer: String(ans),
        unit: '%',
        tip: `Gap is ${cfg.b - cfg.a} split into ${cfg.r1 + cfg.r2} steps (${(cfg.b - cfg.a) / (cfg.r1 + cfg.r2)} each). Closer to the heavier weight → ${ans}%!`
      };
    }
  ],

  powers: [
    // 1. Live Units Digit of Fresh Big Powers
    () => {
      const base = pick([2, 3, 7, 8, 4, 9]);
      const cycles = {
        2: [2, 4, 8, 6],
        3: [3, 9, 7, 1],
        7: [7, 9, 3, 1],
        8: [8, 4, 2, 6],
        4: [4, 6],
        9: [9, 1]
      };
      const exp = randInt(21, 95);
      const cyc = cycles[base];
      const rem = exp % cyc.length;
      const idx = rem === 0 ? cyc.length - 1 : rem - 1;
      const ans = cyc[idx];
      return {
        id: 'live_unit_' + Date.now() + Math.random(),
        deck: 'powers',
        isLive: true,
        prompt: `Units digit of ${base}^${exp} = ?`,
        momSay: `What is the units digit of ${base} to the power of ${exp}?`,
        answer: String(ans),
        numAnswer: String(ans),
        tip: `${base} cycles every ${cyc.length} powers (${cyc.join(', ')}). ${exp} ÷ ${cyc.length} gives remainder ${rem || cyc.length} → ends in ${ans}!`
      };
    }
  ],

  traps: [
    // 1. Live Total Positive Factors Count from Prime Factorization
    () => {
      const a = randInt(1, 5);
      const b = randInt(1, 4);
      const useC = Math.random() < 0.5;
      const c = useC ? randInt(1, 2) : 0;
      const ans = (a + 1) * (b + 1) * (useC ? (c + 1) : 1);
      const sup = n => String(n).replace(/1/g, '¹').replace(/2/g, '²').replace(/3/g, '³').replace(/4/g, '⁴').replace(/5/g, '⁵');
      const expr = useC
        ? `2${sup(a)} × 3${sup(b)} × 5${c > 1 ? sup(c) : ''}`
        : `2${sup(a)} × 3${sup(b)}`;
      const calc = useC
        ? `(${a}+1)(${b}+1)(${c}+1) = ${a + 1} × ${b + 1} × ${c + 1} = ${ans}`
        : `(${a}+1)(${b}+1) = ${a + 1} × ${b + 1} = ${ans}`;
      return {
        id: 'live_fac_' + Date.now() + Math.random(),
        deck: 'traps',
        isLive: true,
        prompt: `Positive factors of ${expr}?`,
        momSay: `How many positive factors does 2 to the ${a}, times 3 to the ${b}${useC ? `, times 5 to the ${c}` : ''} have?`,
        answer: String(ans),
        numAnswer: String(ans),
        tip: `Add 1 to each prime exponent and multiply: ${calc}!`
      };
    }
  ],

  algebra: [
    // 1. Difference of squares mental multiplication: (m - d)(m + d)
    () => {
      const m = pick([20, 30, 40, 50, 60]);
      const d = pick([1, 2, 3]);
      const a = m - d;
      const b = m + d;
      const ans = m * m - d * d;
      return {
        id: 'live_alg_mul_' + Date.now() + Math.random(),
        deck: 'algebra',
        isLive: true,
        prompt: `${a} × ${b} = ?`,
        momSay: `What is ${a} times ${b}?`,
        answer: ans.toLocaleString(),
        numAnswer: String(ans),
        tip: `Both are ${d} away from ${m}! (${m} − ${d})(${m} + ${d}) = ${m}² − ${d}² = ${m * m} − ${d * d} = ${ans}.`
      };
    },
    // 2. Subtracting close squares: a² − b²
    () => {
      const b = pick([19, 24, 29, 34, 48, 49, 74]);
      const diff = pick([1, 2]);
      const a = b + diff;
      const sum = a + b;
      const ans = diff * sum;
      return {
        id: 'live_alg_sq_' + Date.now() + Math.random(),
        deck: 'algebra',
        isLive: true,
        prompt: `${a}² − ${b}² = ?`,
        momSay: `What is ${a} squared minus ${b} squared?`,
        answer: String(ans),
        numAnswer: String(ans),
        tip: `Never square them! a² − b² = (${a} − ${b})(${a} + ${b}) = ${diff} × ${sum} = ${ans}.`
      };
    },
    // 3. Live Mental Quadratics (Factor-Pair Spotting!)
    () => {
      let r1 = randInt(2, 9);
      let r2 = randInt(2, 9);
      while (r1 === r2) r2 = randInt(2, 9);
      const lo = Math.min(r1, r2);
      const hi = Math.max(r1, r2);
      const sum = lo + hi;
      const prod = lo * hi;
      const askLarger = Math.random() < 0.5;
      const ans = askLarger ? hi : lo;
      const word = askLarger ? 'Larger' : 'Smaller';
      return {
        id: 'live_quad_' + Date.now() + Math.random(),
        deck: 'algebra',
        isLive: true,
        prompt: `${word} root: x² − ${sum}x + ${prod} = 0`,
        momSay: `What is the ${word.toLowerCase()} root of x squared minus ${sum} x plus ${prod} equals zero?`,
        answer: String(ans),
        numAnswer: String(ans),
        tip: `Two numbers that add to ${sum} and multiply to ${prod}: (x − ${lo})(x − ${hi}) = 0 → roots are ${lo} and ${hi}!`
      };
    },
    // 4. Live Mental Linear & LCM Fraction Equations
    () => {
      if (Math.random() < 0.5) {
        const a = randInt(3, 9);
        const x = randInt(4, 14);
        const b = randInt(5, 19);
        const sub = Math.random() < 0.5;
        const rhs = sub ? a * x - b : a * x + b;
        return {
          id: 'live_lin_' + Date.now() + Math.random(),
          deck: 'algebra',
          isLive: true,
          prompt: `Solve for x: ${a}x ${sub ? '−' : '+'} ${b} = ${rhs}`,
          momSay: `Solve for x: ${a} x ${sub ? 'minus' : 'plus'} ${b} equals ${rhs}.`,
          answer: String(x),
          numAnswer: String(x),
          tip: `${sub ? `Add ${b}` : `Subtract ${b}`} → ${a}x = ${a * x}, divide by ${a} → x = ${x}!`
        };
      } else {
        const cfg = pick([
          { d1: 2, d2: 3, lcm: 6, coeff: 5 },
          { d1: 3, d2: 6, lcm: 6, coeff: 3 },
          { d1: 2, d2: 4, lcm: 4, coeff: 3 },
          { d1: 4, d2: 6, lcm: 12, coeff: 5 },
          { d1: 2, d2: 6, lcm: 6, coeff: 4 }
        ]);
        const k = randInt(2, 6);
        const x = cfg.lcm * k;
        const rhs = cfg.coeff * k;
        return {
          id: 'live_lcm_' + Date.now() + Math.random(),
          deck: 'algebra',
          isLive: true,
          prompt: `Solve: x/${cfg.d1} + x/${cfg.d2} = ${rhs}`,
          momSay: `Solve for x: x over ${cfg.d1} plus x over ${cfg.d2} equals ${rhs}.`,
          answer: String(x),
          numAnswer: String(x),
          tip: `Multiply everything by LCM (${cfg.lcm}): ${cfg.coeff}x = ${rhs * cfg.lcm} → x = ${x}!`
        };
      }
    }
  ],

  wordstats: [
    // 1. Live Combined Work (clean integer hours)
    () => {
      const pair = pick([
        [6, 3], [12, 4], [12, 6], [10, 15], [20, 5], [15, 30], [8, 8], [6, 6], [20, 30]
      ]);
      const [a, b] = pair;
      const ans = (a * b) / (a + b);
      return {
        id: 'live_ws_work_' + Date.now() + Math.random(),
        deck: 'wordstats',
        isLive: true,
        prompt: `Worker A: ${a}h · Worker B: ${b}h → Together?`,
        momSay: `One machine takes ${a} hours and another takes ${b} hours. How many hours working together?`,
        answer: `${ans} hrs`,
        numAnswer: String(ans),
        unit: 'hrs',
        tip: `Product ÷ Sum: (${a} × ${b}) ÷ (${a} + ${b}) = ${a * b} ÷ ${a + b} = ${ans} hours.`
      };
    },
    // 2. Live Round-Trip Average Speed (clean integer speed)
    () => {
      const pair = pick([
        [60, 40], [30, 60], [20, 30], [40, 120], [15, 30], [60, 120]
      ]);
      const [a, b] = pair;
      const ans = (2 * a * b) / (a + b);
      return {
        id: 'live_ws_spd_' + Date.now() + Math.random(),
        deck: 'wordstats',
        isLive: true,
        prompt: `Go at ${a} mph, return at ${b} mph → Avg Speed?`,
        momSay: `You drive there at ${a} miles per hour and return the same route at ${b}. What is the average speed?`,
        answer: `${ans} mph`,
        numAnswer: String(ans),
        unit: 'mph',
        tip: `2ab ÷ (a + b) = (2 × ${a} × ${b}) ÷ ${a + b} = ${2 * a * b} ÷ ${a + b} = ${ans} mph (NOT ${(a + b) / 2}!).`
      };
    },
    // 3. Live Ratio-to-Total Snap
    () => {
      const [r1, r2] = pick([[2, 3], [3, 5], [2, 7], [4, 5], [3, 7], [5, 7], [3, 4], [5, 6]]);
      const sum = r1 + r2;
      const mult = randInt(3, 12);
      const total = sum * mult;
      const askFirst = Math.random() < 0.5;
      const targetPart = askFirst ? r1 : r2;
      const label = askFirst ? 'A' : 'B';
      const ans = targetPart * mult;
      return {
        id: 'live_ws_rat_' + Date.now() + Math.random(),
        deck: 'wordstats',
        isLive: true,
        prompt: `Ratio A : B = ${r1} : ${r2}, Total = ${total} → ${label}?`,
        momSay: `The ratio of A to B is ${r1} to ${r2}, and the total is ${total}. What is ${label}?`,
        answer: String(ans),
        numAnswer: String(ans),
        tip: `Total parts = ${r1} + ${r2} = ${sum}. One part = ${total} ÷ ${sum} = ${mult} → ${label} = ${targetPart} × ${mult} = ${ans}!`
      };
    },
    // 4. Live Inclusive Integer & Multiples Counting Trap
    () => {
      if (Math.random() < 0.5) {
        const a = randInt(11, 35);
        const b = a + randInt(18, 55);
        const ans = b - a + 1;
        return {
          id: 'live_incl_' + Date.now() + Math.random(),
          deck: 'wordstats',
          isLive: true,
          prompt: `Integers from ${a} to ${b} inclusive?`,
          momSay: `How many integers are there from ${a} to ${b} inclusive?`,
          answer: String(ans),
          numAnswer: String(ans),
          tip: `Last − First + 1 ("add 1 before you're done!"): ${b} − ${a} + 1 = ${ans}.`
        };
      } else {
        const step = pick([3, 4, 5, 6, 7]);
        const k1 = randInt(2, 6);
        const k2 = k1 + randInt(6, 15);
        const first = step * k1;
        const last = step * k2;
        const ans = k2 - k1 + 1;
        return {
          id: 'live_mult_' + Date.now() + Math.random(),
          deck: 'wordstats',
          isLive: true,
          prompt: `Multiples of ${step} from ${first} to ${last} inclusive?`,
          momSay: `How many multiples of ${step} are from ${first} to ${last} inclusive?`,
          answer: String(ans),
          numAnswer: String(ans),
          tip: `((Last − First) ÷ ${step}) + 1 = (${last - first} ÷ ${step}) + 1 = ${k2 - k1} + 1 = ${ans}!`
        };
      }
    }
  ]
};

// ============================================================================
// 3. STUDY & CRAM MINI-TABLES (20 Bite-Sized Tables across 3 Progressive Levels)
// ============================================================================
window.STUDY_PACKS = [
  // LEVEL 1: RAW INSTANT BASICS (Pure Muscle Memory)
  {
    id: 'p_addsub', level: 1, deck: 'arithmetic', emoji: '➕',
    title: 'Quick Add & Subtract Bonds', sub: '7+8, 9+7, 15−8, 17−9',
    cardIds: ['bs_a1','bs_a2','bs_a3','bs_a4','bs_a5','bs_a6','bs_s1','bs_s2','bs_s3','bs_s4','bs_s5','bs_s6']
  },
  {
    id: 'p_mul25', level: 1, deck: 'arithmetic', emoji: '✖️',
    title: 'Core Times: 3×, 4×, 5×', sub: '3×7 to 5×12',
    cardIds: ['bs_m37','bs_m38','bs_m39','bs_m46','bs_m47','bs_m48','bs_m49','bs_m57','bs_m58','bs_m59','bs_m412','bs_m512']
  },
  {
    id: 'p_mul69', level: 1, deck: 'arithmetic', emoji: '🔥',
    title: 'Sticky Times: 6×, 7×, 8×, 9×', sub: '6×7, 7×8, 8×9, 7×12, 8×12',
    cardIds: ['bs_m66','bs_m67','bs_m68','bs_m69','bs_m77','bs_m78','bs_m79','bs_m88','bs_m89','bs_m99','bs_m712','bs_m812']
  },
  {
    id: 'p_mul1115', level: 1, deck: 'arithmetic', emoji: '⚡',
    title: 'Extended Times: 12× to 16×', sub: '12×9, 13×7, 14×7, 15×8',
    cardIds: ['bs_e126','bs_e129','bs_e134','bs_e136','bs_e137','bs_e144','bs_e146','bs_e147','bs_e154','bs_e156','bs_e158','bs_e165']
  },
  {
    id: 'p_divcore', level: 1, deck: 'arithmetic', emoji: '➗',
    title: 'Instant Clean Divisions', sub: '42÷7, 56÷7, 72÷8, 84÷7, 91÷7',
    cardIds: ['bs_d42','bs_d48','bs_d54','bs_d56','bs_d63','bs_d72','bs_d84','bs_d96','bs_d108','bs_d91','bs_d78','bs_d846']
  },

  // LEVEL 2: MUST-KNOW NUMBER TABLES (GMAT Core Facts)
  {
    id: 'p_sq112', level: 2, deck: 'powers', emoji: '🚀',
    title: 'Squares 3² to 12²', sub: '9 up to 144',
    cardIds: ['pw_sq3','pw_sq4','pw_sq5','pw_sq6','pw_sq7','pw_sq8','pw_sq9','pw_sq10','pw_sq11','pw_sq12']
  },
  {
    id: 'p_sq1325', level: 2, deck: 'powers', emoji: '🚀',
    title: 'Squares 13²–25² & Ends-in-5', sub: '169 to 625 + 35², 45², 65²',
    cardIds: ['pw_sq13','pw_sq14','pw_sq15','pw_sq16','pw_sq17','pw_sq18','pw_sq19','pw_sq20','pw_sq21','pw_sq22','pw_sq23','pw_sq24','pw_sq25','pw_sq35','pw_sq45','pw_sq65']
  },
  {
    id: 'p_roots', level: 2, deck: 'powers', emoji: '√',
    title: 'Square Roots & Estimates', sub: '√169–√625 + √2, √3, √5, √10',
    cardIds: ['pw_rt169','pw_rt196','pw_rt225','pw_rt256','pw_rt289','pw_rt324','pw_rt361','pw_rt441','pw_rt484','pw_rt529','pw_rt576','pw_rt625','pw_est2','pw_est3','pw_est5','pw_est6','pw_est10']
  },
  {
    id: 'p_cubes', level: 2, deck: 'powers', emoji: '🧊',
    title: 'Cubes & Cube Roots (3³–9³)', sub: '27 to 729 both ways',
    cardIds: ['pw_cb3','pw_cb4','pw_cb5','pw_cb6','pw_cb7','pw_cb8','pw_cb9','pw_cbrt125','pw_cbrt216','pw_cbrt343','pw_cbrt512','pw_cbrt729']
  },
  {
    id: 'p_pow_fwd', level: 2, deck: 'powers', emoji: '🔋',
    title: 'Powers of 2, 3, 4 & 5', sub: '2⁴–2¹⁰, 3⁴–3⁶, 4⁴, 4⁵, 5⁴',
    cardIds: ['pw_2_4','pw_2_5','pw_2_6','pw_2_7','pw_2_8','pw_2_9','pw_2_10','pw_3_4','pw_3_5','pw_3_6','pw_4_4','pw_4_5','pw_5_4']
  },
  {
    id: 'p_pow_back', level: 2, deck: 'powers', emoji: '🔄',
    title: 'Backwards Base-Spotting', sub: '256=2^?, 243=3^?, 512=2^?, 343=7^?',
    cardIds: ['pw_b64','pw_b128','pw_b256','pw_b512','pw_b1024','pw_b81','pw_b243','pw_b729','pw_b125','pw_b625','pw_b343']
  },
  {
    id: 'p_dec_pow', level: 2, deck: 'powers', emoji: '🔬',
    title: 'Decimal Squares & Roots', sub: '(0.2)², (0.3)³, √0.04, √0.0009',
    cardIds: ['pw_dec02sq','pw_dec03sq','pw_dec005sq','pw_dec02cb','pw_dec03cb','pw_drt004','pw_drt009','pw_drt0009','pw_drt0016']
  },
  {
    id: 'p_fdp_core', level: 2, deck: 'fdp', emoji: '🥧',
    title: 'Thirds, Fifths & >100% Fractions', sub: '3/2, 5/4, 7/4, 4/3, 1/3..4/5',
    cardIds: ['fdp_3_2','fdp_5_4','fdp_7_4','fdp_4_3','fdp_1_3','fdp_2_3','fdp_1_5','fdp_2_5','fdp_3_5','fdp_4_5','fdp_r125','fdp_r175','fdp_r133']
  },
  {
    id: 'p_fdp_869', level: 2, deck: 'fdp', emoji: '🥧',
    title: 'Eighths, Sixths & Ninths %', sub: '1/8–7/8, 1/6, 5/6, 1/9, 4/9',
    cardIds: ['fdp_1_8','fdp_3_8','fdp_5_8','fdp_7_8','fdp_1_6','fdp_5_6','fdp_1_9','fdp_4_9','fdp_r375','fdp_r625','fdp_r875','fdp_r833']
  },
  {
    id: 'p_fdp_adv', level: 2, deck: 'fdp', emoji: '🥧',
    title: 'Sevenths, 11ths, 12ths & Small Units', sub: '1/7..3/7, 1/11..3/11, 1/12..1/50',
    cardIds: ['fdp_1_7','fdp_2_7','fdp_3_7','fdp_1_11','fdp_2_11','fdp_3_11','fdp_1_12','fdp_5_12','fdp_1_15','fdp_1_16','fdp_1_20','fdp_1_25','fdp_1_40','fdp_1_50','fdp_r1818']
  },
  {
    id: 'p_primes', level: 2, deck: 'traps', emoji: '🎯',
    title: 'Fake Primes & Factorials', sub: '51, 57, 91, 119, 143 + 0! to 7!',
    cardIds: ['tr_51','tr_57','tr_69','tr_87','tr_91','tr_111','tr_119','tr_133','tr_143','tr_161','tr_221','tr_89','tr_f0','tr_f3','tr_f4','tr_f5','tr_f6','tr_f7']
  },

  // LEVEL 3: GMAT SHORTCUTS, RULES & FORMULAS
  {
    id: 'p_frac_exp', level: 3, deck: 'powers', emoji: '⚡',
    title: 'Fractional, Negative & Units-Digit Exponents', sub: '27^(2/3), (1/2)⁻³, units of 7⁴³',
    cardIds: ['pw_f27_23','pw_f16_34','pw_f8_23','pw_f64_23','pw_n_half3','pw_n_23sq','pw_n_8_23','pw_n_9_half','pw_zero','pw_neg','pw_tower','pw_unit7','pw_unit3','pw_unit9','pw_unit_cyc']
  },
  {
    id: 'p_pct_tricks', level: 3, deck: 'fdp', emoji: '💥',
    title: 'Percent Traps, Zero-Shifts & Rule of 72', sub: '+20%/−20%, ÷0.25, 0.0004×50k',
    cardIds: ['fdp_up20dn20','fdp_up25rev','fdp_dn20rev','fdp_up50rev','fdp_up10up20','fdp_up10dn10','fdp_moretrap','fdp_sci1','fdp_sci2','fdp_div025','fdp_div075','fdp_rule72'],
    liveDecks: ['arithmetic', 'fdp']
  },
  {
    id: 'p_traps_rules', level: 3, deck: 'traps', emoji: '🧠',
    title: 'Divisibility, Trailing Zeros & Number Rules', sub: '25!, odd factors, x² < x, ÷11',
    cardIds: ['tr_pcount','tr_p1','tr_zero_even','tr_z25','tr_z100','tr_div39','tr_div48','tr_div11','tr_term','tr_oddfac','tr_3consec','tr_xsqx','tr_numfac','tr_lcmgcd']
  },
  {
    id: 'p_algebra', level: 3, deck: 'algebra', emoji: '🧩',
    title: 'Algebra & Exponent Factoring', sub: 'a²−b², 2¹⁰−2⁹, |x−4|=7, Vieta',
    cardIds: ['al_diffsq','al_sumtrap','al_minus2','al_exp1','al_exp2','al_exp3','al_exp4','al_sqrtx2','al_absdist','al_vieta','al_ineqflip','al_x2y2','al_harm'],
    liveDecks: ['algebra']
  },
  {
    id: 'p_wordstats', level: 3, deck: 'wordstats', emoji: '📊',
    title: 'Work, Speed, Sets, Stats & Combos', sub: 'ab/(a+b), SD rules, nC2, seesaw',
    cardIds: ['ws_workform','ws_avgspeed','ws_incl','ws_excl','ws_multcnt','ws_sum20','ws_sum100','ws_evenset','ws_sd_add','ws_sd_mul','ws_4c2','ws_5c2','ws_6c2','ws_7c2','ws_8c2','ws_10c2','ws_circ','ws_atleast1','ws_2sets','ws_seesaw'],
    liveDecks: ['wordstats']
  }
];
