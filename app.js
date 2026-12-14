// GMAT SNAP — Core Engine: Solo & 2-Player Coach, Sliders, 3-Life Survival,
// Shrinking Learn Queue, Sequential Next-Table Progression & Offline QR Sync

(function () {
  const STORAGE_KEY = 'gmat_snap_state_v1';

  const isWideBoot = typeof window.matchMedia === 'function'
    && window.matchMedia('(min-width: 900px)').matches;

  const defaultState = () => ({
    homeTab: 'play',             // 'play' | 'study'
    mode: isWideBoot ? 'solo' : 'coach', // 'solo' | 'coach'
    soloStyle: 'hybrid',         // 'hybrid' | 'flip'
    format: 'cards',             // 'cards' | 'timed' | 'survival'
    cardCount: 15,               // 5..50
    timeMinutes: 2,              // 1..10
    cardPool: 'all',             // 'all' | 'learned' | 'live' | 'weak'
    studyLevelFilter: 'all',     // 'all' | '1' | '2' | '3'
    showCompletedDrawer: false,
    selectedDecks: ['arithmetic', 'powers', 'fdp', 'traps', 'algebra', 'wordstats'],
    learnedPacks: [],            // completed STUDY_PACKS ids
    muted: false,
    bestStreak: 0,
    bestSurvival: 0,
    totalAnswered: 0,
    cards: {}                    // { [cardId]: { status: 'weak'|'learning'|'mastered', fastStreak: 0, bestSec: null } }
  });

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const merged = Object.assign(defaultState(), parsed, {
        cards: parsed.cards || {},
        learnedPacks: Array.isArray(parsed.learnedPacks) ? parsed.learnedPacks : []
      });
      // Migrate v1 fields cleanly
      if (merged.mode === 'mom') merged.mode = 'coach';
      if (parsed.quizLearnedOnly && !parsed.cardPool) merged.cardPool = 'learned';
      if (parsed.roundType && !parsed.format) {
        if (parsed.roundType === 'sprint') {
          merged.format = 'timed';
          merged.timeMinutes = 2;
        } else if (/^\d+$/.test(parsed.roundType)) {
          merged.format = 'cards';
          merged.cardCount = Math.min(50, Math.max(5, parseInt(parsed.roundType, 10)));
        }
      }
      return merged;
    } catch (e) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  // ==========================================================================
  // WEB AUDIO TACTILE SOUND ENGINE (Zero external audio files, iOS-safe)
  // ==========================================================================
  let audioCtx = null;
  function getAudio() {
    if (state.muted) return null;
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audioCtx = new AC();
      }
      if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch (e) {
      return null;
    }
  }

  function playTone(freq, dur = 0.07, type = 'triangle', vol = 0.09, delay = 0) {
    const ctx = getAudio();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(vol, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur);
    } catch (e) {}
  }

  const SFX = {
    tap: () => playTone(520, 0.045, 'triangle', 0.07),
    draw: () => {
      playTone(440, 0.05, 'triangle', 0.08, 0);
      playTone(620, 0.06, 'triangle', 0.08, 0.035);
    },
    lock: () => playTone(700, 0.07, 'sine', 0.1),
    fast: () => {
      playTone(660, 0.08, 'triangle', 0.1, 0);
      playTone(880, 0.13, 'triangle', 0.11, 0.055);
    },
    slow: () => {
      playTone(520, 0.09, 'triangle', 0.08, 0);
      playTone(587, 0.11, 'triangle', 0.08, 0.06);
    },
    missed: () => {
      playTone(300, 0.11, 'sawtooth', 0.05, 0);
      playTone(230, 0.16, 'sawtooth', 0.055, 0.07);
    },
    streak: () => {
      [523, 659, 784, 1046].forEach((f, i) => playTone(f, 0.12, 'triangle', 0.1, i * 0.055));
    },
    finish: () => {
      [523, 659, 784, 1046].forEach((f, i) => playTone(f, 0.16, 'triangle', 0.11, i * 0.08));
    }
  };

  // ==========================================================================
  // CONFETTI BURST ENGINE
  // ==========================================================================
  const confettiCanvas = document.getElementById('confetti-canvas');
  const cctx = confettiCanvas.getContext('2d');
  let particles = [];
  let confettiAnim = null;

  function fireConfetti(count = 45) {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
    const colors = ['#FDE047', '#7DD3FC', '#6EE7B7', '#FDA4AF', '#C4B5FD', '#FDBA74', '#18181B'];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: window.innerWidth * (0.25 + Math.random() * 0.5),
        y: window.innerHeight * 0.36,
        vx: (Math.random() - 0.5) * 13,
        vy: -Math.random() * 12 - 4,
        size: 6 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.25,
        life: 1
      });
    }
    if (!confettiAnim) stepConfetti();
  }

  function stepConfetti() {
    cctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    particles = particles.filter(p => p.life > 0 && p.y < confettiCanvas.height + 30);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.38;
      p.rot += p.vrot;
      p.life -= 0.012;
      cctx.save();
      cctx.translate(p.x, p.y);
      cctx.rotate(p.rot);
      cctx.fillStyle = p.color;
      cctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
      cctx.strokeStyle = '#18181B';
      cctx.lineWidth = 1.2;
      cctx.strokeRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
      cctx.restore();
    }
    if (particles.length > 0) {
      confettiAnim = requestAnimationFrame(stepConfetti);
    } else {
      confettiAnim = null;
      cctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  // ==========================================================================
  // DECK HELPERS & WEIGHTED CARD DEALER
  // ==========================================================================
  const deckMap = {};
  window.GMAT_DECKS.forEach(d => { deckMap[d.id] = d; });

  const cardById = {};
  window.FIXED_CARDS.forEach(c => { cardById[c.id] = c; });

  const packById = {};
  (window.STUDY_PACKS || []).forEach(p => { packById[p.id] = p; });

  function getLearnedCardsAndLiveDecks() {
    const idSet = new Set();
    const liveSet = new Set();
    state.learnedPacks.forEach(pid => {
      const p = packById[pid];
      if (!p) return;
      (p.cardIds || []).forEach(id => idSet.add(id));
      (p.liveDecks || []).forEach(d => liveSet.add(d));
    });
    const cards = Array.from(idSet).map(id => cardById[id]).filter(Boolean);
    return { cards, liveDecks: Array.from(liveSet) };
  }

  function getWeakCardPool() {
    return window.FIXED_CARDS.filter(c => state.cards[c.id]?.status === 'weak');
  }

  function getDeckStats(deckId) {
    const fixed = window.FIXED_CARDS.filter(c => c.deck === deckId);
    let mastered = 0;
    fixed.forEach(c => {
      if (state.cards[c.id]?.status === 'mastered') mastered++;
    });
    const liveCount = (window.LIVE_GENERATORS[deckId] || []).length;
    return { total: fixed.length, mastered, liveCount };
  }

  function getNextUnlearnedPack(afterPackId) {
    const packs = window.STUDY_PACKS || [];
    if (packs.length === 0) return null;
    const startIdx = afterPackId ? packs.findIndex(p => p.id === afterPackId) : -1;
    // Search forward in exact progressive order first
    for (let i = startIdx + 1; i < packs.length; i++) {
      if (!state.learnedPacks.includes(packs[i].id)) return packs[i];
    }
    // Wrap around from beginning if earlier tables remain unlearned
    for (let i = 0; i < Math.max(0, startIdx); i++) {
      if (!state.learnedPacks.includes(packs[i].id)) return packs[i];
    }
    return null;
  }

  function weightedPick(pool, lastCardId) {
    const candidates = pool.length > 1
      ? pool.filter(c => c.id !== lastCardId)
      : pool;
    let totalWeight = 0;
    const weighted = candidates.map(c => {
      const st = state.cards[c.id]?.status || 'new';
      const w = st === 'weak' ? 4.2 : st === 'new' ? 2.1 : st === 'learning' ? 1.5 : 0.45;
      totalWeight += w;
      return { card: c, w };
    });
    let r = Math.random() * totalWeight;
    for (const item of weighted) {
      r -= item.w;
      if (r <= 0) return item.card;
    }
    return weighted[weighted.length - 1].card;
  }

  function drawNextCard(sess, lastCardId) {
    const poolMode = sess.cardPool;

    // 1. Live Numbers Only — 100% infinite fresh generated questions!
    if (poolMode === 'live') {
      const decksWithLive = sess.decks.filter(d => (window.LIVE_GENERATORS[d] || []).length > 0);
      const activeLiveDecks = decksWithLive.length > 0 ? decksWithLive : Object.keys(window.LIVE_GENERATORS);
      const pickedDeck = activeLiveDecks[Math.floor(Math.random() * activeLiveDecks.length)];
      const gens = window.LIVE_GENERATORS[pickedDeck];
      return gens[Math.floor(Math.random() * gens.length)]();
    }

    // 2. Weak Spots Pool
    if (poolMode === 'weak') {
      const weak = getWeakCardPool();
      if (weak.length > 0) return weightedPick(weak, lastCardId);
    }

    // 3. Learned Tables Only
    if (poolMode === 'learned' && state.learnedPacks.length > 0) {
      const { cards, liveDecks } = getLearnedCardsAndLiveDecks();
      if (liveDecks.length > 0 && (cards.length === 0 || Math.random() < 0.28)) {
        const ld = liveDecks[Math.floor(Math.random() * liveDecks.length)];
        const gens = window.LIVE_GENERATORS[ld] || [];
        if (gens.length > 0) return gens[Math.floor(Math.random() * gens.length)]();
      }
      if (cards.length > 0) return weightedPick(cards, lastCardId);
    }

    // 4. All Cards (Smart Mix of Fixed + Live across selected decks)
    const activeDecks = sess.decks.length > 0 ? sess.decks : ['arithmetic'];
    const pickedDeckId = activeDecks[Math.floor(Math.random() * activeDecks.length)];
    const fixedInDeck = window.FIXED_CARDS.filter(c => c.deck === pickedDeckId);
    const liveInDeck = window.LIVE_GENERATORS[pickedDeckId] || [];

    if (fixedInDeck.length === 0 || (liveInDeck.length > 0 && Math.random() < 0.38)) {
      const gen = liveInDeck[Math.floor(Math.random() * liveInDeck.length)];
      return gen();
    }
    return weightedPick(fixedInDeck, lastCardId);
  }

  // ==========================================================================
  // ACTIVE ROUND SESSION STATE
  // ==========================================================================
  let session = null;
  let lastSessionConfig = null;
  let cardTimerId = null;
  let countdownTimerId = null;

  function clearTimers() {
    if (cardTimerId) { clearInterval(cardTimerId); cardTimerId = null; }
    if (countdownTimerId) { clearInterval(countdownTimerId); countdownTimerId = null; }
  }

  function startRound(options = {}) {
    clearTimers();
    const customCards = options.customCards || null;
    const cramPackId = options.cramPackId || null;
    const activeMode = options.overrideMode || state.mode;
    const format = customCards ? 'cards' : state.format;
    const totalSeconds = format === 'timed' ? (state.timeMinutes * 60) : 0;
    const targetCount = customCards
      ? customCards.length
      : format === 'cards' ? state.cardCount : 9999;

    // Validate learned/weak pools cleanly so user never hits an empty round
    let pool = options.overridePool || state.cardPool;
    if (!customCards && pool === 'learned' && getLearnedCardsAndLiveDecks().cards.length === 0) {
      state.homeTab = 'study';
      saveState();
      renderHomeScreen();
      return;
    }
    if (!customCards && pool === 'weak' && getWeakCardPool().length === 0) {
      pool = 'all';
    }

    lastSessionConfig = { customCards, cramPackId, overrideMode: options.overrideMode, overridePool: options.overridePool };

    const shuffledCustom = customCards
      ? [...customCards].sort(() => Math.random() - 0.5)
      : null;

    session = {
      mode: activeMode,
      format,
      cardPool: pool,
      decks: [...state.selectedDecks],
      cramPackId,
      cramRetries: {},
      customCards: customCards ? [...customCards] : null,
      remainingCustom: shuffledCustom,
      totalSeconds,
      secondsLeft: totalSeconds,
      lives: 3,
      maxLives: 3,
      targetCount,
      index: 0,
      streak: 0,
      roundBestStreak: 0,
      history: [],
      currentCard: null,
      phase: 'breather',
      cardStartMs: 0,
      lockedSec: 0,
      hintPeeked: false,
      typedVal: '',
      keypadSolving: false,
      showDesktopPad: false,
      lastUndo: null,
      endedEarly: false,
      newSurvivalRecord: false
    };

    SFX.draw();
    showScreen('screen-play');

    if (session.format === 'timed') {
      countdownTimerId = setInterval(() => {
        session.secondsLeft--;
        updatePlayTopHUD();
        if (session.secondsLeft <= 0) {
          finishRound(false);
        }
      }, 1000);
    }

    prepareNextCard();
  }

  function prepareNextCard() {
    clearInterval(cardTimerId);
    cardTimerId = null;

    if (session.format === 'survival' && session.lives <= 0) {
      finishRound(false);
      return;
    }

    if (session.remainingCustom) {
      if (session.remainingCustom.length === 0) {
        finishRound(false);
        return;
      }
      session.currentCard = session.remainingCustom.shift();
    } else {
      if (session.format === 'cards' && session.index >= session.targetCount) {
        finishRound(false);
        return;
      }
      const lastId = session.currentCard?.id || null;
      session.currentCard = drawNextCard(session, lastId);
    }

    session.index++;
    session.hintPeeked = false;
    session.typedVal = '';
    session.keypadSolving = false;

    if (session.mode === 'coach') {
      session.phase = 'breather';
      renderPlayScreen();
    } else {
      const useKeypad = state.soloStyle === 'hybrid' && Boolean(session.currentCard.numAnswer);
      session.phase = useKeypad ? 'keypad' : 'flip_front';
      beginCardStopwatch();
      renderPlayScreen();
    }
  }

  function beginCardStopwatch() {
    session.cardStartMs = performance.now();
    clearInterval(cardTimerId);
    cardTimerId = setInterval(() => {
      const el = document.getElementById('live-stopwatch');
      if (!el) return;
      const sec = (performance.now() - session.cardStartMs) / 1000;
      el.textContent = sec.toFixed(1).padStart(4, '0') + 's';
      el.style.background = sec <= 3.8 ? '#6EE7B7' : sec <= 6.5 ? '#FDE047' : '#FDA4AF';
    }, 100);
  }

  function recordCardResult(grade, secNum) {
    const card = session.currentCard;
    session.lastUndo = {
      card,
      sec: secNum,
      prevStreak: session.streak,
      prevRoundBest: session.roundBestStreak,
      prevGlobalBest: state.bestStreak,
      prevTotal: state.totalAnswered,
      prevLives: session.lives,
      prevCardRec: card.isLive ? undefined : (state.cards[card.id] ? { ...state.cards[card.id] } : null)
    };
    session.history.push({ card, grade, sec: secNum });
    state.totalAnswered++;

    if (grade === 'fast') {
      session.streak++;
      if (session.streak > session.roundBestStreak) session.roundBestStreak = session.streak;
      if (session.streak > state.bestStreak) state.bestStreak = session.streak;
      if (session.streak > 0 && session.streak % 5 === 0) {
        SFX.streak();
        fireConfetti(32);
      } else {
        SFX.fast();
      }
    } else if (grade === 'slow') {
      SFX.slow();
    } else {
      session.streak = 0;
      if (session.format === 'survival') {
        session.lives = Math.max(0, session.lives - 1);
        const hPill = document.getElementById('play-hearts-pill');
        if (hPill) {
          hPill.classList.remove('heart-shake');
          void hPill.offsetWidth;
          hPill.classList.add('heart-shake');
        }
      }
      SFX.missed();
    }

    // Persistent mastery for fixed cards
    if (!card.isLive) {
      const prev = state.cards[card.id] || { status: 'new', fastStreak: 0, bestSec: null };
      if (grade === 'fast') {
        prev.fastStreak = (prev.fastStreak || 0) + 1;
        prev.status = prev.fastStreak >= 2 ? 'mastered' : 'learning';
        if (prev.bestSec === null || secNum < prev.bestSec) prev.bestSec = Number(secNum.toFixed(1));
      } else if (grade === 'slow') {
        prev.fastStreak = 0;
        prev.status = 'weak';
        if (prev.bestSec === null || secNum < prev.bestSec) prev.bestSec = Number(secNum.toFixed(1));
      } else {
        prev.fastStreak = 0;
        prev.status = 'weak';
      }
      state.cards[card.id] = prev;
    }

    // Smart Cram Re-Queue: slow/missed during a Mini-Table Cram gets 1 retry 2 cards later
    if (session.cramPackId && grade !== 'fast' && session.remainingCustom) {
      const tries = session.cramRetries[card.id] || 0;
      if (tries < 1) {
        session.cramRetries[card.id] = tries + 1;
        const insertAt = Math.min(session.remainingCustom.length, 2);
        session.remainingCustom.splice(insertAt, 0, card);
        session.targetCount++;
      }
    }

    saveState();
  }

  function undoLastCoachGrade() {
    if (!session || !session.lastUndo || session.mode !== 'coach' || session.phase !== 'breather') return;
    const u = session.lastUndo;
    if (session.remainingCustom && session.currentCard) {
      session.remainingCustom.unshift(session.currentCard);
    }
    session.history.pop();
    session.streak = u.prevStreak;
    session.roundBestStreak = u.prevRoundBest;
    state.bestStreak = u.prevGlobalBest;
    state.totalAnswered = u.prevTotal;
    session.lives = u.prevLives;
    if (!u.card.isLive) {
      if (u.prevCardRec === null) delete state.cards[u.card.id];
      else if (u.prevCardRec) state.cards[u.card.id] = u.prevCardRec;
    }
    session.index = Math.max(1, session.index - 1);
    session.currentCard = u.card;
    session.lockedSec = u.sec;
    session.phase = 'locked';
    session.lastUndo = null;
    saveState();
    SFX.tap();
    renderPlayScreen();
  }

  function finishRound(endedEarly = false) {
    clearTimers();
    if (!session || session.history.length === 0) {
      showHome();
      return;
    }
    session.endedEarly = endedEarly;

    // Update 3-Life Survival high score (counts even when ending early cleanly!)
    if (session.format === 'survival') {
      const solved = session.history.filter(h => h.grade !== 'missed').length;
      if (solved > (state.bestSurvival || 0)) {
        state.bestSurvival = solved;
        session.newSurvivalRecord = true;
      }
    }

    // Mark Mini-Table Completed upon finishing a Cram round (not if bailed out after 1 card!)
    if (session.cramPackId && !endedEarly) {
      if (!state.learnedPacks.includes(session.cramPackId)) {
        state.learnedPacks.push(session.cramPackId);
      }
      // Advance active study selection sequentially to the exact next unlearned table!
      const nextPack = getNextUnlearnedPack(session.cramPackId);
      if (nextPack) {
        loadPackIntoActiveState(nextPack.id);
      }
    }

    saveState();
    SFX.finish();
    fireConfetti(session.newSurvivalRecord ? 80 : 55);
    renderSummaryScreen();
    showScreen('screen-summary');
  }

  // ==========================================================================
  // SCREEN NAVIGATION & HOME RENDERING
  // ==========================================================================
  function showScreen(id) {
    ['screen-home', 'screen-study', 'screen-play', 'screen-summary', 'screen-basics-play', 'screen-cheatsheet'].forEach(s => {
      document.getElementById(s)?.classList.toggle('hidden', s !== id);
    });
  }

  function showHome() {
    clearTimers();
    session = null;
    renderHomeScreen();
    showScreen('screen-home');
  }

  window.GMAT_APP = {
    showHome,
    showBasicsHome: () => {
      state.homeTab = 'basics';
      saveState();
      showHome();
    },
    openBasicsTopic: (topicId) => {
      state.homeTab = 'basics';
      saveState();
      showHome();
      if (window.GMAT_BASICS && window.GMAT_BASICS.selectTopic) {
        window.GMAT_BASICS.selectTopic(topicId);
      }
    },
    openLearnTab: () => {
      state.homeTab = 'study';
      saveState();
      showHome();
    },
    startCustomGmatRound: (cards) => {
      startRound({ customCards: cards });
    }
  };

  function renderHomeScreen() {
    document.getElementById('btn-mute').textContent = state.muted ? '🔇' : '🔊';

    const totalFixed = window.FIXED_CARDS.length;
    const totalMastered = window.FIXED_CARDS.filter(c => state.cards[c.id]?.status === 'mastered').length;
    document.getElementById('mastery-pill').textContent = `🏆 ${totalMastered}/${totalFixed}`;

    const isBasics = state.homeTab === 'basics';
    const isStudy = state.homeTab === 'study';
    const isPlay = !isBasics && !isStudy;

    document.getElementById('nav-tab-basics').classList.toggle('active', isBasics);
    document.getElementById('nav-tab-play').classList.toggle('active', isPlay);
    document.getElementById('nav-tab-study').classList.toggle('active', isStudy);

    document.getElementById('panel-basics-hub').classList.toggle('hidden', !isBasics);
    document.getElementById('panel-play-setup').classList.toggle('hidden', !isPlay);
    document.getElementById('panel-study-hub').classList.toggle('hidden', !isStudy);

    if (isBasics) {
      if (window.GMAT_BASICS) window.GMAT_BASICS.renderHub();
      return;
    }

    if (isStudy) {
      renderStudyHub();
      return;
    }

    // 1. Players mode switch
    document.getElementById('tab-mode-solo').className = 'mode-tab ' + (state.mode === 'solo' ? 'active-solo' : '');
    document.getElementById('tab-mode-coach').className = 'mode-tab ' + (state.mode === 'coach' ? 'active-mom' : '');

    // Compact Solo input toggle
    const soloWrap = document.getElementById('solo-style-wrap');
    soloWrap.classList.toggle('hidden', state.mode !== 'solo');
    document.getElementById('btn-solo-style-toggle').textContent = state.soloStyle === 'hybrid'
      ? '🔢 Type + Flip (switch to Flip Only)'
      : '🃏 Flip All Cards (switch to Type + Flip)';

    // 2. Game Format & Dynamic Slider / Survival Box
    ['cards', 'timed', 'survival'].forEach(f => {
      document.getElementById('fmt-' + f).classList.toggle('selected', state.format === f);
    });
    document.getElementById('slider-cards-box').classList.toggle('hidden', state.format !== 'cards');
    document.getElementById('slider-timed-box').classList.toggle('hidden', state.format !== 'timed');
    document.getElementById('survival-info-box').classList.toggle('hidden', state.format !== 'survival');

    document.getElementById('cards-slider').value = state.cardCount;
    document.getElementById('cards-slider-val').textContent = `${state.cardCount} Cards`;
    document.getElementById('timed-slider').value = state.timeMinutes;
    document.getElementById('timed-slider-val').textContent = `${state.timeMinutes} Min`;
    document.getElementById('survival-best-label').textContent = `Best Run: ${state.bestSurvival || 0} solved 🔥`;

    // 3. Card Pool Bar + 6 Decks
    const weakCards = getWeakCardPool();
    const learnedInfo = getLearnedCardsAndLiveDecks();

    if (state.cardPool === 'weak' && weakCards.length === 0) {
      state.cardPool = 'all';
    }

    const weakPill = document.getElementById('pool-weak');
    weakPill.classList.toggle('hidden', weakCards.length === 0);
    weakPill.textContent = `🔴 Weak (${weakCards.length})`;

    ['all', 'learned', 'live', 'weak'].forEach(p => {
      document.getElementById('pool-' + p).classList.toggle('active', state.cardPool === p);
    });

    const showDecks = state.cardPool === 'all' || state.cardPool === 'live';
    document.getElementById('btn-select-all').classList.toggle('hidden', !showDecks);
    document.getElementById('deck-grid').classList.toggle('hidden', !showDecks);
    const poolSummary = document.getElementById('pool-summary-card');
    poolSummary.classList.toggle('hidden', showDecks);

    const descEl = document.getElementById('pool-desc-line');
    if (state.cardPool === 'all') {
      descEl.textContent = 'Smart mix of memorized reflexes & live generated drills across your chosen decks.';
    } else if (state.cardPool === 'live') {
      descEl.textContent = '100% infinite freshly generated numbers every card — zero memorized repeat cards!';
    } else if (state.cardPool === 'learned') {
      descEl.textContent = 'Quizzes only from the bite-sized tables you completed in 📚 Learn.';
    } else {
      descEl.textContent = 'Targeted repair round focusing strictly on cards previously marked Slow or Missed.';
    }

    if (showDecks) {
      const grid = document.getElementById('deck-grid');
      grid.innerHTML = '';
      window.GMAT_DECKS.forEach(d => {
        const isOn = state.selectedDecks.includes(d.id);
        const st = getDeckStats(d.id);
        const pct = st.total > 0 ? Math.round((st.mastered / st.total) * 100) : 100;

        const btn = document.createElement('button');
        btn.className = 'deck-card' + (isOn ? '' : ' off');
        btn.style.background = d.color;
        btn.innerHTML = `
          <div>
            <div class="deck-top">
              <span class="deck-emoji">${d.emoji}</span>
              <span class="deck-check">✓</span>
            </div>
            <div class="deck-name">${d.name}</div>
            <div class="deck-sub">${d.sub}</div>
          </div>
          ${state.cardPool === 'live' ? `
            <div class="deck-meter-wrap">
              <span class="deck-stat">🎲 ${st.liveCount} live generator${st.liveCount === 1 ? '' : 's'}</span>
            </div>
          ` : `
            <div class="deck-meter-wrap">
              <div class="deck-meter"><div class="deck-meter-fill" style="width:${pct}%"></div></div>
              <span class="deck-stat mono">${st.mastered}/${st.total}</span>
            </div>
          `}
        `;
        btn.onclick = () => {
          SFX.tap();
          if (state.selectedDecks.includes(d.id)) {
            if (state.selectedDecks.length > 1) {
              state.selectedDecks = state.selectedDecks.filter(x => x !== d.id);
            }
          } else {
            state.selectedDecks.push(d.id);
          }
          saveState();
          renderHomeScreen();
        };
        grid.appendChild(btn);
      });
    } else if (state.cardPool === 'learned') {
      if (state.learnedPacks.length === 0) {
        poolSummary.innerHTML = `
          <div style="font-size:32px;">📚</div>
          <div style="font-size:16px; font-weight:900;">No Completed Tables Yet</div>
          <div style="font-size:12.5px; font-weight:700; color:var(--muted); max-width:300px;">
            Finish your first bite-sized table in <strong>Learn</strong> and it will automatically unlock here!
          </div>
          <button id="btn-goto-learn" class="ink-btn-sm" style="margin-top:6px; padding:10px 16px; background:var(--c-arithmetic); font-size:13px;">
            Open 📚 Learn Tables →
          </button>
        `;
        document.getElementById('btn-goto-learn').onclick = () => {
          SFX.tap(); state.homeTab = 'study'; saveState(); renderHomeScreen();
        };
      } else {
        poolSummary.innerHTML = `
          <div style="font-size:32px;">✅</div>
          <div style="font-size:17px; font-weight:900;">${state.learnedPacks.length} / ${(window.STUDY_PACKS || []).length} Tables Unlocked</div>
          <div style="font-size:12.5px; font-weight:700; color:var(--muted); max-width:320px;">
            Drawing from <strong>${learnedInfo.cards.length} learned cards</strong>${learnedInfo.liveDecks.length > 0 ? ' + linked live drills' : ''}, automatically weighting your weak spots.
          </div>
        `;
      }
    } else if (state.cardPool === 'weak') {
      poolSummary.innerHTML = `
        <div style="font-size:32px;">🎯</div>
        <div style="font-size:17px; font-weight:900;">${weakCards.length} Weak-Spot Card${weakCards.length === 1 ? '' : 's'} Ready</div>
        <div style="font-size:12.5px; font-weight:700; color:var(--muted); max-width:320px;">
          Every card you previously missed or solved slowly — clear them fast twice to promote them to Mastered!
        </div>
      `;
    }

    // 4. Start Button Label
    const modeWord = state.mode === 'coach' ? '2-Player' : 'Solo';
    const ctaText = state.format === 'survival'
      ? `Start 3-Life Survival (${modeWord}) →`
      : state.format === 'timed'
        ? `Start ${state.timeMinutes}-Min Timed (${modeWord}) →`
        : `Start ${state.cardCount}-Card ${modeWord} →`;
    document.getElementById('btn-start-round').textContent = ctaText;
  }

  // ==========================================================================
  // PLAY SCREEN HUD & RENDERING
  // ==========================================================================
  function updatePlayTopHUD() {
    if (!session) return;
    const counterPill = document.getElementById('play-counter-pill');
    const heartsPill = document.getElementById('play-hearts-pill');
    const progressTrack = document.getElementById('play-progress-track');
    const fill = document.getElementById('play-progress-fill');
    const deck = deckMap[session.currentCard?.deck] || window.GMAT_DECKS[0];

    if (session.format === 'survival') {
      heartsPill.classList.remove('hidden');
      heartsPill.textContent = '❤️'.repeat(session.lives) + '🖤'.repeat(session.maxLives - session.lives);
      const solved = session.history.filter(h => h.grade !== 'missed').length;
      counterPill.textContent = `Solved: ${solved}`;
      progressTrack.classList.add('hidden');
    } else if (session.format === 'timed') {
      heartsPill.classList.add('hidden');
      progressTrack.classList.remove('hidden');
      const sLeft = Math.max(0, session.secondsLeft);
      const m = Math.floor(sLeft / 60);
      const s = String(sLeft % 60).padStart(2, '0');
      counterPill.textContent = `⏱ ${m}:${s}`;
      counterPill.style.background = sLeft <= 15 ? '#FDA4AF' : '#FFFFFF';
      fill.style.background = sLeft <= 15 ? '#FDA4AF' : deck.color;
      fill.style.width = `${Math.max(3, (sLeft / session.totalSeconds) * 100)}%`;
    } else {
      heartsPill.classList.add('hidden');
      progressTrack.classList.remove('hidden');
      counterPill.style.background = '#FFFFFF';
      counterPill.textContent = `Card ${session.index} / ${session.targetCount}`;
      fill.style.background = deck.color;
      const doneCount = session.phase === 'breather' ? session.index - 1 : session.index;
      fill.style.width = `${Math.min(100, Math.max(5, (doneCount / session.targetCount) * 100))}%`;
    }

    document.getElementById('play-streak-pill').textContent = `🔥 ${session.streak}`;
    document.getElementById('btn-play-mute').textContent = state.muted ? '🔇' : '🔊';
  }

  function renderPlayScreen() {
    if (!session || !session.currentCard) return;
    const card = session.currentCard;
    const deck = deckMap[card.deck] || window.GMAT_DECKS[0];

    updatePlayTopHUD();

    const stage = document.getElementById('play-stage');
    stage.innerHTML = '';

    // ------------------------------------------------------------------------
    // 2-PLAYER COACH MODE: 3-TAP FLOW (Breather → Live Stopwatch → Frozen Grade)
    // ------------------------------------------------------------------------
    if (session.mode === 'coach') {
      if (session.phase === 'breather') {
        const lastEntry = session.history[session.history.length - 1];
        const lastNote = lastEntry
          ? `Last card: ${lastEntry.sec.toFixed(1)}s (${lastEntry.grade.toUpperCase()})`
          : `Coach holds the screen · Tap when both players are ready`;

        const wrap = document.createElement('div');
        wrap.className = 'pop-in';
        wrap.style.cssText = 'flex:1; display:flex; flex-direction:column; gap:10px;';
        wrap.innerHTML = `
          <div class="undo-row">
            <span style="font-size:12.5px; font-weight:800; color:var(--muted);">
              ${escapeHtml(lastNote)}
            </span>
            ${session.lastUndo ? `<button id="btn-coach-undo" class="undo-pill">↩ Undo <span class="kbd-hint">Z</span></button>` : ''}
          </div>
          <button id="btn-coach-draw" class="card-back" style="background-color:${deck.color};">
            <div class="card-back-inner">
              <div class="ink-pill" style="background:${deck.soft}; margin-bottom:10px;">
                <span>${deck.emoji}</span>
                <span>${escapeHtml(deck.name)}</span>
              </div>
              <div style="font-size:40px; line-height:1; margin:6px 0 10px;">🃏</div>
              <div style="font-size:20px; font-weight:900; letter-spacing:-0.02em; text-transform:uppercase;">
                Tap to Draw Card ${session.index}
              </div>
              <div style="font-size:12.5px; font-weight:700; color:var(--muted); margin-top:5px;">
                Flips card up &amp; starts stopwatch <span class="kbd-hint">Space</span>
              </div>
            </div>
          </button>
        `;
        stage.appendChild(wrap);
        if (session.lastUndo) {
          document.getElementById('btn-coach-undo').onclick = undoLastCoachGrade;
        }
        document.getElementById('btn-coach-draw').onclick = () => {
          SFX.draw();
          session.phase = 'live';
          beginCardStopwatch();
          renderPlayScreen();
        };
        return;
      }

      if (session.phase === 'live') {
        const spoken = card.momSay || card.prompt;
        const showMathSub = card.momSay && card.momSay !== card.prompt;

        const wrap = document.createElement('div');
        wrap.className = 'pop-in';
        wrap.style.cssText = 'flex:1; display:flex; flex-direction:column;';
        wrap.innerHTML = `
          <div class="active-card">
            <div>
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:12px;">
                <span class="ink-pill" style="background:${deck.color};">${deck.emoji} ${escapeHtml(deck.name)}</span>
                <span id="live-stopwatch" class="ink-pill mono" style="background:#6EE7B7; font-size:14px;">00.0s</span>
              </div>
              <div class="ask-tag">🗣️ Ask Out Loud</div>
              <div class="question-main">${escapeHtml(spoken)}</div>
              ${showMathSub ? `<div class="question-sub mono">${escapeHtml(card.prompt)}</div>` : ''}
            </div>

            <div>
              <div class="answer-banner">
                <span class="answer-label">✅ Answer<br><span style="font-size:9.5px; opacity:0.8;">(Coach Only)</span></span>
                <span class="answer-val">${escapeHtml(card.answer)}</span>
              </div>

              <div style="margin-top:11px;">
                <button id="btn-peek-tip" class="ink-btn-sm" style="background:var(--paper); padding:6px 11px; font-size:12px;">
                  ${session.hintPeeked ? '💡 Hide Coach Tip' : '💡 Stuck? Peek Coach Tip'} <span class="kbd-hint">H</span>
                </button>
                <div id="live-coach-box" class="coach-box ${session.hintPeeked ? '' : 'hidden'}">
                  <div class="coach-title">💡 Coach Tip</div>
                  <div class="coach-text">${escapeHtml(card.tip)}</div>
                </div>
              </div>
            </div>
          </div>

          <button id="btn-coach-lock" class="ink-btn" style="width:100%; padding:17px; background:#FDA4AF; font-size:16px; text-transform:uppercase; letter-spacing:0.03em;">
            ⏹ Stop — Answered! <span class="kbd-hint">Space</span>
          </button>
        `;
        stage.appendChild(wrap);

        document.getElementById('btn-peek-tip').onclick = () => {
          SFX.tap();
          session.hintPeeked = !session.hintPeeked;
          document.getElementById('live-coach-box').classList.toggle('hidden', !session.hintPeeked);
          document.getElementById('btn-peek-tip').innerHTML = (session.hintPeeked
            ? '💡 Hide Coach Tip'
            : '💡 Stuck? Peek Coach Tip') + ' <span class="kbd-hint">H</span>';
        };

        document.getElementById('btn-coach-lock').onclick = () => {
          SFX.lock();
          clearInterval(cardTimerId);
          session.lockedSec = Math.max(0.2, (performance.now() - session.cardStartMs) / 1000);
          session.phase = 'locked';
          renderPlayScreen();
        };
        return;
      }

      if (session.phase === 'locked') {
        const isFastTime = session.lockedSec <= 4.0;
        const badgeBg = isFastTime ? '#6EE7B7' : '#FDE047';
        const badgeTag = isFastTime ? '⚡ Fast Pace' : '🐢 > 4s Pace';

        const wrap = document.createElement('div');
        wrap.className = 'pop-in';
        wrap.style.cssText = 'flex:1; display:flex; flex-direction:column;';
        wrap.innerHTML = `
          <div class="active-card">
            <div>
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;">
                <span class="ink-pill" style="background:${deck.color};">${deck.emoji} ${escapeHtml(deck.name)}</span>
                <span class="ink-pill mono" style="background:${badgeBg}; font-size:13.5px;">
                  ⏱ ${session.lockedSec.toFixed(1)}s · ${badgeTag}
                </span>
              </div>
              <div style="font-size:18px; font-weight:900; line-height:1.25; margin-top:4px;">
                ${escapeHtml(card.prompt)}
              </div>
              <div class="answer-banner" style="margin-top:10px;">
                <span class="answer-label">✅ Answer</span>
                <span class="answer-val">${escapeHtml(card.answer)}</span>
              </div>
            </div>

            <div class="coach-box">
              <div class="coach-title">💡 Shortcut / Pattern</div>
              <div class="coach-text">${escapeHtml(card.tip)}</div>
            </div>
          </div>

          <div style="font-size:11px; font-weight:900; text-transform:uppercase; letter-spacing:0.07em; color:var(--muted); text-align:center; margin-bottom:8px;">
            How did they do? (Timer Stopped)
          </div>
          <div class="grade-grid">
            <button id="grade-missed" class="ink-btn grade-btn" style="background:var(--missed);">
              <span style="font-size:18px;">❌</span>
              <span>Missed <span class="kbd-hint">1</span></span>
            </button>
            <button id="grade-slow" class="ink-btn grade-btn ${!isFastTime ? 'suggested' : ''}" style="background:var(--slow);">
              ${!isFastTime ? '<span class="suggest-pill">Suggested</span>' : ''}
              <span style="font-size:18px;">🐢</span>
              <span>Slow <span class="kbd-hint">2</span></span>
            </button>
            <button id="grade-fast" class="ink-btn grade-btn ${isFastTime ? 'suggested' : ''}" style="background:var(--fast);">
              ${isFastTime ? '<span class="suggest-pill">Suggested</span>' : ''}
              <span style="font-size:18px;">✅</span>
              <span>Fast! <span class="kbd-hint">3</span></span>
            </button>
          </div>
        `;
        stage.appendChild(wrap);

        document.getElementById('grade-missed').onclick = () => { recordCardResult('missed', session.lockedSec); prepareNextCard(); };
        document.getElementById('grade-slow').onclick = () => { recordCardResult('slow', session.lockedSec); prepareNextCard(); };
        document.getElementById('grade-fast').onclick = () => { recordCardResult('fast', session.lockedSec); prepareNextCard(); };
        return;
      }
    }

    // ------------------------------------------------------------------------
    // SOLO MODE: SMART HYBRID (Auto-Advance Keyboard/Keypad + Tap-to-Flip)
    // ------------------------------------------------------------------------
    if (session.mode === 'solo') {
      if (session.phase === 'keypad') {
        const allowNeg = String(card.numAnswer).startsWith('-');
        const allowDot = String(card.numAnswer).includes('.');
        const unitLabel = card.unit ? ` ${card.unit}` : '';
        const onDesktop = isDesktopWide();
        const hidePadOnDesktop = onDesktop && !session.showDesktopPad;

        const wrap = document.createElement('div');
        wrap.className = 'pop-in';
        wrap.style.cssText = 'flex:1; display:flex; flex-direction:column; justify-content:space-between;';
        wrap.innerHTML = `
          <div class="ink-box ${onDesktop ? 'desktop-solo-stage' : ''}" style="padding:18px; margin-bottom:10px; text-align:center;">
            <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
              <span class="ink-pill" style="background:${deck.color};">${deck.emoji} ${escapeHtml(deck.name)}</span>
              <span id="live-stopwatch" class="ink-pill mono" style="background:#6EE7B7; font-size:13.5px;">00.0s</span>
            </div>
            <div style="font-size:${onDesktop ? '36px' : '25px'}; font-weight:900; line-height:1.18; margin:${onDesktop ? '18px 0 14px' : '8px 0 6px'};">
              ${escapeHtml(card.prompt)}
            </div>
            <div id="solo-num-box" class="solo-display mono" style="${onDesktop ? 'font-size:32px; padding:13px 24px; min-width:200px;' : ''}">
              <span id="solo-typed-text">${session.typedVal || '_'}</span><span style="opacity:0.55; font-size:18px;">${escapeHtml(unitLabel)}</span>
            </div>
            ${onDesktop ? `
              <div style="font-size:12px; font-weight:800; color:var(--muted); margin-top:10px;">
                ⌨️ Type digits on your keyboard — auto-advances the instant it matches!
              </div>
            ` : ''}
            <div style="display:flex; justify-content:center; align-items:center; gap:8px; margin-top:12px; flex-wrap:wrap;">
              <button id="btn-solo-hint" class="ink-btn-sm" style="background:var(--paper); padding:6px 12px; font-size:12px;">💡 Hint <span class="kbd-hint">H</span></button>
              <button id="btn-solo-reveal" class="ink-btn-sm" style="background:var(--c-traps-soft); padding:6px 12px; font-size:12px;">👀 Reveal <span class="kbd-hint">Enter</span></button>
              ${onDesktop ? `<button id="btn-toggle-dt-pad" class="mini-link" style="font-size:11.5px;">${hidePadOnDesktop ? '🔢 Show Keypad' : '🙈 Hide Keypad'}</button>` : ''}
            </div>
            <div id="solo-hint-box" class="coach-box ${session.hintPeeked ? '' : 'hidden'}" style="text-align:left; margin-top:11px;">
              <div class="coach-text" style="font-size:13px;">${escapeHtml(card.tip)}</div>
            </div>
          </div>

          <div class="keypad-grid ${hidePadOnDesktop ? 'desktop-hidden-pad' : ''}">
            ${['1','2','3','4','5','6','7','8','9'].map(n =>
              `<button class="key-btn" data-key="${n}">${n}</button>`
            ).join('')}
            <button class="key-btn" data-key="${allowNeg ? '-' : (allowDot ? '.' : 'C')}" style="background:var(--paper); font-size:18px;">
              ${allowNeg ? '±' : (allowDot ? '.' : 'C')}
            </button>
            <button class="key-btn" data-key="0">0</button>
            <button class="key-btn" data-key="BACK" style="background:var(--c-traps-soft); font-size:18px;">⌫</button>
          </div>
        `;
        stage.appendChild(wrap);

        const dtPadBtn = document.getElementById('btn-toggle-dt-pad');
        if (dtPadBtn) {
          dtPadBtn.onclick = () => {
            session.showDesktopPad = !session.showDesktopPad;
            renderPlayScreen();
          };
        }

        document.getElementById('btn-solo-hint').onclick = () => {
          SFX.tap();
          session.hintPeeked = !session.hintPeeked;
          document.getElementById('solo-hint-box').classList.toggle('hidden', !session.hintPeeked);
        };

        document.getElementById('btn-solo-reveal').onclick = () => {
          SFX.lock();
          clearInterval(cardTimerId);
          session.lockedSec = Math.max(0.2, (performance.now() - session.cardStartMs) / 1000);
          session.phase = 'flip_back';
          renderPlayScreen();
        };

        stage.querySelectorAll('.key-btn').forEach(btn => {
          btn.onclick = () => handleSoloKey(btn.dataset.key);
        });
        return;
      }

      if (session.phase === 'flip_front') {
        const wrap = document.createElement('div');
        wrap.className = 'pop-in';
        wrap.style.cssText = 'flex:1; display:flex; flex-direction:column;';
        wrap.innerHTML = `
          <button id="btn-flip-card" class="active-card" style="width:100%; text-align:left; cursor:pointer;">
            <div style="width:100%;">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:14px;">
                <span class="ink-pill" style="background:${deck.color};">${deck.emoji} ${escapeHtml(deck.name)}</span>
                <span id="live-stopwatch" class="ink-pill mono" style="background:#6EE7B7; font-size:14px;">00.0s</span>
              </div>
              <div class="ask-tag">Solve in Your Head</div>
              <div class="question-main" style="margin-top:14px;">${escapeHtml(card.prompt)}</div>
            </div>
            <div style="width:100%; text-align:center; padding:12px; border-radius:14px; background:var(--paper); border:2px dashed var(--ink); font-size:13px; font-weight:800;">
              👆 Tap Card to Flip &amp; Lock Time <span class="kbd-hint">Space</span>
            </div>
          </button>
        `;
        stage.appendChild(wrap);
        document.getElementById('btn-flip-card').onclick = () => {
          SFX.lock();
          clearInterval(cardTimerId);
          session.lockedSec = Math.max(0.2, (performance.now() - session.cardStartMs) / 1000);
          session.phase = 'flip_back';
          renderPlayScreen();
        };
        return;
      }

      if (session.phase === 'flip_back') {
        const isFastTime = session.lockedSec <= 4.0 && !session.hintPeeked;
        const wrap = document.createElement('div');
        wrap.className = 'pop-in';
        wrap.style.cssText = 'flex:1; display:flex; flex-direction:column;';
        wrap.innerHTML = `
          <div class="active-card">
            <div>
              <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                <span class="ink-pill" style="background:${deck.color};">${deck.emoji} ${escapeHtml(deck.name)}</span>
                <span class="ink-pill mono" style="background:${isFastTime ? '#6EE7B7' : '#FDE047'};">⏱ ${session.lockedSec.toFixed(1)}s</span>
              </div>
              <div style="font-size:19px; font-weight:900;">${escapeHtml(card.prompt)}</div>
              <div class="answer-banner" style="margin-top:12px;">
                <span class="answer-label">✅ Answer</span>
                <span class="answer-val">${escapeHtml(card.answer)}</span>
              </div>
            </div>
            <div class="coach-box">
              <div class="coach-title">💡 Shortcut / Pattern</div>
              <div class="coach-text">${escapeHtml(card.tip)}</div>
            </div>
          </div>

          <div class="grade-grid">
            <button id="solo-g-missed" class="ink-btn grade-btn" style="background:var(--missed);">
              <span style="font-size:18px;">❌</span><span>Missed <span class="kbd-hint">1</span></span>
            </button>
            <button id="solo-g-slow" class="ink-btn grade-btn ${!isFastTime ? 'suggested' : ''}" style="background:var(--slow);">
              <span style="font-size:18px;">🐢</span><span>Slow <span class="kbd-hint">2</span></span>
            </button>
            <button id="solo-g-fast" class="ink-btn grade-btn ${isFastTime ? 'suggested' : ''}" style="background:var(--fast);">
              <span style="font-size:18px;">✅</span><span>Fast! <span class="kbd-hint">3</span></span>
            </button>
          </div>
        `;
        stage.appendChild(wrap);
        document.getElementById('solo-g-missed').onclick = () => { recordCardResult('missed', session.lockedSec); prepareNextCard(); };
        document.getElementById('solo-g-slow').onclick = () => { recordCardResult('slow', session.lockedSec); prepareNextCard(); };
        document.getElementById('solo-g-fast').onclick = () => { recordCardResult('fast', session.lockedSec); prepareNextCard(); };
      }
    }
  }

  function handleSoloKey(k) {
    if (!session || session.phase !== 'keypad' || session.keypadSolving) return;
    const target = String(session.currentCard.numAnswer);

    if (k === 'C') {
      session.typedVal = '';
    } else if (k === 'BACK') {
      session.typedVal = session.typedVal.slice(0, -1);
    } else if (k === '-') {
      session.typedVal = session.typedVal.startsWith('-')
        ? session.typedVal.slice(1)
        : '-' + session.typedVal;
    } else if (k === '.') {
      if (!session.typedVal.includes('.')) {
        session.typedVal = (session.typedVal || '0') + '.';
      }
    } else if (/^\d$/.test(k)) {
      if (session.typedVal.length < 7) session.typedVal += k;
    }

    const txtEl = document.getElementById('solo-typed-text');
    if (txtEl) txtEl.textContent = session.typedVal || '_';

    const validTargets = [target].concat(session.currentCard.altNumAnswers || []);
    if (validTargets.includes(session.typedVal)) {
      session.keypadSolving = true;
      clearInterval(cardTimerId);
      const sec = Math.max(0.2, (performance.now() - session.cardStartMs) / 1000);
      const box = document.getElementById('solo-num-box');
      if (box) box.classList.add('correct');
      if (txtEl) txtEl.textContent = session.typedVal + ' ✓';

      const grade = (sec <= 4.2 && !session.hintPeeked) ? 'fast' : 'slow';
      recordCardResult(grade, sec);
      setTimeout(() => {
        prepareNextCard();
      }, 310);
    } else {
      SFX.tap();
    }
  }

  // ==========================================================================
  // FULL LAPTOP KEYBOARD CONTROLLER
  // ==========================================================================
  window.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') {
      if (e.key === 'Escape') document.activeElement.blur();
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    const modal = document.getElementById('modal-sync');
    if (modal && !modal.classList.contains('hidden')) {
      if (e.key === 'Escape') { e.preventDefault(); modal.classList.add('hidden'); }
      return;
    }

    // 1. Active Quiz Session Shortcuts
    if (session) {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (session.history.length > 0) finishRound(true);
        else showHome();
        return;
      }
      if (session.mode === 'solo' && session.phase === 'keypad') {
        if (e.key >= '0' && e.key <= '9') { e.preventDefault(); handleSoloKey(e.key); }
        else if (e.key === '.') { e.preventDefault(); handleSoloKey('.'); }
        else if (e.key === '-') { e.preventDefault(); handleSoloKey('-'); }
        else if (e.key === 'Backspace') { e.preventDefault(); handleSoloKey('BACK'); }
        else if (e.key === 'c' || e.key === 'C') { e.preventDefault(); handleSoloKey('C'); }
        else if (e.key === 'h' || e.key === 'H') { e.preventDefault(); document.getElementById('btn-solo-hint')?.click(); }
        else if (e.key === 'Enter') { e.preventDefault(); document.getElementById('btn-solo-reveal')?.click(); }
      } else if (session.mode === 'solo' && session.phase === 'flip_front' && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        document.getElementById('btn-flip-card')?.click();
      } else if (session.mode === 'coach' && session.phase === 'breather') {
        if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); document.getElementById('btn-coach-draw')?.click(); }
        else if ((e.key === 'z' || e.key === 'Z' || e.key === 'u' || e.key === 'U') && session.lastUndo) {
          e.preventDefault();
          undoLastCoachGrade();
        }
      } else if (session.mode === 'coach' && session.phase === 'live') {
        if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); document.getElementById('btn-coach-lock')?.click(); }
        else if (e.key === 'h' || e.key === 'H') { e.preventDefault(); document.getElementById('btn-peek-tip')?.click(); }
      } else if (session.phase === 'flip_back' || session.phase === 'locked') {
        const map = session.phase === 'locked'
          ? { '1': 'grade-missed', '2': 'grade-slow', '3': 'grade-fast' }
          : { '1': 'solo-g-missed', '2': 'solo-g-slow', '3': 'solo-g-fast' };
        if (map[e.key]) {
          e.preventDefault();
          document.getElementById(map[e.key])?.click();
        } else if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          document.getElementById(map['3'])?.click();
        }
      }
      return;
    }

    // 2. Study & Cram Mini-Table Keyboard Shortcuts
    const onStudyScreen = !document.getElementById('screen-study').classList.contains('hidden');
    const onDesktopStudyHub = !document.getElementById('screen-home').classList.contains('hidden')
      && state.homeTab === 'study' && isDesktopWide();

    if ((onStudyScreen || onDesktopStudyHub) && activeStudyPackId) {
      if (e.key === 'c' || e.key === 'C') {
        e.preventDefault(); toggleStudyCover();
      } else if (e.key === 's' || e.key === 'S') {
        e.preventDefault(); shuffleStudyRows();
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault(); toggleMarkActivePack();
      } else if (e.key === 'ArrowDown' || e.key === 'j') {
        e.preventDefault(); moveStudyFocus(1);
      } else if (e.key === 'ArrowUp' || e.key === 'k') {
        e.preventDefault(); moveStudyFocus(-1);
      } else if (e.key === ' ' && studyCovered) {
        e.preventDefault();
        const idx = studyFocusIdx >= 0 ? studyFocusIdx : 0;
        studyFocusIdx = idx;
        SFX.tap();
        if (studyPeeked.has(idx)) studyPeeked.delete(idx);
        else studyPeeked.add(idx);
        refreshActiveStudyViews();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (activeStudyRows.length > 0) {
          startRound({ customCards: activeStudyRows, cramPackId: activeStudyPackId, overrideMode: 'solo' });
        }
      } else if (e.key === 'Escape' && onStudyScreen) {
        e.preventDefault(); showHome();
      }
    }
  });

  // ==========================================================================
  // END-OF-ROUND SUMMARY SCREEN (WITH SEQUENTIAL NEXT-TABLE BUTTON)
  // ==========================================================================
  function renderSummaryScreen() {
    const total = session.history.length;
    const fastCount = session.history.filter(h => h.grade === 'fast').length;
    const solvedCount = session.history.filter(h => h.grade !== 'missed').length;
    const avgSec = total > 0
      ? (session.history.reduce((s, h) => s + h.sec, 0) / total).toFixed(1)
      : '0.0';

    const cramPack = session.cramPackId ? packById[session.cramPackId] : null;
    const nextPack = session.cramPackId ? getNextUnlearnedPack(session.cramPackId) : null;

    const emojiEl = document.getElementById('sum-emoji');
    const headEl = document.getElementById('sum-headline');
    const subEl = document.getElementById('sum-subline');
    const fastValEl = document.getElementById('sum-fast');
    const fastLblEl = document.getElementById('sum-fast-lbl');

    if (session.format === 'survival') {
      emojiEl.textContent = session.newSurvivalRecord ? '🏆' : '❤️';
      headEl.textContent = session.newSurvivalRecord
        ? `New Survival Record: ${solvedCount}!`
        : session.endedEarly
          ? `Survival Run Finished (${solvedCount} Solved)`
          : `Survival Over — ${solvedCount} Solved!`;
      const heartsLeft = '❤️'.repeat(session.lives) + '🖤'.repeat(session.maxLives - session.lives);
      subEl.textContent = `${heartsLeft}  ·  All-time Best: ${state.bestSurvival}`;
      fastValEl.textContent = `${solvedCount}`;
      fastLblEl.textContent = 'Total Solved';
    } else if (cramPack && !session.endedEarly) {
      emojiEl.textContent = '🎓';
      headEl.textContent = `"${cramPack.title}" Completed!`;
      subEl.textContent = `Moved to Completed drawer · ${state.learnedPacks.length}/${window.STUDY_PACKS.length} tables done`;
      fastValEl.textContent = `${fastCount}/${total}`;
      fastLblEl.textContent = 'Fast (<4s)';
    } else {
      emojiEl.textContent = fastCount === total ? '🔥' : '🎉';
      headEl.textContent =
        fastCount === total ? 'Flawless Speed Round!' :
        fastCount >= total * 0.75 ? 'Sharp Reflexes!' :
        'Solid Reps — Speed Is Building!';
      subEl.textContent = session.endedEarly ? `Ended early after ${total} cards` : '';
      fastValEl.textContent = `${fastCount}/${total}`;
      fastLblEl.textContent = 'Fast (<4s)';
    }

    document.getElementById('sum-avg').textContent = `${avgSec}s`;
    document.getElementById('sum-streak').textContent = `🔥 ${session.roundBestStreak}`;

    // Sequential Next Table CTA after cramming a Learn table!
    const nextBtn = document.getElementById('btn-sum-next-table');
    if (cramPack && !session.endedEarly && nextPack) {
      nextBtn.classList.remove('hidden');
      nextBtn.textContent = `Next Table: ${nextPack.emoji} ${nextPack.title} →`;
      nextBtn.onclick = () => {
        SFX.tap();
        state.homeTab = 'study';
        saveState();
        openStudyPack(nextPack.id);
      };
    } else {
      nextBtn.classList.add('hidden');
    }

    const leaks = session.history.filter(h => h.grade !== 'fast');
    const reviewWrap = document.getElementById('sum-review-section');
    const reviewList = document.getElementById('sum-review-list');
    const redrillBtn = document.getElementById('btn-sum-redrill');

    reviewList.innerHTML = '';
    if (leaks.length === 0) {
      reviewWrap.classList.add('hidden');
      redrillBtn.classList.add('hidden');
    } else {
      reviewWrap.classList.remove('hidden');
      redrillBtn.classList.remove('hidden');
      redrillBtn.textContent = `🔁 Re-Drill ${leaks.length} Slow / Missed Card${leaks.length === 1 ? '' : 's'}`;
      redrillBtn.onclick = () => {
        const uniqueCards = [];
        const seen = new Set();
        leaks.forEach(l => {
          if (!seen.has(l.card.id)) {
            seen.add(l.card.id);
            uniqueCards.push(l.card);
          }
        });
        startRound({ customCards: uniqueCards, overrideMode: session.mode });
      };

      leaks.forEach(item => {
        const d = deckMap[item.card.deck] || window.GMAT_DECKS[0];
        const badgeColor = item.grade === 'missed' ? '#FDA4AF' : '#FDE047';
        const div = document.createElement('div');
        div.className = 'review-item';
        div.innerHTML = `
          <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:5px;">
            <span class="ink-pill" style="background:${d.color}; font-size:10.5px; padding:2px 8px;">${d.emoji} ${escapeHtml(d.name)}</span>
            <span class="ink-pill mono" style="background:${badgeColor}; font-size:11px; padding:2px 8px;">
              ${item.grade === 'missed' ? '❌ Missed' : '🐢 Slow'} · ${item.sec.toFixed(1)}s
            </span>
          </div>
          <div style="display:flex; align-items:baseline; justify-content:space-between; gap:10px; margin-top:4px;">
            <span style="font-size:15px; font-weight:900;">${escapeHtml(item.card.prompt)}</span>
            <span style="font-size:16px; font-weight:900; color:#065F46;">${escapeHtml(item.card.answer)}</span>
          </div>
          <div style="margin-top:6px; font-size:12.5px; font-weight:700; color:var(--muted); background:var(--paper); padding:7px 9px; border-radius:10px; border:1.5px solid var(--ink);">
            💡 ${escapeHtml(item.card.tip)}
          </div>
        `;
        reviewList.appendChild(div);
      });
    }
  }

  // ==========================================================================
  // DEVICE & PARTNER PROGRESS SYNC (OFFLINE QR CODE + SHARE LINK)
  // ==========================================================================
  function encodeProgressSyncUrl() {
    const packs = window.STUDY_PACKS || [];
    let packMask = 0;
    packs.forEach((p, idx) => {
      if (state.learnedPacks.includes(p.id)) packMask |= (1 << idx);
    });

    const cards = window.FIXED_CARDS;
    const byteLen = Math.ceil(cards.length / 4);
    const bytes = new Uint8Array(byteLen);
    let lastNonZero = -1;
    for (let i = 0; i < cards.length; i++) {
      const st = state.cards[cards[i].id]?.status;
      const code = st === 'weak' ? 1 : st === 'learning' ? 2 : st === 'mastered' ? 3 : 0;
      if (code !== 0) {
        const bIdx = i >>> 2;
        bytes[bIdx] |= (code << ((i & 3) * 2));
        lastNonZero = bIdx;
      }
    }
    const trimmed = bytes.slice(0, lastNonZero + 1);
    let bin = '';
    for (let i = 0; i < trimmed.length; i++) bin += String.fromCharCode(trimmed[i]);
    const b64 = btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    const base = window.location.href.split('#')[0];
    return `${base}#s=${packMask.toString(36)}.${(state.bestStreak || 0).toString(36)}.${b64}.${(state.bestSurvival || 0).toString(36)}`;
  }

  function parseIncomingSyncHash(hash) {
    if (hash.startsWith('#s=')) {
      const parts = hash.slice(3).split('.');
      if (parts.length < 2) return null;
      const packMask = parseInt(parts[0], 36) || 0;
      const best = parseInt(parts[1], 36) || 0;
      let b64 = (parts[2] || '').replace(/-/g, '+').replace(/_/g, '/');
      const bestSurv = parts[3] ? (parseInt(parts[3], 36) || 0) : 0;
      while (b64.length % 4) b64 += '=';
      const bin = b64 ? atob(b64) : '';
      const w = [], l = [], m = [], lp = [];
      (window.STUDY_PACKS || []).forEach((p, idx) => {
        if ((packMask & (1 << idx)) !== 0) lp.push(p.id);
      });
      const cards = window.FIXED_CARDS;
      for (let i = 0; i < cards.length; i++) {
        const bIdx = i >>> 2;
        if (bIdx >= bin.length) break;
        const code = (bin.charCodeAt(bIdx) >>> ((i & 3) * 2)) & 3;
        if (code === 1) w.push(cards[i].id);
        else if (code === 2) l.push(cards[i].id);
        else if (code === 3) m.push(cards[i].id);
      }
      return { w, l, m, lp, b: best, bs: bestSurv };
    }
    if (hash.startsWith('#sync=')) {
      let b64 = hash.slice(6).replace(/-/g, '+').replace(/_/g, '/');
      while (b64.length % 4) b64 += '=';
      return JSON.parse(decodeURIComponent(escape(atob(b64))));
    }
    return null;
  }

  function checkIncomingSyncHash() {
    const hash = window.location.hash || '';
    if (!hash.startsWith('#s=') && !hash.startsWith('#sync=')) return;
    try {
      const payload = parseIncomingSyncHash(hash);
      if (!payload) return;
      const wCount = (payload.w || []).length;
      const mCount = (payload.m || []).length;
      const lpCount = (payload.lp || []).length;

      const modal = document.getElementById('modal-sync');
      document.getElementById('sync-modal-body').innerHTML = `
        <div style="font-size:15px; font-weight:800; line-height:1.45; margin-bottom:14px;">
          Found shared progress with <strong>${lpCount} completed tables</strong>, <strong>${wCount} weak-spot cards</strong>, and <strong>${mCount} mastered cards</strong>.
          Load this onto this device?
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
          <button id="btn-sync-cancel" class="ink-btn" style="padding:12px; background:var(--white);">Cancel</button>
          <button id="btn-sync-apply" class="ink-btn" style="padding:12px; background:var(--c-fdp);">✅ Load Progress</button>
        </div>
      `;
      modal.classList.remove('hidden');

      document.getElementById('btn-sync-cancel').onclick = () => {
        history.replaceState(null, '', window.location.pathname + window.location.search);
        modal.classList.add('hidden');
      };
      document.getElementById('btn-sync-apply').onclick = () => {
        (payload.m || []).forEach(id => { state.cards[id] = { status: 'mastered', fastStreak: 2, bestSec: null }; });
        (payload.l || []).forEach(id => { state.cards[id] = { status: 'learning', fastStreak: 1, bestSec: null }; });
        (payload.w || []).forEach(id => { state.cards[id] = { status: 'weak', fastStreak: 0, bestSec: null }; });
        if (Array.isArray(payload.lp) && payload.lp.length > 0) {
          state.learnedPacks = Array.from(new Set([...state.learnedPacks, ...payload.lp]));
          state.cardPool = 'learned';
        }
        if (payload.b && payload.b > state.bestStreak) state.bestStreak = payload.b;
        if (payload.bs && payload.bs > state.bestSurvival) state.bestSurvival = payload.bs;
        saveState();
        history.replaceState(null, '', window.location.pathname + window.location.search);
        modal.classList.add('hidden');
        SFX.fast();
        renderHomeScreen();
      };
    } catch (e) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  function openStatsAndShareModal() {
    SFX.tap();
    const totalFixed = window.FIXED_CARDS.length;
    const mastered = window.FIXED_CARDS.filter(c => state.cards[c.id]?.status === 'mastered').length;
    const weak = getWeakCardPool().length;
    const syncUrl = encodeProgressSyncUrl();
    const canQr = typeof window.renderQRCode === 'function' && syncUrl.startsWith('http');

    const modal = document.getElementById('modal-sync');
    document.getElementById('sync-modal-body').innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
        <div style="font-size:18px; font-weight:900;">📲 Sync Devices &amp; Stats</div>
        <button id="btn-close-modal" class="icon-btn" style="width:32px; height:32px;">✕</button>
      </div>

      <div class="stat-grid" style="margin-top:8px;">
        <div class="stat-tile" style="background:var(--c-fdp-soft);">
          <div class="stat-num mono">${mastered}/${totalFixed}</div>
          <div class="stat-lbl">Mastered</div>
        </div>
        <div class="stat-tile" style="background:var(--c-traps-soft);">
          <div class="stat-num mono">❤️ ${state.bestSurvival || 0}</div>
          <div class="stat-lbl">Best Survival</div>
        </div>
        <div class="stat-tile" style="background:var(--c-arithmetic-soft);">
          <div class="stat-num mono">✅ ${state.learnedPacks.length}/${window.STUDY_PACKS.length}</div>
          <div class="stat-lbl">Tables Done</div>
        </div>
      </div>

      <div class="ink-box-sm" style="padding:13px; background:var(--white); margin-bottom:12px;">
        <div style="font-size:13px; font-weight:900; margin-bottom:4px;">Carry Progress Across Laptop, Phone &amp; Coach</div>
        <div style="font-size:12px; font-weight:700; color:var(--muted); line-height:1.4; margin-bottom:10px;">
          Scan this QR code with a phone camera (or send the link) to load your completed tables and ${weak} weak-spot cards in 2 seconds — zero accounts needed.
        </div>
        ${canQr ? `
          <div class="qr-wrap">
            <canvas id="sync-qr-canvas" class="qr-canvas"></canvas>
            <span style="font-size:10.5px; font-weight:800; color:var(--muted); margin-top:6px;">📷 Scan with Phone Camera</span>
          </div>
        ` : ''}
        <button id="btn-share-whatsapp" class="ink-btn" style="width:100%; padding:12px; background:var(--c-fdp); font-size:13.5px;">
          📤 Share / Copy Progress Link
        </button>
        <div id="share-toast" class="hidden" style="margin-top:8px; font-size:12px; font-weight:800; color:#065F46; text-align:center;">
          ✅ Link copied! Paste it in Messages, WhatsApp, or Safari.
        </div>
      </div>

      <button id="btn-reset-data" class="mini-link" style="display:block; margin:4px auto 0; color:#BE123C;">
        Reset all saved progress on this device
      </button>
    `;
    modal.classList.remove('hidden');

    if (canQr) {
      try {
        window.renderQRCode(document.getElementById('sync-qr-canvas'), syncUrl);
      } catch (e) {}
    }

    document.getElementById('btn-close-modal').onclick = () => modal.classList.add('hidden');
    document.getElementById('btn-share-whatsapp').onclick = async () => {
      SFX.tap();
      if (navigator.share) {
        try {
          await navigator.share({
            title: 'GMAT SNAP — Sync Progress Link',
            text: 'Open this link to load my latest GMAT SNAP tables & weak spots!',
            url: syncUrl
          });
          return;
        } catch (err) {}
      }
      try { await navigator.clipboard.writeText(syncUrl); } catch (e) {}
      document.getElementById('share-toast').classList.remove('hidden');
    };

    document.getElementById('btn-reset-data').onclick = () => {
      if (confirm('Reset all mastered cards, weak spots, survival record, and completed tables on this device?')) {
        state.cards = {};
        state.learnedPacks = [];
        state.cardPool = 'all';
        state.bestStreak = 0;
        state.bestSurvival = 0;
        state.totalAnswered = 0;
        saveState();
        modal.classList.add('hidden');
        renderHomeScreen();
      }
    };
  }

  function openCheatSheetModal() {
    SFX.tap();
    const modal = document.getElementById('modal-sync');
    let activeFilter = 'all';
    let query = '';

    function getFiltered() {
      return window.FIXED_CARDS.filter(c => {
        if (activeFilter === 'weak') {
          if (state.cards[c.id]?.status !== 'weak') return false;
        } else if (activeFilter !== 'all') {
          if (c.deck !== activeFilter) return false;
        }
        if (query) {
          const hay = (c.prompt + ' ' + c.answer + ' ' + c.tip).toLowerCase();
          if (!hay.includes(query)) return false;
        }
        return true;
      });
    }

    function renderSheet() {
      const items = getFiltered();
      const weakCount = getWeakCardPool().length;

      document.getElementById('sync-modal-body').innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
          <div>
            <div style="font-size:18px; font-weight:900;">📖 Quick Cheat Sheet</div>
            <div style="font-size:11.5px; font-weight:700; color:var(--muted);">${items.length} cards shown · browse or search any shortcut</div>
          </div>
          <button id="btn-close-cheat" class="icon-btn" style="width:32px; height:32px;">✕</button>
        </div>

        <input id="cheat-search-input" class="cheat-search" type="search" placeholder="Search e.g. 91, 5/4, 243, 0.04, SD..." value="${escapeHtml(query)}" />

        <div class="cheat-filters">
          <button class="filter-pill ${activeFilter === 'all' ? 'active' : ''}" data-f="all">All (${window.FIXED_CARDS.length})</button>
          <button class="filter-pill ${activeFilter === 'weak' ? 'active' : ''}" data-f="weak" style="background:var(--c-traps-soft);">🔴 Weak (${weakCount})</button>
          ${window.GMAT_DECKS.map(d => `
            <button class="filter-pill ${activeFilter === d.id ? 'active' : ''}" data-f="${d.id}" style="background:${d.soft};">${d.emoji} ${escapeHtml(d.name)}</button>
          `).join('')}
        </div>

        <div class="cheat-list">
          ${items.length === 0 ? `
            <div class="review-item" style="text-align:center; padding:18px; color:var(--muted); font-weight:800; font-size:13px;">
              ${activeFilter === 'weak' ? 'Zero weak cards yet — nice! Play a round and any missed/slow cards appear here.' : 'No matching cards found.'}
            </div>
          ` : items.map(c => {
            const d = deckMap[c.deck] || window.GMAT_DECKS[0];
            const st = state.cards[c.id]?.status || 'new';
            const dot = st === 'mastered' ? '🟢 Mastered' : st === 'weak' ? '🔴 Weak' : st === 'learning' ? '🟡 Learning' : '⚪ New';
            return `
              <div class="review-item" style="padding:10px 11px;">
                <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:4px;">
                  <span class="ink-pill" style="background:${d.color}; font-size:10px; padding:2px 7px;">${d.emoji} ${escapeHtml(d.name)}</span>
                  <span style="font-size:10.5px; font-weight:800; color:var(--muted);">${dot}</span>
                </div>
                <div style="display:flex; align-items:baseline; justify-content:space-between; gap:8px;">
                  <span style="font-size:14px; font-weight:900;">${escapeHtml(c.prompt)}</span>
                  <span style="font-size:14.5px; font-weight:900; color:#065F46; text-align:right;">${escapeHtml(c.answer)}</span>
                </div>
                <div style="margin-top:4px; font-size:11.5px; font-weight:700; color:var(--muted); line-height:1.35;">
                  💡 ${escapeHtml(c.tip)}
                </div>
              </div>
            `;
          }).join('')}
        </div>

        ${items.length > 0 && (activeFilter !== 'all' || query) ? `
          <button id="btn-drill-filtered" class="ink-btn" style="width:100%; margin-top:10px; padding:11px; background:var(--c-arithmetic); font-size:13px;">
            ⚡ Drill These ${Math.min(items.length, 25)} Cards Now →
          </button>
        ` : ''}
      `;

      document.getElementById('btn-close-cheat').onclick = () => modal.classList.add('hidden');
      const input = document.getElementById('cheat-search-input');
      input.oninput = (e) => {
        query = e.target.value.trim().toLowerCase();
        const pos = e.target.selectionStart;
        renderSheet();
        const fresh = document.getElementById('cheat-search-input');
        if (fresh) { fresh.focus(); fresh.setSelectionRange(pos, pos); }
      };
      modal.querySelectorAll('.filter-pill').forEach(btn => {
        btn.onclick = () => {
          SFX.tap();
          activeFilter = btn.dataset.f;
          renderSheet();
        };
      });
      const drillBtn = document.getElementById('btn-drill-filtered');
      if (drillBtn) {
        drillBtn.onclick = () => {
          modal.classList.add('hidden');
          const shuffled = [...items].sort(() => Math.random() - 0.5).slice(0, 25);
          startRound({ customCards: shuffled });
        };
      }
    }

    modal.classList.remove('hidden');
    renderSheet();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ==========================================================================
  // LEARN TAB: SHRINKING QUEUE + COMPLETED DRAWER + SPLIT-VIEW
  // ==========================================================================
  let activeStudyPackId = null;
  let activeStudyRows = [];
  let studyCovered = false;
  let studyPeeked = new Set();
  let studyFocusIdx = -1;

  function isDesktopWide() {
    return typeof window.matchMedia === 'function' && window.matchMedia('(min-width: 900px)').matches;
  }

  function loadPackIntoActiveState(packId) {
    const pack = packById[packId];
    if (!pack) return false;
    activeStudyPackId = packId;
    activeStudyRows = (pack.cardIds || []).map(id => cardById[id]).filter(Boolean);
    studyCovered = false;
    studyPeeked = new Set();
    studyFocusIdx = -1;
    return true;
  }

  function buildPackButton(p, onDesktop) {
    const deck = deckMap[p.deck] || window.GMAT_DECKS[0];
    const isLearned = state.learnedPacks.includes(p.id);
    const isSelected = onDesktop && activeStudyPackId === p.id;
    const cards = (p.cardIds || []).map(id => cardById[id]).filter(Boolean);
    const masteredInPack = cards.filter(c => state.cards[c.id]?.status === 'mastered').length;

    const btn = document.createElement('button');
    btn.className = 'pack-row-btn' + (isSelected ? ' selected-pack' : '');
    btn.style.background = isSelected ? deck.color : (isLearned ? deck.soft : '#FFFFFF');
    btn.innerHTML = `
      <div style="display:flex; align-items:center; gap:9px; min-width:0;">
        <span style="width:30px; height:30px; border-radius:9px; border:1.8px solid var(--ink); background:${isSelected ? '#FFFFFF' : deck.color}; display:flex; align-items:center; justify-content:center; font-size:14.5px; flex-shrink:0;">${p.emoji}</span>
        <div style="min-width:0;">
          <div style="font-size:13px; font-weight:900; line-height:1.2; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(p.title)}</div>
          <div style="font-size:11px; font-weight:700; color:var(--muted); margin-top:1px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
            ${escapeHtml(p.sub)}
          </div>
        </div>
      </div>
      <div style="display:flex; align-items:center; gap:5px; flex-shrink:0;">
        ${isLearned
          ? `<span class="ink-pill" style="background:var(--c-fdp); font-size:10px; padding:2px 7px;">✅</span>`
          : isSelected
            ? `<span class="mono" style="font-size:11px; font-weight:900;">▶</span>`
            : `<span class="mono" style="font-size:10.5px; font-weight:800; color:var(--subtle);">${masteredInPack > 0 ? `${masteredInPack}/` : ''}${cards.length}</span>`
        }
      </div>
    `;
    btn.onclick = () => openStudyPack(p.id);
    return btn;
  }

  function renderStudyHub() {
    const packs = window.STUDY_PACKS || [];
    const remainingAll = packs.filter(p => !state.learnedPacks.includes(p.id));
    const completedAll = packs.filter(p => state.learnedPacks.includes(p.id));

    document.getElementById('study-progress-pill').textContent = `${completedAll.length} / ${packs.length}`;
    document.getElementById('study-header-title').textContent = remainingAll.length === 0
      ? '🎓 All 21 Tables Completed!'
      : `${remainingAll.length} Table${remainingAll.length === 1 ? '' : 's'} Remaining`;

    const filterLvl = state.studyLevelFilter || 'all';
    document.querySelectorAll('#study-level-tabs .lvl-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lvl === filterLvl);
      btn.onclick = () => {
        SFX.tap();
        state.studyLevelFilter = btn.dataset.lvl;
        saveState();
        renderStudyHub();
      };
    });

    const onDesktop = isDesktopWide();
    // Auto-select first remaining unlearned pack in desktop split view if none active
    if (onDesktop && packs.length > 0 && (!activeStudyPackId || !packById[activeStudyPackId])) {
      const target = remainingAll[0] || packs[0];
      loadPackIntoActiveState(target.id);
    }

    const levelMeta = [
      { level: 1, title: 'Level 1 · Raw Instant Basics' },
      { level: 2, title: 'Level 2 · Must-Know Number Tables' },
      { level: 3, title: 'Level 3 · GMAT Shortcuts & Formulas' }
    ];

    const listEl = document.getElementById('study-levels-list');
    listEl.innerHTML = '';

    // 1. Active Unlearned Queue (shrinks automatically as user finishes tables!)
    let shownActiveCount = 0;
    levelMeta.forEach(lm => {
      if (filterLvl !== 'all' && String(lm.level) !== filterLvl) return;
      const group = remainingAll.filter(p => p.level === lm.level);
      if (group.length === 0) return;
      shownActiveCount += group.length;

      const sec = document.createElement('div');
      sec.innerHTML = `
        <div class="section-head" style="margin-bottom:6px;">
          <span class="section-label">${escapeHtml(lm.title)}</span>
          <span class="mono" style="font-size:10.5px; font-weight:800; color:var(--subtle);">${group.length} left</span>
        </div>
        <div class="pack-group" style="display:flex; flex-direction:column; gap:7px;"></div>
      `;
      const container = sec.querySelector('.pack-group');
      group.forEach(p => container.appendChild(buildPackButton(p, onDesktop)));
      listEl.appendChild(sec);
    });

    if (shownActiveCount === 0) {
      const empty = document.createElement('div');
      empty.className = 'ink-box-sm';
      empty.style.cssText = 'padding:16px 14px; text-align:center; background:var(--c-fdp-soft);';
      empty.innerHTML = `
        <div style="font-size:26px;">🎓</div>
        <div style="font-size:14px; font-weight:900; margin-top:4px;">
          ${remainingAll.length === 0 ? 'All 21 Tables Graduated!' : `Level ${filterLvl} Complete!`}
        </div>
        <div style="font-size:11.5px; font-weight:700; color:var(--muted); margin-top:3px;">
          ${remainingAll.length === 0 ? 'Jump to 🎮 Play for Timed, Live Numbers & 3-Life Survival!' : 'Switch filter or open Completed below to review anytime.'}
        </div>
      `;
      listEl.appendChild(empty);
    }

    // 2. Collapsible Completed Tables Drawer (keeps completed tables neatly out of the way!)
    const completedFiltered = filterLvl === 'all'
      ? completedAll
      : completedAll.filter(p => String(p.level) === filterLvl);

    if (completedFiltered.length > 0) {
      const drawerBtn = document.createElement('button');
      drawerBtn.className = 'completed-drawer-btn';
      drawerBtn.innerHTML = `
        <span>✅ Completed Tables (${completedFiltered.length})</span>
        <span>${state.showCompletedDrawer ? '▴ Hide' : '▾ Review'}</span>
      `;
      drawerBtn.onclick = () => {
        SFX.tap();
        state.showCompletedDrawer = !state.showCompletedDrawer;
        saveState();
        renderStudyHub();
      };
      listEl.appendChild(drawerBtn);

      if (state.showCompletedDrawer) {
        const doneBox = document.createElement('div');
        doneBox.style.cssText = 'display:flex; flex-direction:column; gap:7px; margin-top:4px;';
        completedFiltered.forEach(p => doneBox.appendChild(buildPackButton(p, onDesktop)));
        listEl.appendChild(doneBox);
      }
    }

    if (onDesktop) {
      renderDesktopStudyPane();
    }
  }

  function openStudyPack(packId) {
    if (!loadPackIntoActiveState(packId)) return;
    SFX.tap();
    if (isDesktopWide()) {
      state.homeTab = 'study';
      renderHomeScreen();
      showScreen('screen-home');
    } else {
      renderStudyPackScreen();
      showScreen('screen-study');
    }
  }

  function buildStudyRowsInto(boxEl, pack, onToggleRow) {
    boxEl.innerHTML = '';
    activeStudyRows.forEach((card, idx) => {
      const isHidden = studyCovered && !studyPeeked.has(idx);
      const cleanPrompt = card.prompt.replace(/\s*=\s*\?$/, '');
      const row = document.createElement('div');
      row.className = 'study-row' + (studyFocusIdx === idx ? ' kb-focus' : '');
      row.innerHTML = `
        <div class="study-row-main">
          <span class="study-q">${escapeHtml(cleanPrompt)}</span>
          ${isHidden
            ? `<span class="study-cover-pill">Tap to Peek</span>`
            : `<span class="study-ans-pill mono">${escapeHtml(card.answer)}</span>`
          }
        </div>
        ${(!isHidden && pack.level >= 2) ? `<div class="study-tip-line">💡 ${escapeHtml(card.tip)}</div>` : ''}
      `;
      row.onclick = () => onToggleRow(idx);
      boxEl.appendChild(row);
    });
  }

  function renderStudyPackScreen() {
    const pack = packById[activeStudyPackId];
    if (!pack) return;
    const deck = deckMap[pack.deck] || window.GMAT_DECKS[0];
    const isLearned = state.learnedPacks.includes(pack.id);

    const pill = document.getElementById('study-pack-pill');
    pill.textContent = `${pack.emoji} ${pack.title}`;
    pill.style.background = deck.color;

    const markBtn = document.getElementById('btn-study-mark');
    markBtn.textContent = isLearned ? '✅ Completed' : '○ Mark Done';
    markBtn.style.background = isLearned ? '#6EE7B7' : '#FFFFFF';

    const coverBtn = document.getElementById('btn-study-cover');
    coverBtn.textContent = studyCovered ? '👀 Show All Answers' : '🙈 Cover Answers';
    coverBtn.style.background = studyCovered ? '#FDE047' : '#7DD3FC';

    buildStudyRowsInto(document.getElementById('study-rows-card'), pack, (idx) => {
      if (!studyCovered) return;
      SFX.tap();
      studyFocusIdx = idx;
      if (studyPeeked.has(idx)) studyPeeked.delete(idx);
      else studyPeeked.add(idx);
      renderStudyPackScreen();
    });
  }

  function renderDesktopStudyPane() {
    const pane = document.getElementById('desktop-study-pane');
    if (!pane) return;
    const pack = packById[activeStudyPackId];
    if (!pack) { pane.innerHTML = ''; return; }
    const deck = deckMap[pack.deck] || window.GMAT_DECKS[0];
    const isLearned = state.learnedPacks.includes(pack.id);
    const masteredCount = activeStudyRows.filter(c => state.cards[c.id]?.status === 'mastered').length;

    pane.innerHTML = `
      <div class="dt-pane-header">
        <div style="display:flex; align-items:center; gap:12px; min-width:0;">
          <span style="width:42px; height:42px; border-radius:13px; border:2px solid var(--ink); box-shadow:2px 2px 0 var(--ink); background:${deck.color}; display:flex; align-items:center; justify-content:center; font-size:20px; flex-shrink:0;">
            ${pack.emoji}
          </span>
          <div style="min-width:0;">
            <div style="font-size:19px; font-weight:900; letter-spacing:-0.02em; line-height:1.15;">${escapeHtml(pack.title)}</div>
            <div style="font-size:12px; font-weight:700; color:var(--muted); margin-top:2px;">
              Level ${pack.level} · ${activeStudyRows.length} items · ${masteredCount}/${activeStudyRows.length} instant
            </div>
          </div>
        </div>

        <div class="dt-pane-actions">
          <button id="dt-study-cover" class="ink-btn-sm" style="padding:8px 13px; background:${studyCovered ? '#FDE047' : 'var(--c-powers)'}; font-size:12.5px;">
            ${studyCovered ? '👀 Show All' : '🙈 Cover Answers'} <span class="kbd-hint">C</span>
          </button>
          <button id="dt-study-shuffle" class="ink-btn-sm" style="padding:8px 13px; background:var(--white); font-size:12.5px;">
            🔀 Shuffle <span class="kbd-hint">S</span>
          </button>
          <button id="dt-study-mark" class="ink-btn-sm" style="padding:8px 13px; background:${isLearned ? '#6EE7B7' : 'var(--white)'}; font-size:12.5px;">
            ${isLearned ? '✅ Completed' : '○ Mark Done'} <span class="kbd-hint">M</span>
          </button>
        </div>
      </div>

      <div class="dt-rows-scroll">
        <div id="dt-study-rows" class="dt-rows-grid"></div>
      </div>

      <div class="dt-pane-footer">
        <div style="font-size:11.5px; font-weight:800; color:var(--muted);">
          ⌨️ <strong>C</strong> Cover · <strong>S</strong> Shuffle · <strong>↑/↓ + Space</strong> Peek · <strong>Enter</strong> Cram
        </div>
        <div style="display:flex; align-items:center; gap:10px;">
          <button id="dt-cram-coach" class="ink-btn-sm" style="padding:10px 15px; background:var(--paper); font-size:12.5px;">
            👥 Coach Cram
          </button>
          <button id="dt-cram-solo" class="ink-btn" style="padding:11px 20px; background:var(--ink); color:var(--paper); font-size:13.5px; text-transform:uppercase;">
            ⚡ Cram This Table <span class="kbd-hint">Enter</span>
          </button>
        </div>
      </div>
    `;

    buildStudyRowsInto(document.getElementById('dt-study-rows'), pack, (idx) => {
      if (!studyCovered) return;
      SFX.tap();
      studyFocusIdx = idx;
      if (studyPeeked.has(idx)) studyPeeked.delete(idx);
      else studyPeeked.add(idx);
      renderDesktopStudyPane();
    });

    document.getElementById('dt-study-mark').onclick = toggleMarkActivePack;
    document.getElementById('dt-study-cover').onclick = toggleStudyCover;
    document.getElementById('dt-study-shuffle').onclick = shuffleStudyRows;
    document.getElementById('dt-cram-solo').onclick = () => {
      startRound({ customCards: activeStudyRows, cramPackId: activeStudyPackId, overrideMode: 'solo' });
    };
    document.getElementById('dt-cram-coach').onclick = () => {
      startRound({ customCards: activeStudyRows, cramPackId: activeStudyPackId, overrideMode: 'coach' });
    };
  }

  function refreshActiveStudyViews() {
    if (!document.getElementById('screen-study').classList.contains('hidden')) {
      renderStudyPackScreen();
    } else if (isDesktopWide() && state.homeTab === 'study') {
      renderStudyHub();
    }
  }

  function toggleStudyCover() {
    SFX.tap();
    studyCovered = !studyCovered;
    studyPeeked = new Set();
    if (studyCovered && studyFocusIdx < 0) studyFocusIdx = 0;
    refreshActiveStudyViews();
  }

  function shuffleStudyRows() {
    SFX.tap();
    activeStudyRows.sort(() => Math.random() - 0.5);
    studyPeeked = new Set();
    studyFocusIdx = studyCovered ? 0 : -1;
    refreshActiveStudyViews();
  }

  function toggleMarkActivePack() {
    if (!activeStudyPackId) return;
    const justCompleted = !state.learnedPacks.includes(activeStudyPackId);
    if (justCompleted) {
      SFX.fast();
      state.learnedPacks.push(activeStudyPackId);
      // Smoothly advance desktop view to the exact next sequential unlearned table!
      const next = getNextUnlearnedPack(activeStudyPackId);
      if (next && isDesktopWide()) {
        loadPackIntoActiveState(next.id);
      }
    } else {
      SFX.tap();
      state.learnedPacks = state.learnedPacks.filter(id => id !== activeStudyPackId);
    }
    saveState();
    refreshActiveStudyViews();
  }

  function moveStudyFocus(delta) {
    if (activeStudyRows.length === 0) return;
    if (studyFocusIdx < 0) studyFocusIdx = 0;
    else studyFocusIdx = (studyFocusIdx + delta + activeStudyRows.length) % activeStudyRows.length;
    refreshActiveStudyViews();
    const container = !document.getElementById('screen-study').classList.contains('hidden')
      ? document.getElementById('study-rows-card')
      : document.getElementById('dt-study-rows');
    const focused = container?.querySelector('.study-row.kb-focus');
    focused?.scrollIntoView({ block: 'nearest' });
  }

  if (typeof window.matchMedia === 'function') {
    window.matchMedia('(min-width: 900px)').addEventListener('change', (mq) => {
      if (mq.matches && !document.getElementById('screen-study').classList.contains('hidden')) {
        state.homeTab = 'study';
        showHome();
      } else if (!document.getElementById('screen-home').classList.contains('hidden') && state.homeTab === 'study') {
        renderStudyHub();
      }
    });
  }

  // ==========================================================================
  // WIRE STATIC EVENT LISTENERS
  // ==========================================================================
  document.getElementById('nav-tab-basics').onclick = () => {
    SFX.tap(); state.homeTab = 'basics'; saveState(); renderHomeScreen();
  };
  document.getElementById('nav-tab-play').onclick = () => {
    SFX.tap(); state.homeTab = 'play'; saveState(); renderHomeScreen();
  };
  document.getElementById('nav-tab-study').onclick = () => {
    SFX.tap(); state.homeTab = 'study'; saveState(); renderHomeScreen();
  };

  document.getElementById('tab-mode-solo').onclick = () => {
    SFX.tap(); state.mode = 'solo'; saveState(); renderHomeScreen();
  };
  document.getElementById('tab-mode-coach').onclick = () => {
    SFX.tap(); state.mode = 'coach'; saveState(); renderHomeScreen();
  };
  document.getElementById('btn-solo-style-toggle').onclick = () => {
    SFX.tap();
    state.soloStyle = state.soloStyle === 'hybrid' ? 'flip' : 'hybrid';
    saveState();
    renderHomeScreen();
  };

  ['cards', 'timed', 'survival'].forEach(f => {
    document.getElementById('fmt-' + f).onclick = () => {
      SFX.tap(); state.format = f; saveState(); renderHomeScreen();
    };
  });

  document.getElementById('cards-slider').oninput = (e) => {
    state.cardCount = parseInt(e.target.value, 10) || 15;
    document.getElementById('cards-slider-val').textContent = `${state.cardCount} Cards`;
    const modeWord = state.mode === 'coach' ? '2-Player' : 'Solo';
    document.getElementById('btn-start-round').textContent = `Start ${state.cardCount}-Card ${modeWord} →`;
    saveState();
  };

  document.getElementById('timed-slider').oninput = (e) => {
    state.timeMinutes = parseInt(e.target.value, 10) || 2;
    document.getElementById('timed-slider-val').textContent = `${state.timeMinutes} Min`;
    const modeWord = state.mode === 'coach' ? '2-Player' : 'Solo';
    document.getElementById('btn-start-round').textContent = `Start ${state.timeMinutes}-Min Timed (${modeWord}) →`;
    saveState();
  };

  ['all', 'learned', 'live', 'weak'].forEach(p => {
    document.getElementById('pool-' + p).onclick = () => {
      SFX.tap(); state.cardPool = p; saveState(); renderHomeScreen();
    };
  });

  document.getElementById('btn-select-all').onclick = () => {
    SFX.tap();
    state.selectedDecks = state.selectedDecks.length === window.GMAT_DECKS.length
      ? ['arithmetic']
      : window.GMAT_DECKS.map(d => d.id);
    saveState();
    renderHomeScreen();
  };

  document.getElementById('btn-study-back').onclick = () => {
    SFX.tap(); state.homeTab = 'study'; showHome();
  };
  document.getElementById('btn-study-mark').onclick = toggleMarkActivePack;
  document.getElementById('btn-study-cover').onclick = toggleStudyCover;
  document.getElementById('btn-study-shuffle').onclick = shuffleStudyRows;
  document.getElementById('btn-cram-solo').onclick = () => {
    if (!activeStudyPackId || activeStudyRows.length === 0) return;
    startRound({ customCards: activeStudyRows, cramPackId: activeStudyPackId, overrideMode: 'solo' });
  };
  document.getElementById('btn-cram-coach').onclick = () => {
    if (!activeStudyPackId || activeStudyRows.length === 0) return;
    startRound({ customCards: activeStudyRows, cramPackId: activeStudyPackId, overrideMode: 'coach' });
  };

  document.getElementById('btn-start-round').onclick = () => startRound();
  document.getElementById('btn-mute').onclick = () => {
    state.muted = !state.muted; saveState(); renderHomeScreen();
  };
  document.getElementById('btn-play-mute').onclick = () => {
    state.muted = !state.muted; saveState();
    document.getElementById('btn-play-mute').textContent = state.muted ? '🔇' : '🔊';
  };
  document.getElementById('btn-cheat-open').onclick = () => {
    SFX.tap();
    if (window.GMAT_CHEATSHEET) window.GMAT_CHEATSHEET.open();
    else openCheatSheetModal();
  };
  document.getElementById('btn-share-open').onclick = openStatsAndShareModal;

  // Finish button: ends ANY round (including 3-Life Survival!) cleanly with full stats if >= 1 card answered
  document.getElementById('btn-play-exit').onclick = () => {
    SFX.tap();
    if (session && session.history.length >= 1) {
      finishRound(true);
    } else {
      showHome();
    }
  };

  document.getElementById('btn-sum-again').onclick = () => {
    if (lastSessionConfig && lastSessionConfig.cramPackId) {
      startRound(lastSessionConfig);
    } else {
      startRound();
    }
  };
  document.getElementById('btn-sum-home').onclick = () => { SFX.tap(); showHome(); };

  // Close modal when clicking outside the card on the backdrop
  document.getElementById('modal-sync').addEventListener('click', (e) => {
    if (e.target.id === 'modal-sync') {
      document.getElementById('modal-sync').classList.add('hidden');
    }
  });

  // Boot
  if (window.GMAT_BASICS) window.GMAT_BASICS.initListeners();
  if (window.GMAT_CHEATSHEET) window.GMAT_CHEATSHEET.initListeners();
  renderHomeScreen();
  checkIncomingSyncHash();
})();
