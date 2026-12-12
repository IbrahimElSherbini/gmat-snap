// GMAT SNAP — Core Game Engine, Mom 3-Tap Stopwatch, Solo Hybrid Keypad & Progress Sync

(function () {
  const STORAGE_KEY = 'gmat_snap_state_v1';

  const defaultState = () => ({
    mode: 'mom',              // 'mom' | 'solo'
    soloStyle: 'hybrid',      // 'hybrid' | 'flip'
    selectedDecks: ['arithmetic', 'powers', 'fdp', 'traps', 'algebra', 'wordstats'],
    roundType: '15',          // '10' | '15' | '25' | 'sprint'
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
        cards: parsed.cards || {}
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

  function drawNextCard(poolDecks, customCards, lastCardId) {
    if (customCards && customCards.length > 0) {
      const choices = customCards.length > 1
        ? customCards.filter(c => c.id !== lastCardId)
        : customCards;
      return choices[Math.floor(Math.random() * choices.length)];
    }

    // Decide between live generator vs fixed memory card across selected decks
    const activeDecks = poolDecks.length > 0 ? poolDecks : ['arithmetic'];
    const pickedDeckId = activeDecks[Math.floor(Math.random() * activeDecks.length)];
    const fixedInDeck = window.FIXED_CARDS.filter(c => c.deck === pickedDeckId);
    const liveInDeck = window.LIVE_GENERATORS[pickedDeckId] || [];

    // Pure live deck (Mental Math) or mixed deck (FDP, Algebra, Word/Stats ~38% live)
    if (fixedInDeck.length === 0 || (liveInDeck.length > 0 && Math.random() < 0.38)) {
      const gen = liveInDeck[Math.floor(Math.random() * liveInDeck.length)];
      return gen();
    }

    // Weighted sample among fixed cards in this deck
    const candidates = fixedInDeck.length > 1
      ? fixedInDeck.filter(c => c.id !== lastCardId)
      : fixedInDeck;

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
    const isSprint = !customCards && state.roundType === 'sprint';
    const targetCount = customCards
      ? customCards.length
      : isSprint ? 999 : parseInt(state.roundType, 10) || 15;

    session = {
      mode: state.mode,
      decks: [...state.selectedDecks],
      customCards: customCards ? [...customCards] : null,
      remainingCustom: customCards ? [...customCards] : null,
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

    if (!session.isSprint && session.index >= session.targetCount) {
      finishRound();
      return;
    }
    if (session.remainingCustom && session.remainingCustom.length === 0) {
      finishRound();
      return;
    }

    const lastId = session.currentCard?.id || null;
    if (session.remainingCustom) {
      const idx = Math.floor(Math.random() * session.remainingCustom.length);
      session.currentCard = session.remainingCustom.splice(idx, 1)[0];
    } else {
      session.currentCard = drawNextCard(session.decks, null, lastId);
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
    SFX.finish();
    fireConfetti(65);
    renderSummaryScreen();
    showScreen('screen-summary');
  }

  // ==========================================================================
  // SCREEN NAVIGATION & UI RENDERING
  // ==========================================================================
  function showScreen(id) {
    ['screen-home', 'screen-play', 'screen-summary'].forEach(s => {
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

        const wrap = document.createElement('div');
        wrap.className = 'pop-in';
        wrap.style.cssText = 'flex:1; display:flex; flex-direction:column; justify-content:space-between;';
        wrap.innerHTML = `
          <div class="ink-box" style="padding:16px; margin-bottom:10px; text-align:center;">
            <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:8px;">
              <span class="ink-pill" style="background:${deck.color};">${deck.emoji} ${escapeHtml(deck.name)}</span>
              <span id="live-stopwatch" class="ink-pill mono" style="background:#6EE7B7; font-size:13px;">00.0s</span>
            </div>
            <div style="font-size:25px; font-weight:900; line-height:1.2; margin:8px 0 6px;">
              ${escapeHtml(card.prompt)}
            </div>
            <div id="solo-num-box" class="solo-display mono">
              <span id="solo-typed-text">${session.typedVal || '_'}</span><span style="opacity:0.55; font-size:18px;">${escapeHtml(unitLabel)}</span>
            </div>
            <div style="display:flex; justify-content:center; gap:8px; margin-top:8px;">
              <button id="btn-solo-hint" class="ink-btn-sm" style="background:var(--paper); padding:5px 10px; font-size:11.5px;">💡 Hint</button>
              <button id="btn-solo-reveal" class="ink-btn-sm" style="background:var(--c-traps-soft); padding:5px 10px; font-size:11.5px;">👀 Reveal</button>
            </div>
            <div id="solo-hint-box" class="coach-box ${session.hintPeeked ? '' : 'hidden'}" style="text-align:left; margin-top:9px;">
              <div class="coach-text" style="font-size:12.5px;">${escapeHtml(card.tip)}</div>
            </div>
          </div>

          <div class="keypad-grid">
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

  // Physical keyboard support for Mac / desktop speed drills
  window.addEventListener('keydown', (e) => {
    if (!session) return;
    if (session.mode === 'solo' && session.phase === 'keypad') {
      if (e.key >= '0' && e.key <= '9') { e.preventDefault(); handleSoloKey(e.key); }
      else if (e.key === '.') { e.preventDefault(); handleSoloKey('.'); }
      else if (e.key === '-') { e.preventDefault(); handleSoloKey('-'); }
      else if (e.key === 'Backspace') { e.preventDefault(); handleSoloKey('BACK'); }
      else if (e.key === 'Escape') { e.preventDefault(); handleSoloKey('C'); }
    } else if (session.mode === 'solo' && session.phase === 'flip_front' && (e.key === ' ' || e.key === 'Enter')) {
      e.preventDefault();
      document.getElementById('btn-flip-card')?.click();
    } else if ((session.phase === 'flip_back' || session.phase === 'locked') && ['1', '2', '3'].includes(e.key)) {
      e.preventDefault();
      const map = session.phase === 'locked'
        ? { '1': 'grade-missed', '2': 'grade-slow', '3': 'grade-fast' }
        : { '1': 'solo-g-missed', '2': 'solo-g-slow', '3': 'solo-g-fast' };
      document.getElementById(map[e.key])?.click();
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

    document.getElementById('sum-headline').textContent =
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
  // WHATSAPP PROGRESS SYNC LINK (#sync=...)
  // ==========================================================================
  function encodeProgressSyncUrl() {
    const weak = [];
    const learning = [];
    const mastered = [];
    Object.entries(state.cards).forEach(([id, rec]) => {
      if (rec.status === 'weak') weak.push(id);
      else if (rec.status === 'learning') learning.push(id);
      else if (rec.status === 'mastered') mastered.push(id);
    });
    const payload = JSON.stringify({ w: weak, l: learning, m: mastered, b: state.bestStreak });
    const b64 = btoa(unescape(encodeURIComponent(payload)))
      .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    const base = window.location.href.split('#')[0];
    return `${base}#sync=${b64}`;
  }

  function checkIncomingSyncHash() {
    const hash = window.location.hash || '';
    if (!hash.startsWith('#sync=')) return;
    try {
      let b64 = hash.slice(6).replace(/-/g, '+').replace(/_/g, '/');
      while (b64.length % 4) b64 += '=';
      const payload = JSON.parse(decodeURIComponent(escape(atob(b64))));
      const wCount = (payload.w || []).length;
      const mCount = (payload.m || []).length;

      const modal = document.getElementById('modal-sync');
      document.getElementById('sync-modal-body').innerHTML = `
        <div style="font-size:15px; font-weight:800; line-height:1.45; margin-bottom:14px;">
          Found shared progress link with <strong>${wCount} weak-spot cards</strong> and <strong>${mCount} mastered cards</strong>.
          Load this onto this phone so you practice the exact right cards?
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

    const modal = document.getElementById('modal-sync');
    document.getElementById('sync-modal-body').innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
        <div style="font-size:18px; font-weight:900;">📲 Share & Progress</div>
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
          <div class="stat-num mono">🔥 ${state.bestStreak}</div>
          <div class="stat-lbl">Best Streak</div>
        </div>
      </div>

      <div class="ink-box-sm" style="padding:13px; background:var(--white); margin-bottom:12px;">
        <div style="font-size:13px; font-weight:900; margin-bottom:4px;">Sync Weak Spots with Mom on WhatsApp</div>
        <div style="font-size:12px; font-weight:700; color:var(--muted); line-height:1.4; margin-bottom:10px;">
          Send a link containing your latest weak & mastered cards so Mom's phone automatically tests you on what you missed!
        </div>
        <button id="btn-share-whatsapp" class="ink-btn" style="width:100%; padding:12px; background:var(--c-fdp); font-size:13.5px;">
          📤 Share Progress Link
        </button>
        <div id="share-toast" class="hidden" style="margin-top:8px; font-size:12px; font-weight:800; color:#065F46; text-align:center;">
          ✅ Link copied! Paste it in WhatsApp.
        </div>
      </div>

      <button id="btn-reset-data" class="mini-link" style="display:block; margin:4px auto 0; color:#BE123C;">
        Reset all saved progress on this device
      </button>
    `;
    modal.classList.remove('hidden');

    document.getElementById('btn-close-modal').onclick = () => modal.classList.add('hidden');
    document.getElementById('btn-share-whatsapp').onclick = async () => {
      SFX.tap();
      const url = encodeProgressSyncUrl();
      if (navigator.share) {
        try {
          await navigator.share({
            title: 'GMAT SNAP — Ibrahim\'s Progress Link',
            text: 'Tap this link to quiz me on my latest GMAT SNAP cards!',
            url
          });
          return;
        } catch (err) {}
      }
      try {
        await navigator.clipboard.writeText(url);
      } catch (e) {}
      document.getElementById('share-toast').classList.remove('hidden');
    };

    document.getElementById('btn-reset-data').onclick = () => {
      if (confirm('Reset all mastered & weak card stats on this phone?')) {
        state.cards = {};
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
