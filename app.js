// GMAT SNAP — Core Game Engine, Mom 3-Tap Stopwatch, Solo Hybrid Keypad & Progress Sync

(function () {
  const STORAGE_KEY = 'gmat_snap_state_v1';

  const isWideBoot = typeof window.matchMedia === 'function' && window.matchMedia('(min-width: 900px)').matches;

  const defaultState = () => ({
    homeTab: 'play',          // 'play' | 'study'
    mode: isWideBoot ? 'solo' : 'mom', // Laptop defaults to Solo Drill; Phone defaults to Mom Quiz
    soloStyle: 'hybrid',      // 'hybrid' | 'flip'
    studyLevelFilter: 'all',  // 'all' | '1' | '2' | '3'
    selectedDecks: ['arithmetic', 'powers', 'fdp', 'traps', 'algebra', 'wordstats'],
    roundType: '15',          // '10' | '15' | '25' | 'sprint'
    quizLearnedOnly: false,
    learnedPacks: [],         // array of STUDY_PACKS ids marked learned/crammed
    muted: false,
    bestStreak: 0,
    totalAnswered: 0,
    cards: {}                 // { [cardId]: { status: 'weak'|'learning'|'mastered', fastStreak: 0, bestSec: null } }
  });

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed, {
        cards: parsed.cards || {},
        learnedPacks: Array.isArray(parsed.learnedPacks) ? parsed.learnedPacks : []
      });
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
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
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
      playTone(240, 0.14, 'sawtooth', 0.05, 0.07);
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
        y: window.innerHeight * 0.38,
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
    return window.FIXED_CARDS.filter(c => {
      const rec = state.cards[c.id];
      return rec && rec.status === 'weak';
    });
  }

  function getDeckStats(deckId) {
    const fixed = window.FIXED_CARDS.filter(c => c.deck === deckId);
    let mastered = 0;
    let weak = 0;
    fixed.forEach(c => {
      const st = state.cards[c.id]?.status;
      if (st === 'mastered') mastered++;
      if (st === 'weak') weak++;
    });
    return { total: fixed.length, mastered, weak };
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

  function drawNextCard(poolDecks, customCards, lastCardId, learnedOnly = false) {
    if (customCards && customCards.length > 0) {
      return weightedPick(customCards, lastCardId);
    }

    // If "Quiz Only Learned Tables" is ON and user has at least 1 learned table
    if (learnedOnly && state.learnedPacks.length > 0) {
      const { cards, liveDecks } = getLearnedCardsAndLiveDecks();
      if (liveDecks.length > 0 && (cards.length === 0 || Math.random() < 0.25)) {
        const ld = liveDecks[Math.floor(Math.random() * liveDecks.length)];
        const gens = window.LIVE_GENERATORS[ld] || [];
        if (gens.length > 0) return gens[Math.floor(Math.random() * gens.length)]();
      }
      if (cards.length > 0) {
        return weightedPick(cards, lastCardId);
      }
    }

    // Standard deck selection across selected decks
    const activeDecks = poolDecks.length > 0 ? poolDecks : ['arithmetic'];
    const pickedDeckId = activeDecks[Math.floor(Math.random() * activeDecks.length)];
    const fixedInDeck = window.FIXED_CARDS.filter(c => c.deck === pickedDeckId);
    const liveInDeck = window.LIVE_GENERATORS[pickedDeckId] || [];

    // Mix live random generators (~36% when available) with fixed cards
    if (fixedInDeck.length === 0 || (liveInDeck.length > 0 && Math.random() < 0.36)) {
      const gen = liveInDeck[Math.floor(Math.random() * liveInDeck.length)];
      return gen();
    }

    return weightedPick(fixedInDeck, lastCardId);
  }

  // ==========================================================================
  // ACTIVE ROUND SESSION STATE
  // ==========================================================================
  let session = null;
  let cardTimerId = null;
  let sprintTimerId = null;

  function clearTimers() {
    if (cardTimerId) { clearInterval(cardTimerId); cardTimerId = null; }
    if (sprintTimerId) { clearInterval(sprintTimerId); sprintTimerId = null; }
  }

  function startRound(options = {}) {
    clearTimers();
    const customCards = options.customCards || null;
    const cramPackId = options.cramPackId || null;
    const activeMode = options.overrideMode || state.mode;
    const isSprint = !customCards && state.roundType === 'sprint';
    const targetCount = customCards
      ? customCards.length
      : isSprint ? 999 : parseInt(state.roundType, 10) || 15;

    const shuffledCustom = customCards
      ? [...customCards].sort(() => Math.random() - 0.5)
      : null;

    session = {
      mode: activeMode,
      decks: [...state.selectedDecks],
      learnedOnly: !customCards && state.quizLearnedOnly && state.learnedPacks.length > 0,
      cramPackId,
      cramRetries: {},
      customCards: customCards ? [...customCards] : null,
      remainingCustom: shuffledCustom,
      isSprint,
      sprintSecondsLeft: 120,
      targetCount,
      index: 0,
      streak: 0,
      roundBestStreak: 0,
      history: [],            // { card, grade: 'fast'|'slow'|'missed', sec }
      currentCard: null,
      phase: 'breather',      // Mom: 'breather' | 'live' | 'locked' ; Solo: 'keypad' | 'flip_front' | 'flip_back'
      cardStartMs: 0,
      lockedSec: 0,
      hintPeeked: false,
      typedVal: '',
      keypadSolving: false,
      lastUndo: null
    };

    SFX.draw();
    showScreen('screen-play');

    if (session.isSprint) {
      sprintTimerId = setInterval(() => {
        session.sprintSecondsLeft--;
        updateSprintClockUI();
        if (session.sprintSecondsLeft <= 0) {
          finishRound();
        }
      }, 1000);
    }

    prepareNextCard(true);
  }

  function prepareNextCard(isFirst = false) {
    clearInterval(cardTimerId);
    cardTimerId = null;

    if (session.remainingCustom) {
      if (session.remainingCustom.length === 0) {
        finishRound();
        return;
      }
      session.currentCard = session.remainingCustom.shift();
    } else {
      if (!session.isSprint && session.index >= session.targetCount) {
        finishRound();
        return;
      }
      const lastId = session.currentCard?.id || null;
      session.currentCard = drawNextCard(session.decks, null, lastId, session.learnedOnly);
    }

    session.index++;
    session.hintPeeked = false;
    session.typedVal = '';
    session.keypadSolving = false;

    if (session.mode === 'mom') {
      session.phase = 'breather';
      renderPlayScreen();
    } else {
      // Solo Mode jumps right into the card for brisk flow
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
      if (sec <= 3.8) {
        el.style.background = '#6EE7B7';
      } else if (sec <= 6.5) {
        el.style.background = '#FDE047';
      } else {
        el.style.background = '#FDA4AF';
      }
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
      SFX.missed();
    }

    // Update persistent mastery for fixed cards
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

    // Smart Cram Re-Queue: if slow/missed during a Mini-Table Cram, re-ask 2-3 cards later once!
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

  function undoLastMomGrade() {
    if (!session || !session.lastUndo || session.mode !== 'mom' || session.phase !== 'breather') return;
    const u = session.lastUndo;
    if (session.remainingCustom && session.currentCard) {
      session.remainingCustom.push(session.currentCard);
    }
    session.history.pop();
    session.streak = u.prevStreak;
    session.roundBestStreak = u.prevRoundBest;
    state.bestStreak = u.prevGlobalBest;
    state.totalAnswered = u.prevTotal;
    if (!u.card.isLive) {
      if (u.prevCardRec === null) {
        delete state.cards[u.card.id];
      } else if (u.prevCardRec) {
        state.cards[u.card.id] = u.prevCardRec;
      }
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

  function finishRound() {
    clearTimers();
    if (session.history.length === 0) {
      showHome();
      return;
    }
    // Auto-mark Mini-Table as Learned upon finishing a Cram round
    if (session.cramPackId && !state.learnedPacks.includes(session.cramPackId)) {
      state.learnedPacks.push(session.cramPackId);
      saveState();
    }
    SFX.finish();
    fireConfetti(65);
    renderSummaryScreen();
    showScreen('screen-summary');
  }

  // ==========================================================================
  // SCREEN NAVIGATION & UI RENDERING
  // ==========================================================================
  function showScreen(id) {
    ['screen-home', 'screen-study', 'screen-play', 'screen-summary'].forEach(s => {
      document.getElementById(s).classList.toggle('hidden', s !== id);
    });
  }

  function showHome() {
    clearTimers();
    session = null;
    renderHomeScreen();
    showScreen('screen-home');
  }

  function renderHomeScreen() {
    // Mute icon
    document.getElementById('btn-mute').textContent = state.muted ? '🔇' : '🔊';

    // Total mastered badge
    const totalFixed = window.FIXED_CARDS.length;
    const totalMastered = window.FIXED_CARDS.filter(c => state.cards[c.id]?.status === 'mastered').length;
    document.getElementById('mastery-pill').textContent = `🏆 ${totalMastered}/${totalFixed}`;

    // Top Nav Tabs (Play Quiz vs Study & Cram)
    const isStudy = state.homeTab === 'study';
    document.getElementById('nav-tab-play').classList.toggle('active', !isStudy);
    document.getElementById('nav-tab-study').classList.toggle('active', isStudy);
    document.getElementById('panel-play-setup').classList.toggle('hidden', isStudy);
    document.getElementById('panel-study-hub').classList.toggle('hidden', !isStudy);

    if (isStudy) {
      renderStudyHub();
      return;
    }

    // Mode tabs
    const tabMom = document.getElementById('tab-mode-mom');
    const tabSolo = document.getElementById('tab-mode-solo');
    tabMom.className = 'mode-tab ' + (state.mode === 'mom' ? 'active-mom' : '');
    tabSolo.className = 'mode-tab ' + (state.mode === 'solo' ? 'active-solo' : '');

    // Solo style row
    const soloRow = document.getElementById('solo-style-wrap');
    soloRow.classList.toggle('hidden', state.mode !== 'solo');
    document.getElementById('chip-hybrid').classList.toggle('selected', state.soloStyle === 'hybrid');
    document.getElementById('chip-flip').classList.toggle('selected', state.soloStyle === 'flip');

    // Quiz Learned Only Toggle
    const learnedInfo = getLearnedCardsAndLiveDecks();
    const hasLearned = state.learnedPacks.length > 0 && learnedInfo.cards.length > 0;
    const learnedActive = state.quizLearnedOnly && hasLearned;
    const learnedBtn = document.getElementById('btn-learned-toggle');
    const learnedPill = document.getElementById('learned-toggle-pill');
    const learnedSub = document.getElementById('learned-toggle-sub');
    learnedBtn.classList.toggle('on', learnedActive);
    if (learnedActive) {
      learnedPill.textContent = 'ON';
      learnedPill.style.background = '#6EE7B7';
      learnedSub.textContent = `Quizzing ${state.learnedPacks.length} learned table${state.learnedPacks.length === 1 ? '' : 's'} (${learnedInfo.cards.length} cards)`;
    } else if (hasLearned) {
      learnedPill.textContent = 'OFF';
      learnedPill.style.background = '#E4E4E7';
      learnedSub.textContent = `Tap to quiz only your ${state.learnedPacks.length} learned table${state.learnedPacks.length === 1 ? '' : 's'}`;
    } else {
      learnedPill.textContent = '0 Learned';
      learnedPill.style.background = '#FEF9C3';
      learnedSub.textContent = 'Cram or mark a table in 📚 Study & Cram first!';
    }
    document.getElementById('decks-section').classList.toggle('hidden', learnedActive);
    document.getElementById('panel-play-setup').classList.toggle('learned-only-mode', learnedActive);

    // Deck grid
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
        ${st.total > 0 ? `
          <div class="deck-meter-wrap">
            <div class="deck-meter"><div class="deck-meter-fill" style="width:${pct}%"></div></div>
            <span class="deck-stat mono">${st.mastered}/${st.total}</span>
          </div>
        ` : `
          <div class="deck-meter-wrap">
            <span class="deck-stat">♾️ Infinite Live Drills</span>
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

    // Round length chips
    ['10', '15', '25', 'sprint'].forEach(rt => {
      document.getElementById('rt-' + rt).classList.toggle('selected', state.roundType === rt);
    });

    // Weak spots banner
    const weakCards = getWeakCardPool();
    const weakBtn = document.getElementById('btn-weak-drill');
    if (weakCards.length > 0) {
      weakBtn.classList.remove('hidden');
      document.getElementById('weak-count-label').textContent = `${weakCards.length} card${weakCards.length === 1 ? '' : 's'} →`;
    } else {
      weakBtn.classList.add('hidden');
    }

    // CTA label
    const modeWord = state.mode === 'mom' ? 'Mom Quiz' : 'Solo Drill';
    const lenWord = state.roundType === 'sprint' ? '2-Min Sprint' : `${state.roundType} Cards`;
    document.getElementById('btn-start-round').textContent = `Start ${modeWord} (${lenWord}) →`;
  }

  function updateSprintClockUI() {
    const pill = document.getElementById('play-counter-pill');
    if (!pill || !session || !session.isSprint) return;
    const m = Math.floor(session.sprintSecondsLeft / 60);
    const s = String(session.sprintSecondsLeft % 60).padStart(2, '0');
    pill.textContent = `⚡ ${m}:${s}`;
  }

  function renderPlayScreen() {
    if (!session || !session.currentCard) return;
    const card = session.currentCard;
    const deck = deckMap[card.deck] || window.GMAT_DECKS[0];

    // Top bar
    const counterPill = document.getElementById('play-counter-pill');
    if (session.isSprint) {
      updateSprintClockUI();
    } else {
      counterPill.textContent = `Card ${session.index} / ${session.targetCount}`;
    }
    document.getElementById('play-streak-pill').textContent = `🔥 ${session.streak}`;
    document.getElementById('btn-play-mute').textContent = state.muted ? '🔇' : '🔊';

    // Progress bar
    const fill = document.getElementById('play-progress-fill');
    fill.style.background = deck.color;
    if (session.isSprint) {
      fill.style.width = `${Math.max(4, (session.sprintSecondsLeft / 120) * 100)}%`;
    } else {
      const doneCount = session.phase === 'breather' ? session.index - 1 : session.index;
      fill.style.width = `${Math.min(100, Math.max(5, (doneCount / session.targetCount) * 100))}%`;
    }

    const stage = document.getElementById('play-stage');
    stage.innerHTML = '';

    // ------------------------------------------------------------------------
    // MOM MODE: 3-TAP FLOW (Breather → Live Stopwatch → Frozen Grade)
    // ------------------------------------------------------------------------
    if (session.mode === 'mom') {
      if (session.phase === 'breather') {
        const lastEntry = session.history[session.history.length - 1];
        const lastNote = lastEntry
          ? `Last card: ${lastEntry.sec.toFixed(1)}s (${lastEntry.grade.toUpperCase()})`
          : `Mom holds the phone · Tap below when both of you are ready`;

        const wrap = document.createElement('div');
        wrap.className = 'pop-in';
        wrap.style.cssText = 'flex:1; display:flex; flex-direction:column; gap:10px;';
        wrap.innerHTML = `
          <div class="undo-row">
            <span style="font-size:12.5px; font-weight:800; color:var(--muted);">
              ${escapeHtml(lastNote)}
            </span>
            ${session.lastUndo ? `<button id="btn-mom-undo" class="undo-pill">↩ Undo</button>` : ''}
          </div>
          <button id="btn-mom-draw" class="card-back" style="background-color:${deck.color};">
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
                Flips card up & starts Ibrahim's timer
              </div>
            </div>
          </button>
        `;
        stage.appendChild(wrap);
        if (session.lastUndo) {
          document.getElementById('btn-mom-undo').onclick = undoLastMomGrade;
        }
        document.getElementById('btn-mom-draw').onclick = () => {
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
              <div class="ask-tag">🗣️ Read Out Loud to Ibrahim</div>
              <div class="question-main">${escapeHtml(spoken)}</div>
              ${showMathSub ? `<div class="question-sub mono">${escapeHtml(card.prompt)}</div>` : ''}
            </div>

            <div>
              <div class="answer-banner">
                <span class="answer-label">✅ Answer<br><span style="font-size:9.5px; opacity:0.8;">(Mom Only)</span></span>
                <span class="answer-val">${escapeHtml(card.answer)}</span>
              </div>

              <div style="margin-top:11px;">
                <button id="btn-peek-tip" class="ink-btn-sm" style="background:var(--paper); padding:6px 11px; font-size:12px;">
                  ${session.hintPeeked ? '💡 Hide Coach Tip' : '💡 Stuck? Peek Coach Tip'}
                </button>
                <div id="live-coach-box" class="coach-box ${session.hintPeeked ? '' : 'hidden'}">
                  <div class="coach-title">💡 Coach Tip to Teach Him</div>
                  <div class="coach-text">${escapeHtml(card.tip)}</div>
                </div>
              </div>
            </div>
          </div>

          <button id="btn-mom-lock" class="ink-btn" style="width:100%; padding:17px; background:#FDA4AF; font-size:16px; text-transform:uppercase; letter-spacing:0.03em;">
            ⏹ Stop — He Answered!
          </button>
        `;
        stage.appendChild(wrap);

        document.getElementById('btn-peek-tip').onclick = () => {
          SFX.tap();
          session.hintPeeked = !session.hintPeeked;
          document.getElementById('live-coach-box').classList.toggle('hidden', !session.hintPeeked);
          document.getElementById('btn-peek-tip').textContent = session.hintPeeked
            ? '💡 Hide Coach Tip'
            : '💡 Stuck? Peek Coach Tip';
        };

        document.getElementById('btn-mom-lock').onclick = () => {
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
            How did Ibrahim do? (Timer Stopped)
          </div>
          <div class="grade-grid">
            <button id="grade-missed" class="ink-btn grade-btn" style="background:var(--missed);">
              <span style="font-size:18px;">❌</span>
              <span>Missed</span>
            </button>
            <button id="grade-slow" class="ink-btn grade-btn ${!isFastTime ? 'suggested' : ''}" style="background:var(--slow);">
              ${!isFastTime ? '<span class="suggest-pill">Suggested</span>' : ''}
              <span style="font-size:18px;">🐢</span>
              <span>Slow</span>
            </button>
            <button id="grade-fast" class="ink-btn grade-btn ${isFastTime ? 'suggested' : ''}" style="background:var(--fast);">
              ${isFastTime ? '<span class="suggest-pill">Suggested</span>' : ''}
              <span style="font-size:18px;">✅</span>
              <span>Fast!</span>
            </button>
          </div>
        `;
        stage.appendChild(wrap);

        document.getElementById('grade-missed').onclick = () => {
          recordCardResult('missed', session.lockedSec);
          prepareNextCard();
        };
        document.getElementById('grade-slow').onclick = () => {
          recordCardResult('slow', session.lockedSec);
          prepareNextCard();
        };
        document.getElementById('grade-fast').onclick = () => {
          recordCardResult('fast', session.lockedSec);
          prepareNextCard();
        };
        return;
      }
    }

    // ------------------------------------------------------------------------
    // SOLO MODE: SMART HYBRID (Auto-Advance Keypad + Tap-to-Flip)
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
            <button class="key-btn" data-key="${allowNeg ? '-' : '.'}" style="background:var(--paper); font-size:18px;">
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
              👆 Tap Anywhere on Card to Flip & Lock Time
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
              <span style="font-size:18px;">❌</span><span>Missed</span>
            </button>
            <button id="solo-g-slow" class="ink-btn grade-btn ${!isFastTime ? 'suggested' : ''}" style="background:var(--slow);">
              <span style="font-size:18px;">🐢</span><span>Slow</span>
            </button>
            <button id="solo-g-fast" class="ink-btn grade-btn ${isFastTime ? 'suggested' : ''}" style="background:var(--fast);">
              <span style="font-size:18px;">✅</span><span>Fast!</span>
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

    // Check instant auto-advance match (supports both 1-decimal & 2-decimal equivalents!)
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
      }, 330);
    } else {
      SFX.tap();
    }
  }

  // Physical keyboard support for MacBook / laptop studying & speed drills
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
      } else if (session.mode === 'mom' && session.phase === 'breather') {
        if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); document.getElementById('btn-mom-draw')?.click(); }
        else if ((e.key === 'z' || e.key === 'Z' || e.key === 'u' || e.key === 'U') && session.lastUndo) {
          e.preventDefault();
          undoLastMomGrade();
        }
      } else if (session.mode === 'mom' && session.phase === 'live') {
        if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); document.getElementById('btn-mom-lock')?.click(); }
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

    // 2. Study & Cram Mini-Table Keyboard Shortcuts (Desktop Split-View or Mobile Study Screen)
    const onStudyScreen = !document.getElementById('screen-study').classList.contains('hidden');
    const onDesktopStudyHub = !document.getElementById('screen-home').classList.contains('hidden')
      && state.homeTab === 'study' && isDesktopWide();

    if ((onStudyScreen || onDesktopStudyHub) && activeStudyPackId) {
      if (e.key === 'c' || e.key === 'C') {
        e.preventDefault();
        toggleStudyCover();
      } else if (e.key === 's' || e.key === 'S') {
        e.preventDefault();
        shuffleStudyRows();
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        toggleMarkActivePack();
      } else if (e.key === 'ArrowDown' || e.key === 'j') {
        e.preventDefault();
        moveStudyFocus(1);
      } else if (e.key === 'ArrowUp' || e.key === 'k') {
        e.preventDefault();
        moveStudyFocus(-1);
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
        e.preventDefault();
        showHome();
      }
    }
  });

  // ==========================================================================
  // END-OF-ROUND SUMMARY SCREEN
  // ==========================================================================
  function renderSummaryScreen() {
    const total = session.history.length;
    const fastCount = session.history.filter(h => h.grade === 'fast').length;
    const avgSec = total > 0
      ? (session.history.reduce((s, h) => s + h.sec, 0) / total).toFixed(1)
      : '0.0';

    const cramPack = session.cramPackId ? packById[session.cramPackId] : null;
    document.getElementById('sum-headline').textContent =
      cramPack ? `✅ "${cramPack.title}" Learned!` :
      fastCount === total ? 'Flawless Speed Round! 🔥' :
      fastCount >= total * 0.75 ? 'Sharp Reflexes! ⚡' :
      'Great Reps — Locks Getting Stronger! 💪';

    document.getElementById('sum-fast').textContent = `${fastCount}/${total}`;
    document.getElementById('sum-avg').textContent = `${avgSec}s`;
    document.getElementById('sum-streak').textContent = `🔥 ${session.roundBestStreak}`;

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
        startRound({ customCards: uniqueCards });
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
  // WHATSAPP & QR CODE PROGRESS SYNC (#s=... compact binary + #sync=... legacy)
  // ==========================================================================
  function encodeProgressSyncUrl() {
    const packs = window.STUDY_PACKS || [];
    let packMask = 0;
    packs.forEach((p, idx) => {
      if (state.learnedPacks.includes(p.id)) packMask |= (1 << idx);
    });

    // Pack 280 fixed cards at 2 bits per card (0=new, 1=weak, 2=learning, 3=mastered)
    const cards = window.FIXED_CARDS;
    const byteLen = Math.ceil(cards.length / 4);
    const bytes = new Uint8Array(byteLen);
    let lastNonZero = -1;
    for (let i = 0; i < cards.length; i++) {
      const st = state.cards[cards[i].id]?.status;
      const code = st === 'weak' ? 1 : st === 'learning' ? 2 : st === 'mastered' ? 3 : 0;
      if (code !== 0) {
        const bIdx = i >>> 2;
        const shift = (i & 3) * 2;
        bytes[bIdx] |= (code << shift);
        lastNonZero = bIdx;
      }
    }
    const trimmed = bytes.slice(0, lastNonZero + 1);
    let bin = '';
    for (let i = 0; i < trimmed.length; i++) bin += String.fromCharCode(trimmed[i]);
    const b64 = btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    const base = window.location.href.split('#')[0];
    return `${base}#s=${packMask.toString(36)}.${(state.bestStreak || 0).toString(36)}.${b64}`;
  }

  function parseIncomingSyncHash(hash) {
    if (hash.startsWith('#s=')) {
      const parts = hash.slice(3).split('.');
      if (parts.length < 2) return null;
      const packMask = parseInt(parts[0], 36) || 0;
      const best = parseInt(parts[1], 36) || 0;
      let b64 = (parts[2] || '').replace(/-/g, '+').replace(/_/g, '/');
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
      return { w, l, m, lp, b: best };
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
          Found shared progress with <strong>${lpCount} learned tables</strong>, <strong>${wCount} weak-spot cards</strong>, and <strong>${mCount} mastered cards</strong>.
          Load this onto this device so you practice the exact right cards?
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
          const merged = new Set([...state.learnedPacks, ...payload.lp]);
          state.learnedPacks = Array.from(merged);
          state.quizLearnedOnly = true;
        }
        if (payload.b && payload.b > state.bestStreak) state.bestStreak = payload.b;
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
        <div style="font-size:18px; font-weight:900;">📲 Sync Devices & Mom</div>
        <button id="btn-close-modal" class="icon-btn" style="width:32px; height:32px;">✕</button>
      </div>

      <div class="stat-grid" style="margin-top:8px;">
        <div class="stat-tile" style="background:var(--c-fdp-soft);">
          <div class="stat-num mono">${mastered}/${totalFixed}</div>
          <div class="stat-lbl">Mastered</div>
        </div>
        <div class="stat-tile" style="background:var(--c-traps-soft);">
          <div class="stat-num mono">${weak}</div>
          <div class="stat-lbl">Weak Spots</div>
        </div>
        <div class="stat-tile" style="background:var(--c-arithmetic-soft);">
          <div class="stat-num mono">✅ ${state.learnedPacks.length}</div>
          <div class="stat-lbl">Tables Done</div>
        </div>
      </div>

      <div class="ink-box-sm" style="padding:13px; background:var(--white); margin-bottom:12px;">
        <div style="font-size:13px; font-weight:900; margin-bottom:4px;">Carry Progress Across Laptop ↔ iPhone ↔ Mom</div>
        <div style="font-size:12px; font-weight:700; color:var(--muted); line-height:1.4; margin-bottom:10px;">
          Point an iPhone camera at this QR code (or share the link on WhatsApp) to load your learned tables & weak spots in 2 seconds!
        </div>
        ${canQr ? `
          <div class="qr-wrap">
            <canvas id="sync-qr-canvas" class="qr-canvas"></canvas>
            <span style="font-size:10.5px; font-weight:800; color:var(--muted); margin-top:6px;">📷 Scan with iPhone Camera</span>
          </div>
        ` : ''}
        <button id="btn-share-whatsapp" class="ink-btn" style="width:100%; padding:12px; background:var(--c-fdp); font-size:13.5px;">
          📤 Share / Copy Progress Link
        </button>
        <div id="share-toast" class="hidden" style="margin-top:8px; font-size:12px; font-weight:800; color:#065F46; text-align:center;">
          ✅ Link copied! Paste it in WhatsApp or Safari.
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
            title: 'GMAT SNAP — Ibrahim\'s Progress Link',
            text: 'Tap this link to quiz me on my latest GMAT SNAP cards!',
            url: syncUrl
          });
          return;
        } catch (err) {}
      }
      try {
        await navigator.clipboard.writeText(syncUrl);
      } catch (e) {}
      document.getElementById('share-toast').classList.remove('hidden');
    };

    document.getElementById('btn-reset-data').onclick = () => {
      if (confirm('Reset all mastered, weak cards, and learned tables on this phone?')) {
        state.cards = {};
        state.learnedPacks = [];
        state.quizLearnedOnly = false;
        state.bestStreak = 0;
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
            <div style="font-size:11.5px; font-weight:700; color:var(--muted);">${items.length} cards shown · review before quizzing</div>
          </div>
          <button id="btn-close-cheat" class="icon-btn" style="width:32px; height:32px;">✕</button>
        </div>

        <input id="cheat-search-input" class="cheat-search" type="search" placeholder="Search e.g. 91, 5/4, 243, 0.04, SD..." value="${escapeHtml(query)}" />

        <div class="cheat-filters">
          <button class="filter-pill ${activeFilter === 'all' ? 'active' : ''}" data-f="all">All (${window.FIXED_CARDS.length})</button>
          <button class="filter-pill ${activeFilter === 'weak' ? 'active' : ''}" data-f="weak" style="background:var(--c-traps-soft);">🔴 Weak (${weakCount})</button>
          ${window.GMAT_DECKS.filter(d => d.id !== 'arithmetic').map(d => `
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
  // WIRE STATIC EVENT LISTENERS
  // ==========================================================================
  // ==========================================================================
  // STUDY & CRAM MINI-TABLES (RESPONSIVE PHONE SCREEN + LAPTOP SPLIT-VIEW)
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

  function renderStudyHub() {
    const packs = window.STUDY_PACKS || [];
    const learnedCount = packs.filter(p => state.learnedPacks.includes(p.id)).length;
    document.getElementById('study-progress-pill').textContent = `${learnedCount} / ${packs.length}`;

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

    // On laptop widescreen, make sure a default pack is pre-loaded in the right split-pane!
    const visiblePacks = filterLvl === 'all' ? packs : packs.filter(p => String(p.level) === filterLvl);
    if (isDesktopWide() && packs.length > 0) {
      if (!activeStudyPackId || !packById[activeStudyPackId]) {
        const firstUnlearned = visiblePacks.find(p => !state.learnedPacks.includes(p.id)) || visiblePacks[0] || packs[0];
        loadPackIntoActiveState(firstUnlearned.id);
      }
    }

    const levelMeta = [
      { level: 1, title: 'Level 1 · Raw Instant Basics' },
      { level: 2, title: 'Level 2 · Must-Know Number Tables' },
      { level: 3, title: 'Level 3 · GMAT Shortcuts & Formulas' }
    ];

    const listEl = document.getElementById('study-levels-list');
    listEl.innerHTML = '';
    const onDesktop = isDesktopWide();

    levelMeta.forEach(lm => {
      if (filterLvl !== 'all' && String(lm.level) !== filterLvl) return;
      const group = packs.filter(p => p.level === lm.level);
      const doneInLvl = group.filter(p => state.learnedPacks.includes(p.id)).length;
      const sec = document.createElement('div');
      sec.innerHTML = `
        <div class="section-head" style="margin-bottom:6px;">
          <span class="section-label">${escapeHtml(lm.title)}</span>
          <span class="mono" style="font-size:10.5px; font-weight:800; color:var(--subtle);">${doneInLvl}/${group.length}</span>
        </div>
        <div class="pack-group" style="display:flex; flex-direction:column; gap:7px;"></div>
      `;
      const container = sec.querySelector('.pack-group');

      group.forEach(p => {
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
        container.appendChild(btn);
      });

      listEl.appendChild(sec);
    });

    if (onDesktop) {
      renderDesktopStudyPane();
    }
  }

  function openStudyPack(packId) {
    if (!loadPackIntoActiveState(packId)) return;
    SFX.tap();
    if (isDesktopWide()) {
      renderStudyHub();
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
    markBtn.textContent = isLearned ? '✅ Learned' : '○ Mark Learned';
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
            ${isLearned ? '✅ Learned' : '○ Mark Learned'} <span class="kbd-hint">M</span>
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
          <button id="dt-cram-mom" class="ink-btn-sm" style="padding:10px 15px; background:var(--paper); font-size:12.5px;">
            👩‍👦 Mom Cram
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
    document.getElementById('dt-cram-mom').onclick = () => {
      startRound({ customCards: activeStudyRows, cramPackId: activeStudyPackId, overrideMode: 'mom' });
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
    if (state.learnedPacks.includes(activeStudyPackId)) {
      SFX.tap();
      state.learnedPacks = state.learnedPacks.filter(id => id !== activeStudyPackId);
    } else {
      SFX.fast();
      state.learnedPacks.push(activeStudyPackId);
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
  document.getElementById('nav-tab-play').onclick = () => {
    SFX.tap(); state.homeTab = 'play'; saveState(); renderHomeScreen();
  };
  document.getElementById('nav-tab-study').onclick = () => {
    SFX.tap(); state.homeTab = 'study'; saveState(); renderHomeScreen();
  };
  document.getElementById('btn-learned-toggle').onclick = () => {
    SFX.tap();
    if (state.learnedPacks.length === 0) {
      state.homeTab = 'study';
      saveState();
      renderHomeScreen();
      return;
    }
    state.quizLearnedOnly = !state.quizLearnedOnly;
    saveState();
    renderHomeScreen();
  };

  document.getElementById('btn-study-back').onclick = () => {
    SFX.tap();
    state.homeTab = 'study';
    showHome();
  };
  document.getElementById('btn-study-mark').onclick = toggleMarkActivePack;
  document.getElementById('btn-study-cover').onclick = toggleStudyCover;
  document.getElementById('btn-study-shuffle').onclick = shuffleStudyRows;
  document.getElementById('btn-cram-solo').onclick = () => {
    if (!activeStudyPackId || activeStudyRows.length === 0) return;
    startRound({ customCards: activeStudyRows, cramPackId: activeStudyPackId, overrideMode: 'solo' });
  };
  document.getElementById('btn-cram-mom').onclick = () => {
    if (!activeStudyPackId || activeStudyRows.length === 0) return;
    startRound({ customCards: activeStudyRows, cramPackId: activeStudyPackId, overrideMode: 'mom' });
  };

  document.getElementById('tab-mode-mom').onclick = () => {
    SFX.tap(); state.mode = 'mom'; saveState(); renderHomeScreen();
  };
  document.getElementById('tab-mode-solo').onclick = () => {
    SFX.tap(); state.mode = 'solo'; saveState(); renderHomeScreen();
  };
  document.getElementById('chip-hybrid').onclick = () => {
    SFX.tap(); state.soloStyle = 'hybrid'; saveState(); renderHomeScreen();
  };
  document.getElementById('chip-flip').onclick = () => {
    SFX.tap(); state.soloStyle = 'flip'; saveState(); renderHomeScreen();
  };

  document.getElementById('btn-select-all').onclick = () => {
    SFX.tap();
    if (state.selectedDecks.length === window.GMAT_DECKS.length) {
      state.selectedDecks = ['arithmetic'];
    } else {
      state.selectedDecks = window.GMAT_DECKS.map(d => d.id);
    }
    saveState();
    renderHomeScreen();
  };

  ['10', '15', '25', 'sprint'].forEach(rt => {
    document.getElementById('rt-' + rt).onclick = () => {
      SFX.tap();
      state.roundType = rt;
      saveState();
      renderHomeScreen();
    };
  });

  document.getElementById('btn-weak-drill').onclick = () => {
    const weak = getWeakCardPool();
    if (weak.length > 0) startRound({ customCards: weak });
  };

  document.getElementById('btn-start-round').onclick = () => startRound();
  document.getElementById('btn-mute').onclick = () => {
    state.muted = !state.muted; saveState(); renderHomeScreen();
  };
  document.getElementById('btn-play-mute').onclick = () => {
    state.muted = !state.muted; saveState();
    document.getElementById('btn-play-mute').textContent = state.muted ? '🔇' : '🔊';
  };
  document.getElementById('btn-cheat-open').onclick = openCheatSheetModal;
  document.getElementById('btn-share-open').onclick = openStatsAndShareModal;
  document.getElementById('btn-play-exit').onclick = () => {
    SFX.tap();
    if (session && session.history.length >= 3) {
      finishRound();
    } else {
      showHome();
    }
  };
  document.getElementById('btn-sum-again').onclick = () => startRound();
  document.getElementById('btn-sum-home').onclick = () => { SFX.tap(); showHome(); };

  // Boot
  renderHomeScreen();
  checkIncomingSyncHash();
})();
