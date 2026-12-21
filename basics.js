// GMAT SNAP — Pure Basics Trainer (Topic Tile Picker + Fill Sheet + Clear All + Time Attack + Beat the Bomb)
// Zero GMAT jargon: pure instant numbers for Solo & 1-Tap Rapid-Fire 2-Player Coach play.

(function () {
  const BASICS_KEY = 'gmat_snap_basics_v1';

  const isWide = () => typeof window.matchMedia === 'function' && window.matchMedia('(min-width: 900px)').matches;

  function loadBasicsState() {
    const def = {
      topic: 'mul',
      selectedTiles: ['mul_7', 'mul_13'],
      playerMode: isWide() ? 'solo' : 'coach', // 'solo' | 'coach'
      gameMode: 'clear',                        // 'fill' | 'clear' | 'time' | 'bomb'
      fillOrder: 'ordered',                     // 'ordered' | 'shuffled'
      timeSec: 60,                              // 30 | 60 | 120 | 180
      doneTiles: [],                            // tile IDs cleared cleanly
      bestClear: {},                            // { key: sec }
      bestSheet: {},                            // { key: sec }
      bestTime: {},                             // { secDuration: count }
      bestBomb: 0
    };
    try {
      const raw = localStorage.getItem(BASICS_KEY);
      if (!raw) return def;
      const p = JSON.parse(raw);
      return Object.assign(def, p, {
        selectedTiles: Array.isArray(p.selectedTiles) && p.selectedTiles.length ? p.selectedTiles : def.selectedTiles,
        doneTiles: Array.isArray(p.doneTiles) ? p.doneTiles : [],
        bestClear: p.bestClear || {},
        bestSheet: p.bestSheet || {},
        bestTime: p.bestTime || {}
      });
    } catch (e) {
      return def;
    }
  }

  let bState = loadBasicsState();
  function saveBState() {
    try { localStorage.setItem(BASICS_KEY, JSON.stringify(bState)); } catch (e) {}
  }

  // ==========================================================================
  // PURE NUMBER TILE CATALOG (6 Topics — Every Table 2×–20×, Squares, Cubes, Div, +/−, %)
  // ==========================================================================
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];

  const TOPICS = [
    { id: 'mul',     name: 'Times 2–20',     emoji: '✖️', color: '#FDE047', soft: '#FEF9C3' },
    { id: 'sq',      name: 'Squares & √',    emoji: '🚀', color: '#7DD3FC', soft: '#E0F2FE' },
    { id: 'cb',      name: 'Cubes & Pow',    emoji: '🧊', color: '#C4B5FD', soft: '#EDE9FE' },
    { id: 'div',     name: 'Division',       emoji: '➗', color: '#FDBA74', soft: '#FFEDD5' },
    { id: 'add',     name: 'Add & Sub',      emoji: '➕', color: '#FEF08A', soft: '#FEFCE8' },
    { id: 'frac',    name: 'Fractions %',    emoji: '🥧', color: '#6EE7B7', soft: '#D1FAE5' },
    { id: 'fracops', name: 'Fraction Ops',   emoji: '🍕', color: '#FDBA74', soft: '#FFEDD5' },
    { id: 'traps',   name: 'Legal or Trap?', emoji: '🚨', color: '#FDA4AF', soft: '#FFE4E6' }
  ];

  const TILES = [];
  const tileById = {};

  function addTile(tile) {
    TILES.push(tile);
    tileById[tile.id] = tile;
  }

  // 1. MULTIPLICATION: Individual tables 2× through 20× (skipping trivial 10×)
  for (let n = 2; n <= 20; n++) {
    if (n === 10) continue;
    const maxM = n <= 12 ? 12 : 9;
    const facts = [];
    for (let m = 2; m <= maxM; m++) {
      if (m === 10) continue;
      facts.push({
        q: `${n} × ${m}`,
        say: `${n} times ${m}`,
        a: String(n * m),
        num: String(n * m)
      });
    }
    addTile({ id: `mul_${n}`, topic: 'mul', label: `${n}×`, title: `${n}× Table`, facts });
  }

  // 2. SQUARES (1²–25²) & SQUARE ROOTS
  function buildSqRange(id, label, title, lo, hi) {
    const facts = [];
    for (let n = lo; n <= hi; n++) {
      facts.push({ q: `${n}²`, say: `${n} squared`, a: String(n * n), num: String(n * n) });
    }
    addTile({ id, topic: 'sq', label, title, facts });
  }
  buildSqRange('sq_1_10',  '1²–10²',  'Squares 1² to 10²',  1, 10);
  buildSqRange('sq_11_15', '11²–15²', 'Squares 11² to 15²', 11, 15);
  buildSqRange('sq_16_20', '16²–20²', 'Squares 16² to 20²', 16, 20);
  buildSqRange('sq_21_25', '21²–25²', 'Squares 21² to 25²', 21, 25);

  function buildRtRange(id, label, title, lo, hi) {
    const facts = [];
    for (let n = lo; n <= hi; n++) {
      facts.push({ q: `√${n * n}`, say: `Square root of ${n * n}`, a: String(n), num: String(n) });
    }
    addTile({ id, topic: 'sq', label, title, facts });
  }
  buildRtRange('rt_2_10',  '√4–√100',   'Square Roots 2 to 10',  2, 10);
  buildRtRange('rt_11_20', '√121–√400', 'Square Roots 11 to 20', 11, 20);

  // 3. CUBES (1³–10³), CUBE ROOTS & POWERS OF 2, 3, 5
  const cb15 = [], cb610 = [], cbrtFacts = [];
  for (let n = 1; n <= 5; n++) cb15.push({ q: `${n}³`, say: `${n} cubed`, a: String(n ** 3), num: String(n ** 3) });
  for (let n = 6; n <= 10; n++) cb610.push({ q: `${n}³`, say: `${n} cubed`, a: String(n ** 3), num: String(n ** 3) });
  for (let n = 2; n <= 10; n++) cbrtFacts.push({ q: `∛${n ** 3}`, say: `Cube root of ${n ** 3}`, a: String(n), num: String(n) });
  addTile({ id: 'cb_1_5',  topic: 'cb', label: '1³–5³',      title: 'Cubes 1³ to 5³',   facts: cb15 });
  addTile({ id: 'cb_6_10', topic: 'cb', label: '6³–10³',     title: 'Cubes 6³ to 10³',  facts: cb610 });
  addTile({ id: 'cbrt',    topic: 'cb', label: '∛8–∛1000',   title: 'Cube Roots 2–10',  facts: cbrtFacts });

  const supMap = n => String(n).replace(/0/g,'⁰').replace(/1/g,'¹').replace(/2/g,'²').replace(/3/g,'³').replace(/4/g,'⁴').replace(/5/g,'⁵').replace(/6/g,'⁶').replace(/7/g,'⁷').replace(/8/g,'⁸').replace(/9/g,'⁹');
  const pow2 = [], pow3 = [], pow5 = [];
  for (let e = 1; e <= 10; e++) pow2.push({ q: `2${supMap(e)}`, say: `2 to the ${e}`, a: String(2 ** e), num: String(2 ** e) });
  for (let e = 1; e <= 6; e++)  pow3.push({ q: `3${supMap(e)}`, say: `3 to the ${e}`, a: String(3 ** e), num: String(3 ** e) });
  for (let e = 1; e <= 4; e++)  pow5.push({ q: `5${supMap(e)}`, say: `5 to the ${e}`, a: String(5 ** e), num: String(5 ** e) });
  addTile({ id: 'pow_2', topic: 'cb', label: 'Powers of 2', title: 'Powers of 2 (2¹–2¹⁰)', facts: pow2 });
  addTile({ id: 'pow_3', topic: 'cb', label: 'Powers of 3', title: 'Powers of 3 (3¹–3⁶)',  facts: pow3 });
  addTile({ id: 'pow_5', topic: 'cb', label: 'Powers of 5', title: 'Powers of 5 (5¹–5⁴)',  facts: pow5 });

  // 4. CLEAN DIVISION (exact reverse of multiplication tables)
  function buildDivTile(id, label, title, divisors, qMin, qMax) {
    const facts = [];
    divisors.forEach(d => {
      for (let q = qMin; q <= qMax; q++) {
        if (q === 10) continue;
        facts.push({ q: `${d * q} ÷ ${d}`, say: `${d * q} divided by ${d}`, a: String(q), num: String(q) });
      }
    });
    const liveGen = () => {
      const d = pick(divisors);
      let q = randInt(qMin, qMax);
      if (q === 10) q = 9;
      return { q: `${d * q} ÷ ${d}`, say: `${d * q} divided by ${d}`, a: String(q), num: String(q) };
    };
    addTile({ id, topic: 'div', label, title, facts: facts.slice(0, 14), liveGen });
  }
  buildDivTile('div_2_5',   '÷2 to ÷5',   'Clean Division ÷2 to ÷5',   [2, 3, 4, 5], 3, 12);
  buildDivTile('div_6_7',   '÷6 & ÷7',    'Clean Division ÷6 & ÷7',    [6, 7], 3, 12);
  buildDivTile('div_8_9',   '÷8 & ÷9',    'Clean Division ÷8 & ÷9',    [8, 9], 3, 12);
  buildDivTile('div_11_15', '÷11 to ÷15', 'Clean Division ÷11 to ÷15', [11, 12, 13, 14, 15], 2, 9);
  buildDivTile('div_16_20', '÷16 to ÷20', 'Clean Division ÷16 to ÷20', [16, 17, 18, 19, 20], 2, 8);

  // 5. ADD & SUBTRACT (fixed bonds + infinite fresh live pairs!)
  addTile({
    id: 'add_20', topic: 'add', label: 'Under 20', title: 'Quick Bonds Under 20',
    facts: [
      { q: '7 + 8', say: '7 plus 8', a: '15', num: '15' },
      { q: '8 + 9', say: '8 plus 9', a: '17', num: '17' },
      { q: '6 + 7', say: '6 plus 7', a: '13', num: '13' },
      { q: '9 + 6', say: '9 plus 6', a: '15', num: '15' },
      { q: '8 + 6', say: '8 plus 6', a: '14', num: '14' },
      { q: '7 + 9', say: '7 plus 9', a: '16', num: '16' },
      { q: '15 − 8', say: '15 minus 8', a: '7', num: '7' },
      { q: '17 − 9', say: '17 minus 9', a: '8', num: '8' },
      { q: '14 − 6', say: '14 minus 6', a: '8', num: '8' },
      { q: '16 − 7', say: '16 minus 7', a: '9', num: '9' },
      { q: '13 − 5', say: '13 minus 5', a: '8', num: '8' },
      { q: '15 − 7', say: '15 minus 7', a: '8', num: '8' }
    ],
    liveGen: () => {
      if (Math.random() < 0.5) {
        const a = randInt(5, 9), b = randInt(5, 9);
        return { q: `${a} + ${b}`, say: `${a} plus ${b}`, a: String(a + b), num: String(a + b) };
      } else {
        const b = randInt(5, 9), ans = randInt(4, 9), a = b + ans;
        return { q: `${a} − ${b}`, say: `${a} minus ${b}`, a: String(ans), num: String(ans) };
      }
    }
  });

  addTile({
    id: 'add_2d_easy', topic: 'add', label: '2-Digit Easy', title: '2-Digit Clean (+ / −)',
    isLiveOnly: true,
    liveGen: () => {
      if (Math.random() < 0.5) {
        const a1 = randInt(2, 6), a2 = randInt(1, 4), b1 = randInt(1, 3), b2 = randInt(1, 9 - a2);
        const a = a1 * 10 + a2, b = b1 * 10 + b2;
        return { q: `${a} + ${b}`, say: `${a} plus ${b}`, a: String(a + b), num: String(a + b) };
      } else {
        const a1 = randInt(4, 9), a2 = randInt(5, 9), b1 = randInt(1, a1 - 1), b2 = randInt(1, a2 - 1);
        const a = a1 * 10 + a2, b = b1 * 10 + b2;
        return { q: `${a} − ${b}`, say: `${a} minus ${b}`, a: String(a - b), num: String(a - b) };
      }
    }
  });

  addTile({
    id: 'add_2d_carry', topic: 'add', label: '2-Digit Carry', title: '2-Digit Carry & Borrow',
    isLiveOnly: true,
    liveGen: () => {
      if (Math.random() < 0.5) {
        const a1 = randInt(2, 7), a2 = randInt(5, 9), b1 = randInt(1, 6), b2 = randInt(11 - a2, 9);
        const a = a1 * 10 + a2, b = b1 * 10 + b2;
        return { q: `${a} + ${b}`, say: `${a} plus ${b}`, a: String(a + b), num: String(a + b) };
      } else {
        const a1 = randInt(4, 9), a2 = randInt(1, 5), b1 = randInt(1, a1 - 2), b2 = randInt(a2 + 2, 9);
        const a = a1 * 10 + a2, b = b1 * 10 + b2;
        return { q: `${a} − ${b}`, say: `${a} minus ${b}`, a: String(a - b), num: String(a - b) };
      }
    }
  });

  addTile({
    id: 'add_100', topic: 'add', label: '100 − N', title: 'Complements to 100',
    isLiveOnly: true,
    liveGen: () => {
      const n = randInt(12, 88);
      return { q: `100 − ${n}`, say: `100 minus ${n}`, a: String(100 - n), num: String(100 - n) };
    }
  });

  // 6. CORE FRACTIONS ↔ PERCENTS
  addTile({
    id: 'fr_35', topic: 'frac', label: 'Thirds & Fifths', title: 'Thirds, Fifths & >100%',
    facts: [
      { q: '1/3 as %', say: '1 over 3 as a percent', a: '33.3%', num: '33.3', alt: ['33.33'], unit: '%' },
      { q: '2/3 as %', say: '2 over 3 as a percent', a: '66.7%', num: '66.7', alt: ['66.67'], unit: '%' },
      { q: '4/3 as %', say: '4 over 3 as a percent', a: '133.3%', num: '133.3', alt: ['133.33'], unit: '%' },
      { q: '1/5 as %', say: '1 over 5 as a percent', a: '20%', num: '20', unit: '%' },
      { q: '2/5 as %', say: '2 over 5 as a percent', a: '40%', num: '40', unit: '%' },
      { q: '3/5 as %', say: '3 over 5 as a percent', a: '60%', num: '60', unit: '%' },
      { q: '4/5 as %', say: '4 over 5 as a percent', a: '80%', num: '80', unit: '%' },
      { q: '3/2 as %', say: '3 over 2 as a percent', a: '150%', num: '150', unit: '%' },
      { q: '5/4 as %', say: '5 over 4 as a percent', a: '125%', num: '125', unit: '%' },
      { q: '7/4 as %', say: '7 over 4 as a percent', a: '175%', num: '175', unit: '%' }
    ]
  });

  addTile({
    id: 'fr_8', topic: 'frac', label: 'Eighths', title: 'All Eighths (1/8 to 7/8)',
    facts: [
      { q: '1/8 as %', say: '1 over 8 as a percent', a: '12.5%', num: '12.5', unit: '%' },
      { q: '3/8 as %', say: '3 over 8 as a percent', a: '37.5%', num: '37.5', unit: '%' },
      { q: '5/8 as %', say: '5 over 8 as a percent', a: '62.5%', num: '62.5', unit: '%' },
      { q: '7/8 as %', say: '7 over 8 as a percent', a: '87.5%', num: '87.5', unit: '%' },
      { q: '1/16 as %', say: '1 over 16 as a percent', a: '6.25%', num: '6.25', unit: '%' }
    ]
  });

  addTile({
    id: 'fr_69', topic: 'frac', label: 'Sixths, 9ths & Units', title: 'Sixths, Ninths & Small Units',
    facts: [
      { q: '1/6 as %', say: '1 over 6 as a percent', a: '16.7%', num: '16.7', alt: ['16.67'], unit: '%' },
      { q: '5/6 as %', say: '5 over 6 as a percent', a: '83.3%', num: '83.3', alt: ['83.33'], unit: '%' },
      { q: '1/9 as %', say: '1 over 9 as a percent', a: '11.1%', num: '11.1', alt: ['11.11'], unit: '%' },
      { q: '4/9 as %', say: '4 over 9 as a percent', a: '44.4%', num: '44.4', alt: ['44.44'], unit: '%' },
      { q: '1/12 as %', say: '1 over 12 as a percent', a: '8.3%', num: '8.3', alt: ['8.33'], unit: '%' },
      { q: '1/20 as %', say: '1 over 20 as a percent', a: '5%', num: '5', unit: '%' },
      { q: '1/25 as %', say: '1 over 25 as a percent', a: '4%', num: '4', unit: '%' },
      { q: '1/50 as %', say: '1 over 50 as a percent', a: '2%', num: '2', unit: '%' }
    ]
  });

  // 7. FRACTION OPS (Live auto-generated +, −, ×, ÷, and Bow-Tie Compare!)
  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { const t = a % b; a = b; b = t; }
    return a || 1;
  }
  function reduceFrac(n, d) {
    const g = gcd(n, d);
    const rn = n / g, rd = d / g;
    return rd === 1 ? String(rn) : `${rn}/${rd}`;
  }
  function pickProperFrac(denoms) {
    const d = pick(denoms);
    const cands = [];
    for (let n = 1; n < d; n++) {
      if (gcd(n, d) === 1) cands.push(n);
    }
    return [pick(cands), d];
  }

  addTile({
    id: 'fop_add', topic: 'fracops', label: 'Add (+)',
    liveGen: () => {
      const [n1, d1] = pickProperFrac([2, 3, 4, 5, 6, 8]);
      let [n2, d2] = pickProperFrac([2, 3, 4, 5, 6, 8]);
      while (d1 === d2) [n2, d2] = pickProperFrac([2, 3, 4, 5, 6, 8]);
      const rawN = n1 * d2 + n2 * d1, rawD = d1 * d2;
      const ans = reduceFrac(rawN, rawD);
      const rawStr = `${rawN}/${rawD}`;
      return {
        q: `${n1}/${d1} + ${n2}/${d2}`,
        say: `${n1} over ${d1} plus ${n2} over ${d2}`,
        a: ans,
        num: ans,
        alt: rawStr !== ans ? [rawStr] : [],
        why: `Bow-tie: (${n1}×${d2} + ${n2}×${d1}) / (${d1}×${d2}) = ${rawN}/${rawD}${rawStr !== ans ? ` = ${ans}` : ''}`
      };
    }
  });

  addTile({
    id: 'fop_sub', topic: 'fracops', label: 'Subtract (−)',
    liveGen: () => {
      let [n1, d1] = pickProperFrac([2, 3, 4, 5, 6, 8]);
      let [n2, d2] = pickProperFrac([2, 3, 4, 5, 6, 8]);
      while (d1 === d2 || n1 * d2 === n2 * d1) [n2, d2] = pickProperFrac([2, 3, 4, 5, 6, 8]);
      if (n1 * d2 < n2 * d1) { [n1, d1, n2, d2] = [n2, d2, n1, d1]; }
      const rawN = n1 * d2 - n2 * d1, rawD = d1 * d2;
      const ans = reduceFrac(rawN, rawD);
      const rawStr = `${rawN}/${rawD}`;
      return {
        q: `${n1}/${d1} − ${n2}/${d2}`,
        say: `${n1} over ${d1} minus ${n2} over ${d2}`,
        a: ans,
        num: ans,
        alt: rawStr !== ans ? [rawStr] : [],
        why: `Bow-tie: (${n1}×${d2} − ${n2}×${d1}) / (${d1}×${d2}) = ${rawN}/${rawD}${rawStr !== ans ? ` = ${ans}` : ''}`
      };
    }
  });

  addTile({
    id: 'fop_mul', topic: 'fracops', label: 'Multiply (×)',
    liveGen: () => {
      const [n1, d1] = pickProperFrac([2, 3, 4, 5, 6, 8, 9, 10]);
      const [n2, d2] = pickProperFrac([2, 3, 4, 5, 6, 8, 9, 10]);
      const rawN = n1 * n2, rawD = d1 * d2;
      const ans = reduceFrac(rawN, rawD);
      const rawStr = `${rawN}/${rawD}`;
      return {
        q: `${n1}/${d1} × ${n2}/${d2}`,
        say: `${n1} over ${d1} times ${n2} over ${d2}`,
        a: ans,
        num: ans,
        alt: rawStr !== ans ? [rawStr] : [],
        why: `Multiply straight across & reduce: (${n1}×${n2})/(${d1}×${d2}) = ${rawN}/${rawD}${rawStr !== ans ? ` = ${ans}` : ''}`
      };
    }
  });

  addTile({
    id: 'fop_div', topic: 'fracops', label: 'Divide (÷)',
    liveGen: () => {
      const [n1, d1] = pickProperFrac([2, 3, 4, 5, 6, 7, 8, 9]);
      const [n2, d2] = pickProperFrac([2, 3, 4, 5, 6, 7, 8, 9]);
      const rawN = n1 * d2, rawD = d1 * n2;
      const ans = reduceFrac(rawN, rawD);
      const rawStr = `${rawN}/${rawD}`;
      return {
        q: `${n1}/${d1} ÷ ${n2}/${d2}`,
        say: `${n1} over ${d1} divided by ${n2} over ${d2}`,
        a: ans,
        num: ans,
        alt: rawStr !== ans ? [rawStr] : [],
        why: `Keep-Change-Flip: ${n1}/${d1} × ${d2}/${n2} = ${rawN}/${rawD}${rawStr !== ans ? ` = ${ans}` : ''}`
      };
    }
  });

  addTile({
    id: 'fop_cmp', topic: 'fracops', label: 'Compare (Bow-Tie)',
    liveGen: () => {
      const denoms = [3, 4, 5, 6, 7, 8, 9, 11, 12];
      const [n1, d1] = pickProperFrac(denoms);
      let [n2, d2] = pickProperFrac(denoms);
      let guard = 0;
      while ((d1 === d2 || n1 * d2 === n2 * d1 || Math.abs(n1 / d1 - n2 / d2) > 0.25) && guard++ < 25) {
        [n2, d2] = pickProperFrac(denoms);
      }
      if (n1 * d2 === n2 * d1) { [n2, d2] = [1, 2]; if (n1 * 2 === d1) [n2, d2] = [2, 3]; }
      const leftStr = `${n1}/${d1}`, rightStr = `${n2}/${d2}`;
      const leftWins = n1 * d2 > n2 * d1;
      const ans = leftWins ? leftStr : rightStr;
      return {
        q: `Bigger?  ${leftStr}  vs  ${rightStr}`,
        say: `Which is bigger: ${n1} over ${d1}, or ${n2} over ${d2}?`,
        a: ans,
        num: ans,
        choices: [leftStr, rightStr],
        correctIdx: leftWins ? 0 : 1,
        why: `Bow-tie: ${n1}×${d2} = ${n1 * d2} vs ${n2}×${d1} = ${n2 * d1} → ${ans} is bigger!`
      };
    }
  });

  // 8. LEGAL OR TRAP? (36 Classic GMAT Focus Mechanical Traps — 1-Tap True/False!)
  function mkTrap(q, isLegal, why) {
    return {
      q,
      say: q,
      a: isLegal ? '✅ Legal' : '❌ Trap!',
      num: isLegal ? '1' : '0',
      choices: ['✅ Legal', '❌ Trap!'],
      correctIdx: isLegal ? 0 : 1,
      why
    };
  }

  addTile({
    id: 'trap_fa', topic: 'traps', label: 'Fractions & Algebra',
    facts: [
      mkTrap('(a + b) / c  =  a/c + b/c', true, 'Splitting the NUMERATOR is always legal!'),
      mkTrap('c / (a + b)  =  c/a + c/b', false, 'TRAP! You can NEVER split a denominator.'),
      mkTrap('(a + b)²  =  a² + b²', false, 'TRAP! Missing +2ab → (a + b)² = a² + 2ab + b².'),
      mkTrap('(a − b)²  =  a² − 2ab + b²', true, 'Legal! Last term is always +b².'),
      mkTrap('a² + b²  =  (a + b)(a − b)', false, 'TRAP! Only a² − b² factors; a² + b² does NOT factor.'),
      mkTrap('(a − b) / (b − a)  =  −1', true, 'Legal (for a ≠ b)! Factor out −1 from numerator.'),
      mkTrap('−(a − b)  =  b − a', true, 'Legal! Distributing the negative flips both signs.'),
      mkTrap('If x(x + 5) = 0, divide by x → x = −5 only', false, 'TRAP! Dividing by x deletes the valid x = 0 solution!'),
      mkTrap('a / (b/c)  =  (a × c) / b', true, 'Legal! Dividing by b/c is multiplying by its flip c/b.')
    ]
  });

  addTile({
    id: 'trap_er', topic: 'traps', label: 'Exponents & Roots',
    facts: [
      mkTrap('−2⁴  =  +16', false, 'TRAP! No parentheses → −(2⁴) = −16! Only (−2)⁴ = +16.'),
      mkTrap('(−2)⁴  =  +16', true, 'Legal! Even power on negative inside parentheses is positive.'),
      mkTrap('x³ · x⁴  =  x¹²', false, 'TRAP! Same base multiply → ADD powers: x⁷.'),
      mkTrap('(x³)⁴  =  x¹²', true, 'Legal! Power to a power → MULTIPLY exponents.'),
      mkTrap('2¹⁰ + 2¹⁰  =  2²⁰', false, 'TRAP! Two copies of 2¹⁰ = 2 × 2¹⁰ = 2¹¹.'),
      mkTrap('2⁻³  =  −8', false, 'TRAP! Negative exponent flips (reciprocal): 2⁻³ = 1/8.'),
      mkTrap('√(9 + 16)  =  3 + 4  =  7', false, 'TRAP! NEVER split a root across + or −! √25 = 5.'),
      mkTrap('√(x²)  =  x  (for all real x)', false, 'TRAP! √(x²) = |x| — if x = −5, √25 = +5, not −5!'),
      mkTrap('√0.0004  =  0.02', true, 'Legal! √ cuts decimal places in half (4 places → 2 places).'),
      mkTrap('√54 / √6  =  3', true, 'Legal! You CAN combine roots under division: √(54/6) = √9 = 3.')
    ]
  });

  addTile({
    id: 'trap_ni', topic: 'traps', label: 'Numbers & Ineq',
    facts: [
      mkTrap('1 is a prime number', false, 'TRAP! 1 is NOT prime. Smallest prime is 2.'),
      mkTrap('0 is an even integer', true, 'Legal! 0 = 2 × 0, so 0 is even (and neither + nor −).'),
      mkTrap('5 / 0  =  0', false, 'TRAP! Dividing by 0 is UNDEFINED (0/5 = 0).'),
      mkTrap('Even ÷ Even is always Even (when integer)', false, 'TRAP! 6 ÷ 2 = 3 (odd), while 8 ÷ 2 = 4 (even).'),
      mkTrap('If 0 < x < 1, then x² < x < √x', true, 'Legal! Example x = 1/4: 1/16 < 1/4 < 1/2.'),
      mkTrap('If x² = 9, then x must be 3', false, 'TRAP! x can be +3 OR −3.'),
      mkTrap('Multiply an inequality by −2 → flip < to >', true, 'Legal! Multiplying or dividing by a negative flips the sign.'),
      mkTrap('If x/y > 1, then x > y (always)', false, 'TRAP! Only if y > 0! If y < 0, multiplying by y flips it to x < y.'),
      mkTrap('|a + b|  =  |a| + |b|  (always)', false, 'TRAP! Only when a & b have the SAME sign (or one is 0).')
    ]
  });

  addTile({
    id: 'trap_ps', topic: 'traps', label: 'Percents & Stats',
    facts: [
      mkTrap('+25% then −25% brings you back to start', false, 'TRAP! 100 → 125 → 93.75. Undo +25% with −20%!'),
      mkTrap('Increasing by 150% means multiplying by 1.5', false, 'TRAP! +150% = 1 + 1.5 = ×2.5 (×1.5 is +50%!).'),
      mkTrap('Ratio 2 : 3 means 2/3 of the total', false, 'TRAP! Total parts = 2 + 3 = 5, so it is 2/5 of the total.'),
      mkTrap('Adding +10 to every number increases Standard Deviation', false, 'TRAP! Shifting every number equally leaves SD unchanged.'),
      mkTrap('Multiplying every number by −3 multiplies SD by +3', true, 'Legal! SD scales by |k| and is never negative.'),
      mkTrap('Round-trip avg speed for 40 & 60 mph is 50 mph', false, 'TRAP! 2ab/(a+b) = 4800/100 = 48 mph (closer to slower speed).'),
      mkTrap('Integers from 10 to 20 INCLUSIVE = 10 integers', false, 'TRAP! Inclusive = Last − First + 1 = 20 − 10 + 1 = 11.'),
      mkTrap('3/12 terminates as a decimal', true, 'Legal! Reduce first: 3/12 = 1/4 (denom has only 2s → 0.25).')
    ]
  });

  const topicMap = {};
  TOPICS.forEach(t => { topicMap[t.id] = t; });

  function getSelectionFacts(tileIds, countForLive = 12) {
    const out = [];
    tileIds.forEach(id => {
      const t = tileById[id];
      if (!t) return;
      if (t.facts && t.facts.length) {
        t.facts.forEach(f => out.push(Object.assign({ tileId: id, topic: t.topic }, f)));
      } else if (t.liveGen) {
        const seen = new Set();
        for (let i = 0; i < countForLive; i++) {
          let f = t.liveGen();
          let guard = 0;
          while (seen.has(f.q) && guard++ < 15) f = t.liveGen();
          seen.add(f.q);
          out.push(Object.assign({ tileId: id, topic: t.topic }, f));
        }
      }
    });
    return out;
  }

  function drawInfiniteFact(tileIds, lastQ) {
    const tId = pick(tileIds);
    const t = tileById[tId] || TILES[0];
    if (t.liveGen) {
      let f = t.liveGen();
      if (f.q === lastQ) f = t.liveGen();
      return Object.assign({ tileId: t.id, topic: t.topic }, f);
    }
    const pool = t.facts.length > 1 ? t.facts.filter(f => f.q !== lastQ) : t.facts;
    const f = pick(pool);
    return Object.assign({ tileId: t.id, topic: t.topic }, f);
  }

  // Tiny sound helper reusing global WebAudio cleanly
  let bAudio = null;
  function bBeep(freq, dur = 0.055, type = 'triangle', vol = 0.08, delay = 0) {
    try {
      const mainState = JSON.parse(localStorage.getItem('gmat_snap_state_v1') || '{}');
      if (mainState.muted) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!bAudio) bAudio = new AC();
      if (bAudio.state === 'suspended') bAudio.resume();
      const t0 = bAudio.currentTime + delay;
      const o = bAudio.createOscillator(), g = bAudio.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(vol, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      o.connect(g); g.connect(bAudio.destination);
      o.start(t0); o.stop(t0 + dur);
    } catch (e) {}
  }

  const BSFX = {
    tap: () => bBeep(520, 0.04),
    ok: () => { bBeep(660, 0.07, 'triangle', 0.09, 0); bBeep(880, 0.11, 'triangle', 0.1, 0.05); },
    miss: () => { bBeep(280, 0.1, 'sawtooth', 0.05, 0); bBeep(210, 0.14, 'sawtooth', 0.05, 0.06); },
    win: () => [523, 659, 784, 1046].forEach((f, i) => bBeep(f, 0.15, 'triangle', 0.1, i * 0.075))
  };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // ==========================================================================
  // RENDER BASICS HUB (PREVIEW A: TOPIC TABS + INSTANT TILE MATRIX + 4 MODES)
  // ==========================================================================
  function renderBasicsHub() {
    const hub = document.getElementById('panel-basics-hub');
    if (!hub) return;

    // Ensure selectedTiles only has valid IDs
    bState.selectedTiles = bState.selectedTiles.filter(id => Boolean(tileById[id]));
    if (bState.selectedTiles.length === 0) bState.selectedTiles = ['mul_7'];

    const curTopic = topicMap[bState.topic] || TOPICS[0];
    const topicTiles = TILES.filter(t => t.topic === curTopic.id);
    const totalDone = bState.doneTiles.filter(id => Boolean(tileById[id])).length;

    const selFactsCount = bState.selectedTiles.reduce((sum, id) => {
      const t = tileById[id];
      return sum + (t.facts ? t.facts.length : 12);
    }, 0);

    const selLabels = bState.selectedTiles.map(id => tileById[id].label);
    const selSummary = selLabels.length <= 4
      ? selLabels.join(' · ')
      : `${selLabels.slice(0, 3).join(' · ')} +${selLabels.length - 3} more`;

    const selKey = [...bState.selectedTiles].sort().join(',');
    const bestClearSec = bState.bestClear[selKey];
    const bestSheetSec = bState.bestSheet[selKey];
    const bestTimeScore = bState.bestTime[bState.timeSec] || 0;

    // Preview table facts when 1–2 fixed tiles selected (for desktop reference peek)
    const previewFacts = bState.selectedTiles.length <= 2
      ? getSelectionFacts(bState.selectedTiles, 8).slice(0, 14)
      : [];

    hub.innerHTML = `
      <!-- LEFT PANEL: TOPIC TABS + INSTANT TILE PICKER -->
      <div class="basics-picker-card">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;">
          <div>
            <div style="font-size:15px; font-weight:900;">Pick Exact Tables to Memorize</div>
            <div style="font-size:11.5px; font-weight:700; color:var(--muted);">Tap 1 tile to focus, or tap several across topics to mix</div>
          </div>
          <span class="ink-pill mono" style="background:var(--c-fdp-soft);">✅ ${totalDone}/${TILES.length}</span>
        </div>

        <!-- 6 Topic Pills -->
        <div class="basics-topic-bar">
          ${TOPICS.map(t => {
            const active = t.id === curTopic.id;
            const countInTopic = bState.selectedTiles.filter(id => tileById[id]?.topic === t.id).length;
            return `<button class="basics-topic-pill ${active ? 'active' : ''}" data-topic="${t.id}" style="background:${active ? 'var(--ink)' : t.soft}; color:${active ? 'var(--paper)' : 'var(--ink)'};">
              ${t.emoji} ${esc(t.name)}${countInTopic > 0 ? ` <span class="mono" style="opacity:0.8;">(${countInTopic})</span>` : ''}
            </button>`;
          }).join('')}
        </div>

        <!-- Tile Grid -->
        <div class="basics-tiles-grid ${curTopic.id === 'mul' ? 'tiles-mul' : 'tiles-wide'}">
          ${topicTiles.map(t => {
            const on = bState.selectedTiles.includes(t.id);
            const done = bState.doneTiles.includes(t.id);
            return `<button class="basics-tile ${on ? 'selected' : ''}" data-tile="${t.id}" style="background:${on ? curTopic.color : '#FFFFFF'};">
              <span class="basics-tile-label">${esc(t.label)}</span>
              ${done ? `<span class="basics-tile-done" title="Completed">✅</span>` : (on ? `<span class="basics-tile-check">✓</span>` : '')}
            </button>`;
          }).join('')}
        </div>

        <!-- Selected Summary Bar -->
        <div class="basics-sel-bar">
          <div style="min-width:0;">
            <div style="font-size:11px; font-weight:900; text-transform:uppercase; color:var(--muted);">
              Selected (${bState.selectedTiles.length} tile${bState.selectedTiles.length === 1 ? '' : 's'} · ${selFactsCount} items)
            </div>
            <div style="font-size:12.5px; font-weight:900; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
              ${esc(selSummary)}
            </div>
          </div>
          <div style="display:flex; gap:8px; flex-shrink:0;">
            <button id="b-btn-peek" class="ink-btn-sm" style="padding:6px 10px; background:var(--white); font-size:11.5px;">👀 Reference</button>
            <button id="b-btn-clear" class="mini-link" style="font-size:11.5px;">Reset</button>
          </div>
        </div>
      </div>

      <!-- RIGHT PANEL: 4 FUN MODES + LIVE LAUNCH -->
      <div class="basics-launch-card">
        <div>
          <div class="desktop-panel-heading">Basics Drill Setup</div>

          <!-- Players Toggle -->
          <div class="mode-switch" style="margin-bottom:12px;">
            <button id="b-mode-solo" class="mode-tab ${bState.playerMode === 'solo' ? 'active-solo' : ''}">
              <span class="mode-tab-title">⚡ Solo</span>
              <span class="mode-tab-desc">Fast type / keypad</span>
            </button>
            <button id="b-mode-coach" class="mode-tab ${bState.playerMode === 'coach' ? 'active-mom' : ''}">
              <span class="mode-tab-title">👥 1-Tap Coach</span>
              <span class="mode-tab-desc">Rapid-fire Miss / Got It</span>
            </button>
          </div>

          <!-- 4 Fun Game Modes -->
          <div class="section-head" style="margin-top:0;">
            <span class="section-label">Choose How to Play</span>
          </div>
          <div class="basics-modes-grid">
            <button class="basics-mode-btn ${bState.gameMode === 'fill' ? 'selected' : ''}" data-gm="fill">
              <span class="bm-ico">📝</span>
              <span class="bm-name">Fill Sheet</span>
              <span class="bm-sub">Type down column</span>
            </button>
            <button class="basics-mode-btn ${bState.gameMode === 'clear' ? 'selected' : ''}" data-gm="clear">
              <span class="bm-ico">✅</span>
              <span class="bm-name">Clear All</span>
              <span class="bm-sub">Until 0 misses left</span>
            </button>
            <button class="basics-mode-btn ${bState.gameMode === 'time' ? 'selected' : ''}" data-gm="time">
              <span class="bm-ico">⚡</span>
              <span class="bm-name">Time Attack</span>
              <span class="bm-sub">Smash the clock</span>
            </button>
            <button class="basics-mode-btn ${bState.gameMode === 'bomb' ? 'selected' : ''}" data-gm="bomb">
              <span class="bm-ico">💣</span>
              <span class="bm-name">Beat the Bomb</span>
              <span class="bm-sub">+2.5s per hit!</span>
            </button>
          </div>

          <!-- Mode-Specific Sub-Control -->
          <div class="slider-box" style="margin-top:10px; margin-bottom:12px;">
            ${bState.gameMode === 'fill' ? `
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
                <div>
                  <div style="font-size:12.5px; font-weight:900;">📝 Timed Sheet Race</div>
                  <div class="mono" style="font-size:11px; font-weight:800; color:var(--muted);">
                    ${bestSheetSec ? `🏆 Best: ${bestSheetSec.toFixed(1)}s` : 'Type every row straight down!'}
                  </div>
                </div>
                <div style="display:flex; gap:5px;">
                  <button id="b-fill-ord" class="pool-pill ${bState.fillOrder === 'ordered' ? 'active' : ''}" style="padding:4px 9px; font-size:11px;">In Order</button>
                  <button id="b-fill-shuf" class="pool-pill ${bState.fillOrder === 'shuffled' ? 'active' : ''}" style="padding:4px 9px; font-size:11px;">Shuffled</button>
                </div>
              </div>
            ` : bState.gameMode === 'clear' ? `
              <div style="display:flex; align-items:center; justify-content:space-between;">
                <div>
                  <div style="font-size:12.5px; font-weight:900;">✅ Clear Every Card Clean</div>
                  <div style="font-size:11px; font-weight:700; color:var(--muted);">Missed cards loop back until 0 left!</div>
                </div>
                <span class="ink-pill mono" style="background:var(--c-fdp-soft); font-size:11px;">
                  ${bestClearSec ? `🏆 ${bestClearSec.toFixed(1)}s` : `${selFactsCount} cards`}
                </span>
              </div>
            ` : bState.gameMode === 'time' ? `
              <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:7px;">
                <span style="font-size:12px; font-weight:900;">⚡ Pick Duration</span>
                <span class="mono" style="font-size:11px; font-weight:800; color:var(--muted);">🏆 Best: ${bestTimeScore}</span>
              </div>
              <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:6px;">
                ${[30, 60, 120, 180].map(sec => `
                  <button class="chip-btn b-time-chip ${bState.timeSec === sec ? 'selected' : ''}" data-sec="${sec}" style="padding:6px 2px; font-size:11.5px;">
                    ${sec < 60 ? `${sec}s` : `${sec / 60}m`}
                  </button>
                `).join('')}
              </div>
            ` : `
              <div style="display:flex; align-items:center; justify-content:space-between;">
                <div>
                  <div style="font-size:12.5px; font-weight:900;">💣 15s Fuse · +2.5s Hit · −2s Miss</div>
                  <div style="font-size:11px; font-weight:700; color:var(--muted);">Keep the fuse alive with instant reflexes!</div>
                </div>
                <span class="ink-pill mono" style="background:var(--c-traps-soft); font-size:11px;">🏆 ${bState.bestBomb}</span>
              </div>
            `}
          </div>

          ${previewFacts.length > 0 && isWide() ? `
            <div class="basics-mini-preview">
              <div style="font-size:10.5px; font-weight:900; text-transform:uppercase; color:var(--muted); margin-bottom:6px;">
                Quick Peek (${esc(selSummary)})
              </div>
              <div class="basics-mini-grid mono">
                ${previewFacts.map(f => `<span><strong>${esc(f.q)}</strong> = ${esc(f.a)}</span>`).join('')}
              </div>
            </div>
          ` : ''}
        </div>

        <button id="b-btn-start" class="start-cta" style="margin-top:12px;">
          ${bState.gameMode === 'fill' ? '📝 Start Fill Sheet →' :
            bState.gameMode === 'clear' ? `✅ Start Clear All (${selFactsCount}) →` :
            bState.gameMode === 'time' ? `⚡ Start ${bState.timeSec < 60 ? bState.timeSec + 's' : (bState.timeSec / 60) + 'm'} Time Attack →` :
            '💣 Start Beat the Bomb →'}
        </button>
      </div>
    `;

    // Wire Hub listeners
    hub.querySelectorAll('.basics-topic-pill').forEach(btn => {
      btn.onclick = () => { BSFX.tap(); bState.topic = btn.dataset.topic; saveBState(); renderBasicsHub(); };
    });

    hub.querySelectorAll('.basics-tile').forEach(btn => {
      btn.onclick = () => {
        BSFX.tap();
        const id = btn.dataset.tile;
        if (bState.selectedTiles.includes(id)) {
          if (bState.selectedTiles.length > 1) {
            bState.selectedTiles = bState.selectedTiles.filter(x => x !== id);
          }
        } else {
          bState.selectedTiles.push(id);
        }
        saveBState();
        renderBasicsHub();
      };
    });

    document.getElementById('b-btn-clear').onclick = () => {
      BSFX.tap();
      const firstInTopic = TILES.find(t => t.topic === bState.topic);
      bState.selectedTiles = [firstInTopic ? firstInTopic.id : 'mul_7'];
      saveBState();
      renderBasicsHub();
    };

    document.getElementById('b-btn-peek').onclick = openBasicsReferenceModal;

    document.getElementById('b-mode-solo').onclick = () => { BSFX.tap(); bState.playerMode = 'solo'; saveBState(); renderBasicsHub(); };
    document.getElementById('b-mode-coach').onclick = () => { BSFX.tap(); bState.playerMode = 'coach'; saveBState(); renderBasicsHub(); };

    hub.querySelectorAll('.basics-mode-btn').forEach(btn => {
      btn.onclick = () => {
        BSFX.tap();
        bState.gameMode = btn.dataset.gm;
        saveBState();
        renderBasicsHub();
      };
    });

    const ordBtn = document.getElementById('b-fill-ord');
    const shufBtn = document.getElementById('b-fill-shuf');
    if (ordBtn) ordBtn.onclick = () => { BSFX.tap(); bState.fillOrder = 'ordered'; saveBState(); renderBasicsHub(); };
    if (shufBtn) shufBtn.onclick = () => { BSFX.tap(); bState.fillOrder = 'shuffled'; saveBState(); renderBasicsHub(); };

    hub.querySelectorAll('.b-time-chip').forEach(btn => {
      btn.onclick = () => {
        BSFX.tap();
        bState.timeSec = parseInt(btn.dataset.sec, 10) || 60;
        saveBState();
        renderBasicsHub();
      };
    });

    document.getElementById('b-btn-start').onclick = startBasicsGame;
  }

  function openBasicsReferenceModal() {
    BSFX.tap();
    const facts = getSelectionFacts(bState.selectedTiles, 10);
    const modal = document.getElementById('modal-sync');
    document.getElementById('sync-modal-body').innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
        <div>
          <div style="font-size:18px; font-weight:900;">👀 Reference Sheet</div>
          <div style="font-size:11.5px; font-weight:700; color:var(--muted);">Scan &amp; say out loud before drilling (${facts.length} items)</div>
        </div>
        <button id="b-ref-close" class="icon-btn" style="width:32px; height:32px;">✕</button>
      </div>
      <div class="dt-rows-grid" style="max-height:58dvh; overflow-y:auto; padding:2px;">
        ${facts.map(f => `
          <div class="study-row" style="cursor:default;">
            <div class="study-row-main">
              <span class="study-q mono">${esc(f.q)}</span>
              <span class="study-ans-pill mono">${esc(f.a)}</span>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    modal.classList.remove('hidden');
    document.getElementById('b-ref-close').onclick = () => modal.classList.add('hidden');
  }

  // ==========================================================================
  // ACTIVE BASICS GAME ENGINE (FILL SHEET / CLEAR ALL / TIME ATTACK / BEAT THE BOMB)
  // ==========================================================================
  let bSession = null;
  let bTickId = null;

  function stopBasicsTick() {
    if (bTickId) { clearInterval(bTickId); bTickId = null; }
  }

  function showOnlyScreen(id) {
    ['screen-home', 'screen-study', 'screen-play', 'screen-summary', 'screen-basics-play', 'screen-cheatsheet'].forEach(s => {
      document.getElementById(s)?.classList.toggle('hidden', s !== id);
    });
  }

  function startBasicsGame() {
    stopBasicsTick();
    const tiles = [...bState.selectedTiles];
    const mode = bState.gameMode;
    const player = mode === 'fill' ? 'solo' : bState.playerMode;
    const facts = getSelectionFacts(tiles, 12);

    let queue = [...facts];
    if (mode === 'fill') {
      if (bState.fillOrder === 'shuffled') queue.sort(() => Math.random() - 0.5);
    } else if (mode === 'clear') {
      queue.sort(() => Math.random() - 0.5);
    }

    bSession = {
      tiles,
      selKey: [...tiles].sort().join(','),
      mode,
      player,
      paused: false,
      startMs: performance.now(),
      pausedMsTotal: 0,
      pauseStartedMs: 0,
      elapsedSec: 0,
      timeLeft: mode === 'time' ? bState.timeSec : (mode === 'bomb' ? 15.0 : 0),
      maxTime: mode === 'time' ? bState.timeSec : 20.0,
      queue,
      initialTotal: queue.length,
      solved: 0,
      missedCount: 0,
      streak: 0,
      bestStreak: 0,
      missedList: [],
      current: null,
      typedVal: '',
      flashing: false,
      showPad: false,
      lastUndo: null,
      fillDone: new Set()
    };

    BSFX.tap();
    showOnlyScreen('screen-basics-play');

    if (mode === 'fill') {
      renderFillSheetGame();
    } else {
      nextBasicsCard();
    }

    // 100ms high-precision game clock (handles Clear elapsed, Time Attack countdown, and Bomb fuse!)
    let lastTick = performance.now();
    bTickId = setInterval(() => {
      if (!bSession || bSession.paused) {
        lastTick = performance.now();
        return;
      }
      const now = performance.now();
      const dt = (now - lastTick) / 1000;
      lastTick = now;
      bSession.elapsedSec += dt;

      if (bSession.mode === 'time' || bSession.mode === 'bomb') {
        bSession.timeLeft = Math.max(0, bSession.timeLeft - dt);
        updateBasicsHUD();
        if (bSession.timeLeft <= 0) {
          finishBasicsGame(false);
        }
      } else {
        updateBasicsHUD();
      }
    }, 100);
  }

  function updateBasicsHUD() {
    if (!bSession) return;
    const midPill = document.getElementById('bp-mid-pill');
    const scorePill = document.getElementById('bp-score-pill');
    const fuseTrack = document.getElementById('bp-fuse-track');
    const fuseFill = document.getElementById('bp-fuse-fill');

    if (bSession.mode === 'fill') {
      midPill.textContent = `⏱ ${bSession.elapsedSec.toFixed(1)}s`;
      midPill.style.background = '#FFFFFF';
      scorePill.textContent = `${bSession.fillDone.size} / ${bSession.queue.length}`;
      fuseTrack.classList.remove('hidden');
      fuseFill.style.background = '#6EE7B7';
      fuseFill.style.width = `${Math.max(4, (bSession.fillDone.size / Math.max(1, bSession.queue.length)) * 100)}%`;
    } else if (bSession.mode === 'clear') {
      midPill.textContent = `⏱ ${bSession.elapsedSec.toFixed(1)}s`;
      midPill.style.background = '#FFFFFF';
      scorePill.textContent = `Left: ${bSession.queue.length + (bSession.current ? 1 : 0)}`;
      fuseTrack.classList.remove('hidden');
      const cleared = Math.max(0, bSession.initialTotal - (bSession.queue.length + (bSession.current ? 1 : 0)));
      fuseFill.style.background = '#7DD3FC';
      fuseFill.style.width = `${Math.max(4, (cleared / Math.max(1, bSession.initialTotal)) * 100)}%`;
    } else if (bSession.mode === 'time') {
      const s = Math.ceil(bSession.timeLeft);
      const m = Math.floor(s / 60), r = String(s % 60).padStart(2, '0');
      midPill.textContent = `⚡ ${m}:${r}`;
      midPill.style.background = s <= 10 ? '#FDA4AF' : '#FDE047';
      scorePill.textContent = `Score: ${bSession.solved}`;
      fuseTrack.classList.remove('hidden');
      fuseFill.style.background = s <= 10 ? '#FDA4AF' : '#FDE047';
      fuseFill.style.width = `${Math.max(2, (bSession.timeLeft / bSession.maxTime) * 100)}%`;
    } else if (bSession.mode === 'bomb') {
      midPill.textContent = `💣 ${bSession.timeLeft.toFixed(1)}s`;
      midPill.style.background = bSession.timeLeft <= 5 ? '#FDA4AF' : '#FDBA74';
      scorePill.textContent = `Score: ${bSession.solved}`;
      fuseTrack.classList.remove('hidden');
      fuseFill.style.background = bSession.timeLeft <= 5 ? '#E11D48' : '#F97316';
      fuseFill.style.width = `${Math.min(100, Math.max(2, (bSession.timeLeft / 20) * 100))}%`;
    }

    document.getElementById('bp-streak-pill').textContent = `🔥 ${bSession.streak}`;
  }

  function showBombDelta(text, good) {
    const el = document.getElementById('bp-delta-toast');
    if (!el) return;
    el.textContent = text;
    el.style.background = good ? '#6EE7B7' : '#FDA4AF';
    el.classList.remove('hidden');
    clearTimeout(showBombDelta._t);
    showBombDelta._t = setTimeout(() => el.classList.add('hidden'), 520);
  }

  function nextBasicsCard() {
    if (!bSession) return;
    if (bSession.mode === 'clear') {
      if (bSession.queue.length === 0) {
        bSession.current = null;
        finishBasicsGame(false);
        return;
      }
      bSession.current = bSession.queue.shift();
    } else {
      bSession.current = drawInfiniteFact(bSession.tiles, bSession.current?.q);
    }
    bSession.typedVal = '';
    bSession.flashing = false;
    renderBasicsCardStage();
  }

  function handleBasicsResult(isHit) {
    if (!bSession || !bSession.current || bSession.paused || bSession.flashing) return;
    const card = bSession.current;

    bSession.lastUndo = {
      card,
      isHit,
      prevSolved: bSession.solved,
      prevMissed: bSession.missedCount,
      prevStreak: bSession.streak,
      prevBest: bSession.bestStreak,
      prevTimeLeft: bSession.timeLeft,
      prevQueueLen: bSession.queue.length
    };

    if (isHit) {
      bSession.solved++;
      bSession.streak++;
      if (bSession.streak > bSession.bestStreak) bSession.bestStreak = bSession.streak;
      if (bSession.mode === 'bomb') {
        const bonus = bSession.solved >= 30 ? 1.5 : bSession.solved >= 15 ? 2.0 : 2.5;
        bSession.timeLeft = Math.min(25, bSession.timeLeft + bonus);
        showBombDelta(`+${bonus.toFixed(1)}s`, true);
      }
      BSFX.ok();
    } else {
      bSession.missedCount++;
      bSession.streak = 0;
      if (!bSession.missedList.some(m => m.q === card.q)) bSession.missedList.push(card);
      if (bSession.mode === 'clear') {
        bSession.queue.push(card); // loop back until cleared cleanly!
      } else if (bSession.mode === 'bomb') {
        bSession.timeLeft = Math.max(0, bSession.timeLeft - 2.0);
        showBombDelta('−2.0s', false);
      }
      BSFX.miss();
    }

    updateBasicsHUD();
    if (bSession.mode === 'bomb' && bSession.timeLeft <= 0) {
      finishBasicsGame(false);
      return;
    }
    nextBasicsCard();
  }

  function undoBasicsCoach() {
    if (!bSession || !bSession.lastUndo || bSession.player !== 'coach') return;
    const u = bSession.lastUndo;
    if (bSession.mode === 'clear' && bSession.current) {
      bSession.queue.unshift(bSession.current);
      if (!u.isHit && bSession.queue.length > u.prevQueueLen) {
        bSession.queue.pop();
      }
    }
    bSession.solved = u.prevSolved;
    bSession.missedCount = u.prevMissed;
    bSession.streak = u.prevStreak;
    bSession.bestStreak = u.prevBest;
    bSession.timeLeft = u.prevTimeLeft;
    bSession.current = u.card;
    bSession.lastUndo = null;
    BSFX.tap();
    updateBasicsHUD();
    renderBasicsCardStage();
  }

  // ==========================================================================
  // RENDER ACTIVE BASICS STAGE (1-TAP COACH / SOLO SPEED / FILL SHEET)
  // ==========================================================================
  function renderBasicsCardStage() {
    if (!bSession || !bSession.current) return;
    const card = bSession.current;
    const tMeta = topicMap[card.topic] || TOPICS[0];
    const stage = document.getElementById('bp-stage');
    stage.innerHTML = '';
    updateBasicsHUD();

    // 1-TAP RAPID-FIRE COACH MODE (Giant Numbers, 2 Big Buttons: Miss / Got It)
    if (bSession.player === 'coach') {
      const wrap = document.createElement('div');
      wrap.className = 'pop-in';
      wrap.style.cssText = 'flex:1; display:flex; flex-direction:column; justify-content:space-between;';
      wrap.innerHTML = `
        <div class="active-card" style="text-align:center; justify-content:center; align-items:center; gap:14px;">
          <div style="width:100%; display:flex; align-items:center; justify-content:space-between;">
            <span class="ink-pill" style="background:${tMeta.color};">${tMeta.emoji} ${esc(tileById[card.tileId]?.label || tMeta.name)}</span>
            ${bSession.lastUndo ? `<button id="bp-undo-btn" class="undo-pill">↩ Undo <span class="kbd-hint">Z</span></button>` : '<span></span>'}
          </div>

          <div style="margin:auto 0; padding:12px 0;">
            <div style="font-size:11px; font-weight:900; text-transform:uppercase; letter-spacing:0.09em; color:var(--muted);">Ask Out Loud</div>
            <div style="font-size:46px; font-weight:900; letter-spacing:-0.03em; line-height:1.1; margin:8px 0 18px;" class="mono">
              ${esc(card.q)}
            </div>
            <div style="display:inline-flex; align-items:center; gap:12px; padding:12px 26px; border-radius:20px; border:2.5px solid var(--ink); box-shadow:3px 3px 0 var(--ink); background:var(--c-fdp-soft);">
              <span style="font-size:11px; font-weight:900; text-transform:uppercase; color:#065F46;">Answer</span>
              <span class="mono" style="font-size:34px; font-weight:900; color:#065F46;">${esc(card.a)}</span>
            </div>
            ${card.why ? `<div class="bp-why-banner" style="margin:12px auto 0; max-width:440px;">💡 ${esc(card.why)}</div>` : ''}
          </div>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
          <button id="bp-btn-miss" class="ink-btn" style="padding:18px 10px; background:var(--missed); font-size:16px;">
            ❌ Miss <span class="kbd-hint">1</span>
          </button>
          <button id="bp-btn-hit" class="ink-btn" style="padding:18px 10px; background:var(--fast); font-size:16px;">
            ✅ Got It! <span class="kbd-hint">Space</span>
          </button>
        </div>
      `;
      stage.appendChild(wrap);

      document.getElementById('bp-btn-miss').onclick = () => handleBasicsResult(false);
      document.getElementById('bp-btn-hit').onclick = () => handleBasicsResult(true);
      const uBtn = document.getElementById('bp-undo-btn');
      if (uBtn) uBtn.onclick = undoBasicsCoach;
      return;
    }

    // SOLO SPEED MODE — BRANCH A: 2-CHOICE RAPID TAP (Bow-Tie Compare / Legal or Trap?)
    const onDesktop = isWide();
    if (card.choices && card.choices.length === 2) {
      const wrap = document.createElement('div');
      wrap.className = 'pop-in';
      wrap.style.cssText = 'flex:1; display:flex; flex-direction:column; justify-content:space-between;';
      const isTrapCard = card.topic === 'traps';
      const qFont = isTrapCard ? (onDesktop ? '30px' : '22px') : (onDesktop ? '42px' : '30px');
      wrap.innerHTML = `
        <div class="ink-box ${onDesktop ? 'desktop-solo-stage' : ''}" style="padding:20px; text-align:center; margin-bottom:12px;">
          <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
            <span class="ink-pill" style="background:${tMeta.color};">${tMeta.emoji} ${esc(tileById[card.tileId]?.label || tMeta.name)}</span>
            <span style="font-size:11.5px; font-weight:800; color:var(--muted);">${isTrapCard ? 'True or GMAT Trap?' : 'Pick the bigger fraction'}</span>
          </div>
          <div class="mono" style="font-size:${qFont}; font-weight:900; line-height:1.25; margin:${onDesktop ? '22px 0 18px' : '14px 0 12px'};">
            ${esc(card.q)}
          </div>
          <div id="bp-choice-why" class="bp-why-banner hidden"></div>
          ${onDesktop ? `<div style="margin-top:10px; font-size:12px; font-weight:800; color:var(--muted);">⌨️ Press <strong>1 / ←</strong> or <strong>2 / →</strong> to answer instantly</div>` : ''}
        </div>

        <div class="bp-choice-grid">
          <button id="bp-choice-0" class="bp-choice-btn" style="background:${isTrapCard ? 'var(--c-fdp-soft)' : 'var(--c-powers-soft)'};">
            ${esc(card.choices[0])} <span class="kbd-hint">1</span>
          </button>
          <button id="bp-choice-1" class="bp-choice-btn" style="background:${isTrapCard ? 'var(--c-traps-soft)' : 'var(--c-arithmetic-soft)'};">
            ${esc(card.choices[1])} <span class="kbd-hint">2</span>
          </button>
        </div>
      `;
      stage.appendChild(wrap);
      document.getElementById('bp-choice-0').onclick = () => handleBasicsChoice(0);
      document.getElementById('bp-choice-1').onclick = () => handleBasicsChoice(1);
      return;
    }

    // SOLO SPEED MODE — BRANCH B: NUMERIC / FRACTION KEYPAD
    const hidePad = onDesktop && !bSession.showPad;
    const allowSlash = String(card.num).includes('/');
    const allowDot = !allowSlash && String(card.num).includes('.');
    const specialKey = allowSlash ? '/' : (allowDot ? '.' : 'C');
    const unitLabel = card.unit ? ` ${card.unit}` : '';

    const wrap = document.createElement('div');
    wrap.className = 'pop-in';
    wrap.style.cssText = 'flex:1; display:flex; flex-direction:column; justify-content:space-between;';
    wrap.innerHTML = `
      <div class="ink-box ${onDesktop ? 'desktop-solo-stage' : ''}" style="padding:20px; text-align:center; margin-bottom:10px;">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
          <span class="ink-pill" style="background:${tMeta.color};">${tMeta.emoji} ${esc(tileById[card.tileId]?.label || tMeta.name)}</span>
          <button id="bp-btn-skip" class="ink-btn-sm" style="padding:5px 11px; background:var(--c-traps-soft); font-size:11.5px;">❌ Skip / Show <span class="kbd-hint">Enter</span></button>
        </div>
        <div class="mono" style="font-size:${onDesktop ? '48px' : '34px'}; font-weight:900; line-height:1.15; margin:${onDesktop ? '18px 0 16px' : '10px 0 8px'};">
          ${esc(card.q)}
        </div>
        <div id="bp-num-box" class="solo-display mono" style="${onDesktop ? 'font-size:34px; padding:13px 26px; min-width:210px;' : ''}">
          <span id="bp-typed">${bSession.typedVal || '_'}</span><span style="opacity:0.55; font-size:18px;">${esc(unitLabel)}</span>
        </div>
        <div id="bp-skip-why" class="bp-why-banner hidden"></div>
        ${onDesktop ? `
          <div style="margin-top:12px; display:flex; justify-content:center; align-items:center; gap:12px;">
            <span style="font-size:12px; font-weight:800; color:var(--muted);">⌨️ Type ${allowSlash ? 'fraction (e.g. 3/4)' : 'digits'} — auto-advances immediately!</span>
            <button id="bp-toggle-pad" class="mini-link" style="font-size:11.5px;">${hidePad ? '🔢 Show Keypad' : '🙈 Hide Keypad'}</button>
          </div>
        ` : ''}
      </div>

      <div class="keypad-grid ${hidePad ? 'desktop-hidden-pad' : ''}">
        ${['1','2','3','4','5','6','7','8','9'].map(n => `<button class="key-btn bp-key" data-k="${n}">${n}</button>`).join('')}
        <button class="key-btn bp-key" data-k="${specialKey}" style="background:var(--paper); font-size:18px;">${specialKey}</button>
        <button class="key-btn bp-key" data-k="0">0</button>
        <button class="key-btn bp-key" data-k="BACK" style="background:var(--c-traps-soft); font-size:18px;">⌫</button>
      </div>
    `;
    stage.appendChild(wrap);

    document.getElementById('bp-btn-skip').onclick = triggerBasicsSoloSkip;
    const padToggle = document.getElementById('bp-toggle-pad');
    if (padToggle) {
      padToggle.onclick = () => { bSession.showPad = !bSession.showPad; renderBasicsCardStage(); };
    }
    stage.querySelectorAll('.bp-key').forEach(btn => {
      btn.onclick = () => handleBasicsKey(btn.dataset.k);
    });
  }

  function handleBasicsChoice(idx) {
    if (!bSession || !bSession.current || bSession.player !== 'solo' || bSession.mode === 'fill' || bSession.paused || bSession.flashing) return;
    const card = bSession.current;
    if (!card.choices) return;
    bSession.flashing = true;
    const isHit = idx === card.correctIdx;
    const pickedBtn = document.getElementById(`bp-choice-${idx}`);
    const rightBtn = document.getElementById(`bp-choice-${card.correctIdx}`);
    if (isHit) {
      if (pickedBtn) pickedBtn.classList.add('ok');
      BSFX.ok();
    } else {
      if (pickedBtn) pickedBtn.classList.add('bad');
      if (rightBtn) rightBtn.classList.add('ok');
      const whyEl = document.getElementById('bp-choice-why');
      if (whyEl && card.why) {
        whyEl.textContent = `💡 ${card.why}`;
        whyEl.classList.remove('hidden');
      }
      BSFX.miss();
    }
    setTimeout(() => {
      if (!bSession) return;
      bSession.flashing = false;
      handleBasicsResult(isHit);
    }, isHit ? 260 : 1350);
  }

  function triggerBasicsSoloSkip() {
    if (!bSession || !bSession.current || bSession.flashing || bSession.paused) return;
    bSession.flashing = true;
    const box = document.getElementById('bp-num-box');
    const txt = document.getElementById('bp-typed');
    const whyEl = document.getElementById('bp-skip-why');
    if (box) box.style.background = '#FDA4AF';
    if (txt) txt.textContent = bSession.current.a;
    if (whyEl && bSession.current.why) {
      whyEl.textContent = `💡 ${bSession.current.why}`;
      whyEl.classList.remove('hidden');
    }
    BSFX.miss();
    setTimeout(() => {
      if (!bSession) return;
      bSession.flashing = false;
      handleBasicsResult(false);
    }, bSession.current.why ? 1150 : 650);
  }

  function handleBasicsKey(k) {
    if (!bSession || !bSession.current || bSession.player !== 'solo' || bSession.mode === 'fill' || bSession.paused || bSession.flashing) return;
    const card = bSession.current;
    if (card.choices) return;
    if (k === 'C') bSession.typedVal = '';
    else if (k === 'BACK') bSession.typedVal = bSession.typedVal.slice(0, -1);
    else if (k === '.') {
      if (!bSession.typedVal.includes('.')) bSession.typedVal = (bSession.typedVal || '0') + '.';
    } else if (k === '/') {
      if (bSession.typedVal.length > 0 && !bSession.typedVal.includes('/')) bSession.typedVal += '/';
    } else if (/^\d$/.test(k)) {
      if (bSession.typedVal.length < 7) bSession.typedVal += k;
    }

    const txt = document.getElementById('bp-typed');
    if (txt) txt.textContent = bSession.typedVal || '_';

    const valid = [String(card.num)].concat(card.alt || []);
    if (valid.includes(bSession.typedVal)) {
      bSession.flashing = true;
      const box = document.getElementById('bp-num-box');
      if (box) box.classList.add('correct');
      if (txt) txt.textContent = bSession.typedVal + ' ✓';
      setTimeout(() => {
        if (!bSession) return;
        bSession.flashing = false;
        handleBasicsResult(true);
      }, 210);
    } else {
      BSFX.tap();
    }
  }

  // ==========================================================================
  // MODE 1: FILL SHEET (TYPE STRAIGHT DOWN THE COLUMN LIKE PAPER!)
  // ==========================================================================
  function renderFillSheetGame() {
    const stage = document.getElementById('bp-stage');
    stage.innerHTML = '';
    updateBasicsHUD();

    const wrap = document.createElement('div');
    wrap.className = 'pop-in ink-box';
    wrap.style.cssText = 'padding:16px; flex:1; display:flex; flex-direction:column; overflow:hidden;';
    wrap.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
        <div style="font-size:14px; font-weight:900;">📝 Fill Down the Sheet (${bState.fillOrder === 'ordered' ? 'In Order' : 'Shuffled'})</div>
        <span style="font-size:11.5px; font-weight:700; color:var(--muted);">Auto-jumps to next row on match!</span>
      </div>
      <div id="bp-fill-grid" class="basics-fill-grid">
        ${bSession.queue.map((f, idx) => `
          <div id="bf-row-${idx}" class="basics-fill-row">
            <span class="mono" style="font-size:${f.choices ? '13.5px' : '15.5px'}; font-weight:900;">${esc(f.q)}${f.choices ? '' : ' ='}</span>
            ${f.choices ? `
              <div class="basics-fill-choices">
                <button id="bf-c-${idx}-0" class="basics-fill-choice-btn" data-idx="${idx}" data-ci="0">${esc(f.choices[0])}</button>
                <button id="bf-c-${idx}-1" class="basics-fill-choice-btn" data-idx="${idx}" data-ci="1">${esc(f.choices[1])}</button>
              </div>
            ` : `
              <div style="display:flex; align-items:center; gap:4px;">
                <input id="bf-inp-${idx}" class="basics-fill-input mono" type="text" inputmode="${String(f.num).includes('/') ? 'text' : 'decimal'}" autocomplete="off" placeholder="..." data-idx="${idx}" />
                ${f.unit ? `<span class="mono" style="font-size:13px; font-weight:800; color:var(--muted);">${esc(f.unit)}</span>` : ''}
              </div>
            `}
          </div>
        `).join('')}
      </div>
    `;
    stage.appendChild(wrap);

    bSession.queue.forEach((f, idx) => {
      if (f.choices) {
        [0, 1].forEach(ci => {
          const btn = document.getElementById(`bf-c-${idx}-${ci}`);
          if (!btn) return;
          btn.onclick = () => {
            if (!bSession || bSession.paused || bSession.fillDone.has(idx)) return;
            if (ci === f.correctIdx) {
              BSFX.ok();
              bSession.fillDone.add(idx);
              bSession.solved++;
              bSession.streak++;
              if (bSession.streak > bSession.bestStreak) bSession.bestStreak = bSession.streak;
              btn.classList.add('ok');
              document.getElementById(`bf-row-${idx}`)?.classList.add('done');
              updateBasicsHUD();
              if (bSession.fillDone.size >= bSession.queue.length) finishBasicsGame(false);
            } else {
              BSFX.miss();
              bSession.missedCount++;
              bSession.streak = 0;
              if (!bSession.missedList.some(m => m.q === f.q)) bSession.missedList.push(f);
              btn.classList.add('bad');
              setTimeout(() => btn.classList.remove('bad'), 450);
              updateBasicsHUD();
            }
          };
        });
        return;
      }
      const inp = document.getElementById(`bf-inp-${idx}`);
      if (!inp) return;
      const valid = [String(f.num)].concat(f.alt || []);
      inp.oninput = () => {
        if (!bSession || bSession.paused) return;
        const val = inp.value.trim().replace('%', '');
        if (valid.includes(val)) {
          BSFX.ok();
          bSession.fillDone.add(idx);
          bSession.solved++;
          bSession.streak++;
          if (bSession.streak > bSession.bestStreak) bSession.bestStreak = bSession.streak;
          inp.value = f.a + ' ✓';
          inp.disabled = true;
          inp.classList.add('done');
          document.getElementById(`bf-row-${idx}`)?.classList.add('done');
          updateBasicsHUD();

          // Auto-focus next unfinished input
          let nextIdx = -1;
          for (let j = idx + 1; j < bSession.queue.length; j++) {
            if (!bSession.fillDone.has(j)) { nextIdx = j; break; }
          }
          if (nextIdx === -1) {
            for (let j = 0; j < idx; j++) {
              if (!bSession.fillDone.has(j)) { nextIdx = j; break; }
            }
          }
          if (nextIdx !== -1) {
            document.getElementById(`bf-inp-${nextIdx}`)?.focus();
          } else {
            finishBasicsGame(false);
          }
        }
      };
    });

    setTimeout(() => document.getElementById('bf-inp-0')?.focus(), 60);
  }

  // ==========================================================================
  // PAUSE & FINISH BASICS GAME (WITH PERSONAL BEST RECORDS!)
  // ==========================================================================
  function toggleBasicsPause() {
    if (!bSession) return;
    BSFX.tap();
    bSession.paused = !bSession.paused;
    document.getElementById('bp-pause-overlay').classList.toggle('hidden', !bSession.paused);
    document.getElementById('bp-btn-pause').textContent = bSession.paused ? '▶' : '⏸';
  }

  function finishBasicsGame(endedEarly) {
    stopBasicsTick();
    if (!bSession) return;

    const s = bSession;
    const totalAttempts = s.solved + s.missedCount;
    if (endedEarly && totalAttempts === 0) {
      bSession = null;
      exitBasicsToHub();
      return;
    }

    let isNewBest = false;
    let headline = 'Round Complete!';
    let subline = '';
    let bigMetricVal = String(s.solved);
    let bigMetricLbl = 'Solved';

    if (s.mode === 'fill' && !endedEarly) {
      const prev = bState.bestSheet[s.selKey];
      if (!prev || s.elapsedSec < prev) {
        bState.bestSheet[s.selKey] = Number(s.elapsedSec.toFixed(1));
        isNewBest = true;
      }
      s.tiles.forEach(id => { if (!bState.doneTiles.includes(id)) bState.doneTiles.push(id); });
      headline = isNewBest ? `🏆 New Sheet Record: ${s.elapsedSec.toFixed(1)}s!` : `📝 Sheet Completed in ${s.elapsedSec.toFixed(1)}s!`;
      subline = `${s.solved} / ${s.queue.length} filled · Tile(s) marked ✅ Done`;
      bigMetricVal = `${s.elapsedSec.toFixed(1)}s`;
      bigMetricLbl = 'Sheet Time';
    } else if (s.mode === 'clear' && !endedEarly) {
      const prev = bState.bestClear[s.selKey];
      if (!prev || s.elapsedSec < prev) {
        bState.bestClear[s.selKey] = Number(s.elapsedSec.toFixed(1));
        isNewBest = true;
      }
      s.tiles.forEach(id => { if (!bState.doneTiles.includes(id)) bState.doneTiles.push(id); });
      headline = isNewBest ? `🏆 Fastest Clear: ${s.elapsedSec.toFixed(1)}s!` : `✅ Deck Cleared in ${s.elapsedSec.toFixed(1)}s!`;
      subline = `0 cards left · Tile(s) marked ✅ Done`;
      bigMetricVal = `${s.elapsedSec.toFixed(1)}s`;
      bigMetricLbl = 'Clear Time';
    } else if (s.mode === 'time') {
      const prev = bState.bestTime[bState.timeSec] || 0;
      if (s.solved > prev) {
        bState.bestTime[bState.timeSec] = s.solved;
        isNewBest = true;
      }
      headline = isNewBest ? `🏆 New Time Attack Record: ${s.solved}!` : `⚡ Time's Up — ${s.solved} Solved!`;
      subline = `Best for ${bState.timeSec < 60 ? bState.timeSec + 's' : (bState.timeSec / 60) + 'm'}: ${bState.bestTime[bState.timeSec]}`;
    } else if (s.mode === 'bomb') {
      if (s.solved > bState.bestBomb) {
        bState.bestBomb = s.solved;
        isNewBest = true;
      }
      headline = isNewBest ? `🏆 New Bomb Record: ${s.solved}!` : (endedEarly ? `💣 Bomb Stopped — ${s.solved} Solved` : `💥 Boom! Survived ${s.solved} Cards!`);
      subline = `Survived ${s.elapsedSec.toFixed(1)}s · All-time Best: ${bState.bestBomb}`;
    } else {
      headline = `Finished Early — ${s.solved} Solved`;
      subline = `Elapsed: ${s.elapsedSec.toFixed(1)}s`;
    }

    saveBState();
    BSFX.win();

    const acc = totalAttempts > 0 ? Math.round((s.solved / totalAttempts) * 100) : 100;
    const stage = document.getElementById('bp-stage');
    document.getElementById('bp-pause-overlay').classList.add('hidden');
    stage.innerHTML = `
      <div class="ink-box pop-in" style="padding:22px 20px; text-align:center; margin-bottom:14px;">
        <div style="font-size:38px; line-height:1;">${isNewBest ? '🏆' : '🎉'}</div>
        <div style="font-size:21px; font-weight:900; margin-top:8px;">${esc(headline)}</div>
        <div style="font-size:12.5px; font-weight:700; color:var(--muted); margin-top:4px;">${esc(subline)}</div>
        <div class="stat-grid" style="margin-top:14px; margin-bottom:2px;">
          <div class="stat-tile" style="background:var(--c-fdp-soft);">
            <div class="stat-num mono">${esc(bigMetricVal)}</div>
            <div class="stat-lbl">${esc(bigMetricLbl)}</div>
          </div>
          <div class="stat-tile" style="background:var(--c-powers-soft);">
            <div class="stat-num mono">${acc}%</div>
            <div class="stat-lbl">Accuracy</div>
          </div>
          <div class="stat-tile" style="background:var(--c-traps-soft);">
            <div class="stat-num mono">🔥 ${s.bestStreak}</div>
            <div class="stat-lbl">Best Streak</div>
          </div>
        </div>
      </div>

      ${s.missedList.length > 0 ? `
        <div class="ink-box-sm" style="padding:13px; margin-bottom:14px; background:var(--white);">
          <div style="font-size:11px; font-weight:900; text-transform:uppercase; color:var(--muted); margin-bottom:8px;">
            Missed During This Round (${s.missedList.length})
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:7px;">
            ${s.missedList.map(m => `
              <span class="ink-pill mono" style="background:var(--c-traps-soft); font-size:13px;">
                ${esc(m.q)} = <strong>${esc(m.a)}</strong>
              </span>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div style="margin-top:auto; display:grid; grid-template-columns:1fr 1fr; gap:10px;">
        <button id="bp-sum-back" class="ink-btn" style="padding:14px; background:var(--white); font-size:14px;">← Back to Basics</button>
        <button id="bp-sum-again" class="ink-btn" style="padding:14px; background:var(--c-fdp); font-size:14px;">🔁 Play Again</button>
      </div>
    `;

    bSession = null;
    document.getElementById('bp-sum-back').onclick = exitBasicsToHub;
    document.getElementById('bp-sum-again').onclick = startBasicsGame;
  }

  function exitBasicsToHub() {
    stopBasicsTick();
    bSession = null;
    document.getElementById('bp-pause-overlay')?.classList.add('hidden');
    if (window.GMAT_APP && window.GMAT_APP.showBasicsHome) {
      window.GMAT_APP.showBasicsHome();
    }
  }

  // Keyboard bindings for Basics active play
  window.addEventListener('keydown', (e) => {
    if (!bSession || bSession.mode === 'fill') return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      finishBasicsGame(true);
      return;
    }
    if (e.key === 'p' || e.key === 'P') {
      e.preventDefault();
      toggleBasicsPause();
      return;
    }
    if (bSession.paused) return;

    if (bSession.player === 'coach') {
      if (e.key === '1') { e.preventDefault(); handleBasicsResult(false); }
      else if (e.key === ' ' || e.key === 'Enter' || e.key === '3') { e.preventDefault(); handleBasicsResult(true); }
      else if ((e.key === 'z' || e.key === 'Z') && bSession.lastUndo) { e.preventDefault(); undoBasicsCoach(); }
    } else if (bSession.player === 'solo') {
      if (bSession.current && bSession.current.choices) {
        if (e.key === '1' || e.key === 'ArrowLeft' || e.key === 'l' || e.key === 'L') { e.preventDefault(); handleBasicsChoice(0); }
        else if (e.key === '2' || e.key === 'ArrowRight' || e.key === 't' || e.key === 'T') { e.preventDefault(); handleBasicsChoice(1); }
      } else {
        if (e.key >= '0' && e.key <= '9') { e.preventDefault(); handleBasicsKey(e.key); }
        else if (e.key === '.') { e.preventDefault(); handleBasicsKey('.'); }
        else if (e.key === '/') { e.preventDefault(); handleBasicsKey('/'); }
        else if (e.key === 'Backspace') { e.preventDefault(); handleBasicsKey('BACK'); }
        else if (e.key === 'c' || e.key === 'C') { e.preventDefault(); handleBasicsKey('C'); }
        else if (e.key === 'Enter') { e.preventDefault(); triggerBasicsSoloSkip(); }
      }
    }
  });

  // Wire static Basics Play HUD buttons once DOM is ready
  window.GMAT_BASICS = {
    renderHub: renderBasicsHub,
    selectTopic: (topicId) => {
      if (topicMap[topicId]) {
        bState.topic = topicId;
        const first = TILES.find(t => t.topic === topicId);
        if (first && !bState.selectedTiles.some(id => tileById[id]?.topic === topicId)) {
          bState.selectedTiles = [first.id];
        }
        saveBState();
      }
      renderBasicsHub();
    },
    initListeners: () => {
      document.getElementById('bp-btn-finish').onclick = () => { BSFX.tap(); finishBasicsGame(true); };
      document.getElementById('bp-btn-pause').onclick = toggleBasicsPause;
      document.getElementById('bp-btn-resume').onclick = toggleBasicsPause;
    }
  };
})();
