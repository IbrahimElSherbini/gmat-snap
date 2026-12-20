// GMAT SNAP — Full-Screen Study Cheat Sheet (Interactive Times Table Grid, Squares, Cubes, Powers, FDP, Primes & GMAT Cards)

(function () {
  let csMainTab = 'charts';      // 'charts' | 'gmat'
  let csChart = 'times';         // 'times' | 'squares' | 'cubes' | 'fdp' | 'primes'
  let csTimesRange = '2_12';     // '2_12' | '13_20' | '2_20'
  let csBlur = false;
  let csGmatFilter = 'all';
  let csGmatQuery = '';

  const PRIMES_100 = new Set([2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97]);
  const FAKE_PRIMES_100 = { 51: '3×17', 57: '3×19', 69: '3×23', 87: '3×29', 91: '7×13' };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function showCheatSheet() {
    ['screen-home', 'screen-study', 'screen-play', 'screen-summary', 'screen-basics-play', 'screen-cheatsheet'].forEach(s => {
      document.getElementById(s)?.classList.toggle('hidden', s !== 'screen-cheatsheet');
    });
    renderCheatSheet();
  }

  function closeCheatSheet() {
    if (window.GMAT_APP && window.GMAT_APP.showHome) {
      window.GMAT_APP.showHome();
    }
  }

  function jumpToBasicsTopic(topicId) {
    if (window.GMAT_APP && window.GMAT_APP.openBasicsTopic) {
      window.GMAT_APP.openBasicsTopic(topicId);
    } else if (window.GMAT_APP && window.GMAT_APP.showBasicsHome) {
      window.GMAT_APP.showBasicsHome();
    }
  }

  function renderCheatSheet() {
    const root = document.getElementById('cs-body');
    if (!root) return;

    document.getElementById('cs-tab-charts').classList.toggle('active', csMainTab === 'charts');
    document.getElementById('cs-tab-gmat').classList.toggle('active', csMainTab === 'gmat');

    const blurBtn = document.getElementById('cs-btn-blur');
    blurBtn.classList.toggle('hidden', csMainTab !== 'charts');
    blurBtn.textContent = csBlur ? '👀 Show Answers' : '🙈 Blur Answers';
    blurBtn.style.background = csBlur ? '#FDE047' : '#7DD3FC';

    if (csMainTab === 'gmat') {
      renderGmatCardsSection(root);
      return;
    }

    const chartTabs = [
      { id: 'times',   label: '✖️ Times Grid',     color: '#FEF9C3' },
      { id: 'squares', label: '🚀 Squares & √',    color: '#E0F2FE' },
      { id: 'cubes',   label: '🧊 Cubes & Powers', color: '#EDE9FE' },
      { id: 'fdp',     label: '🥧 Fractions ↔ %',  color: '#D1FAE5' },
      { id: 'primes',  label: '🎯 Primes & n!',    color: '#FFE4E6' }
    ];

    root.innerHTML = `
      <div class="cs-subbar">
        <div class="cs-chart-pills">
          ${chartTabs.map(t => `
            <button class="cs-chart-pill ${csChart === t.id ? 'active' : ''}" data-c="${t.id}" style="background:${csChart === t.id ? 'var(--ink)' : t.color}; color:${csChart === t.id ? 'var(--paper)' : 'var(--ink)'};">
              ${t.label}
            </button>
          `).join('')}
        </div>
        <button id="cs-btn-quiz-this" class="ink-btn-sm" style="padding:8px 14px; background:var(--c-fdp); font-size:12.5px; white-space:nowrap;">
          ⚡ Practice This in Basics →
        </button>
      </div>
      <div id="cs-chart-stage" class="${csBlur ? 'cs-blurred' : ''}"></div>
    `;

    root.querySelectorAll('.cs-chart-pill').forEach(btn => {
      btn.onclick = () => {
        csChart = btn.dataset.c;
        renderCheatSheet();
      };
    });

    const topicMap = { times: 'mul', squares: 'sq', cubes: 'cb', fdp: 'frac', primes: 'mul' };
    document.getElementById('cs-btn-quiz-this').onclick = () => {
      if (csChart === 'primes' && window.GMAT_APP && window.GMAT_APP.openLearnTab) {
        window.GMAT_APP.openLearnTab();
      } else {
        jumpToBasicsTopic(topicMap[csChart] || 'mul');
      }
    };

    const stage = document.getElementById('cs-chart-stage');
    if (csChart === 'times') renderTimesGrid(stage);
    else if (csChart === 'squares') renderSquaresPoster(stage);
    else if (csChart === 'cubes') renderCubesPoster(stage);
    else if (csChart === 'fdp') renderFdpPoster(stage);
    else if (csChart === 'primes') renderPrimesPoster(stage);
  }

  // --------------------------------------------------------------------------
  // 1. INTERACTIVE TIMES TABLE GRID (2×–12×, 13×–20×, or Full 2×–20×)
  // --------------------------------------------------------------------------
  function renderTimesGrid(stage) {
    let rows = [], cols = [];
    if (csTimesRange === '2_12') {
      for (let r = 2; r <= 12; r++) rows.push(r);
      for (let c = 2; c <= 12; c++) cols.push(c);
    } else if (csTimesRange === '13_20') {
      for (let r = 13; r <= 20; r++) rows.push(r);
      for (let c = 2; c <= 10; c++) cols.push(c);
    } else {
      for (let r = 2; r <= 20; r++) rows.push(r);
      for (let c = 2; c <= 12; c++) cols.push(c);
    }

    stage.innerHTML = `
      <div class="ink-box cs-poster-card">
        <div class="cs-times-head">
          <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap;">
            <button class="pool-pill ${csTimesRange === '2_12' ? 'active' : ''}" data-tr="2_12">2× to 12×</button>
            <button class="pool-pill ${csTimesRange === '13_20' ? 'active' : ''}" data-tr="13_20">13× to 20×</button>
            <button class="pool-pill ${csTimesRange === '2_20' ? 'active' : ''}" data-tr="2_20">Full 2× to 20×</button>
          </div>
          <div id="cs-times-readout" class="ink-pill mono" style="background:var(--c-arithmetic-soft); font-size:13.5px;">
            Hover or tap any cell to highlight
          </div>
        </div>

        <div class="cs-grid-scroll">
          <table class="times-table mono" id="cs-times-tbl">
            <thead>
              <tr>
                <th class="tt-corner">×</th>
                ${cols.map(c => `<th class="tt-col-h" data-c="${c}">${c}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${rows.map(r => `
                <tr>
                  <th class="tt-row-h" data-r="${r}">${r}</th>
                  ${cols.map(c => {
                    const isSq = r === c;
                    return `<td class="tt-cell ${isSq ? 'tt-sq' : ''}" data-r="${r}" data-c="${c}" data-val="${r * c}">
                      <span class="cs-ans">${r * c}</span>
                    </td>`;
                  }).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <div style="margin-top:10px; font-size:11.5px; font-weight:700; color:var(--muted); display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px;">
          <span>💡 Blue diagonal cells are <strong>perfect squares</strong> (${csTimesRange === '13_20' ? 'switch to 2×–12× to see squares diagonal' : '2² to 12²'}).</span>
          <span>${csBlur ? 'Hover or tap any blurred cell to peek!' : 'Keep this open while writing tables on paper.'}</span>
        </div>
      </div>
    `;

    stage.querySelectorAll('[data-tr]').forEach(btn => {
      btn.onclick = () => { csTimesRange = btn.dataset.tr; renderCheatSheet(); };
    });

    const tbl = document.getElementById('cs-times-tbl');
    const readout = document.getElementById('cs-times-readout');

    function highlightCell(r, c, val) {
      tbl.querySelectorAll('.tt-hi, .tt-active, .tt-head-hi').forEach(el => {
        el.classList.remove('tt-hi', 'tt-active', 'tt-head-hi');
      });
      tbl.querySelectorAll(`[data-r="${r}"]`).forEach(el => el.classList.add('tt-hi'));
      tbl.querySelectorAll(`[data-c="${c}"]`).forEach(el => el.classList.add('tt-hi'));
      const exact = tbl.querySelector(`td[data-r="${r}"][data-c="${c}"]`);
      if (exact) {
        exact.classList.add('tt-active');
        exact.classList.add('unblurred');
      }
      tbl.querySelector(`.tt-row-h[data-r="${r}"]`)?.classList.add('tt-head-hi');
      tbl.querySelector(`.tt-col-h[data-c="${c}"]`)?.classList.add('tt-head-hi');
      readout.innerHTML = `<strong>${r} × ${c} = ${val}</strong>`;
      readout.style.background = '#6EE7B7';
    }

    tbl.querySelectorAll('td.tt-cell').forEach(td => {
      const r = td.dataset.r, c = td.dataset.c, v = td.dataset.val;
      td.onmouseenter = () => highlightCell(r, c, v);
      td.onclick = () => {
        highlightCell(r, c, v);
        td.classList.toggle('pinned-peek');
      };
    });
  }

  // --------------------------------------------------------------------------
  // 2. SQUARES (1²–25²) & ROOT ESTIMATES POSTER
  // --------------------------------------------------------------------------
  function renderSquaresPoster(stage) {
    const col = (lo, hi) => {
      let html = '';
      for (let n = lo; n <= hi; n++) {
        html += `<div class="cs-kv-row" onclick="this.classList.toggle('pinned-peek')">
          <span class="mono cs-k">${n}²</span>
          <span class="mono cs-v cs-ans">${n * n}</span>
        </div>`;
      }
      return html;
    };

    stage.innerHTML = `
      <div class="cs-cols-3">
        <div class="ink-box cs-col-card">
          <div class="cs-col-title" style="background:var(--c-powers-soft);">🚀 Squares 1² – 10²</div>
          <div class="cs-kv-list">${col(1, 10)}</div>
        </div>

        <div class="ink-box cs-col-card">
          <div class="cs-col-title" style="background:var(--c-powers);">🔥 Squares 11² – 20²</div>
          <div class="cs-kv-list">${col(11, 20)}</div>
          <div class="cs-note">💡 Swap twins: <strong>13² = 169</strong> ↔ <strong>14² = 196</strong></div>
        </div>

        <div class="ink-box cs-col-card">
          <div class="cs-col-title" style="background:var(--c-arithmetic-soft);">⚡ 21² – 25² &amp; Root Estimates</div>
          <div class="cs-kv-list">
            ${col(21, 25)}
            <div class="cs-kv-row" onclick="this.classList.toggle('pinned-peek')"><span class="mono cs-k">35²</span><span class="mono cs-v cs-ans">1,225</span></div>
            <div class="cs-kv-row" onclick="this.classList.toggle('pinned-peek')"><span class="mono cs-k">45²</span><span class="mono cs-v cs-ans">2,025</span></div>
            <div style="border-top:2px dashed rgba(24,24,27,0.18); margin:6px 0;"></div>
            <div class="cs-kv-row" onclick="this.classList.toggle('pinned-peek')"><span class="mono cs-k">√2</span><span class="mono cs-v cs-ans">≈ 1.41</span></div>
            <div class="cs-kv-row" onclick="this.classList.toggle('pinned-peek')"><span class="mono cs-k">√3</span><span class="mono cs-v cs-ans">≈ 1.73</span></div>
            <div class="cs-kv-row" onclick="this.classList.toggle('pinned-peek')"><span class="mono cs-k">√5</span><span class="mono cs-v cs-ans">≈ 2.24</span></div>
            <div class="cs-kv-row" onclick="this.classList.toggle('pinned-peek')"><span class="mono cs-k">√6</span><span class="mono cs-v cs-ans">≈ 2.45</span></div>
            <div class="cs-kv-row" onclick="this.classList.toggle('pinned-peek')"><span class="mono cs-k">√10</span><span class="mono cs-v cs-ans">≈ 3.16</span></div>
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 3. CUBES (1³–10³) & POWERS OF 2, 3, 4, 5 POSTER
  // --------------------------------------------------------------------------
  function renderCubesPoster(stage) {
    const sup = n => String(n).replace(/0/g,'⁰').replace(/1/g,'¹').replace(/2/g,'²').replace(/3/g,'³').replace(/4/g,'⁴').replace(/5/g,'⁵').replace(/6/g,'⁶').replace(/7/g,'⁷').replace(/8/g,'⁸').replace(/9/g,'⁹');
    const powRows = (base, maxE) => {
      let html = '';
      for (let e = 1; e <= maxE; e++) {
        html += `<div class="cs-kv-row" onclick="this.classList.toggle('pinned-peek')">
          <span class="mono cs-k">${base}${sup(e)}</span>
          <span class="mono cs-v cs-ans">${(base ** e).toLocaleString()}</span>
        </div>`;
      }
      return html;
    };
    let cubeRows = '';
    for (let n = 1; n <= 10; n++) {
      cubeRows += `<div class="cs-kv-row" onclick="this.classList.toggle('pinned-peek')">
        <span class="mono cs-k">${n}³</span>
        <span class="mono cs-v cs-ans">${(n ** 3).toLocaleString()}</span>
      </div>`;
    }

    stage.innerHTML = `
      <div class="cs-cols-4">
        <div class="ink-box cs-col-card">
          <div class="cs-col-title" style="background:var(--c-algebra);">🧊 Cubes 1³ – 10³</div>
          <div class="cs-kv-list">${cubeRows}</div>
        </div>
        <div class="ink-box cs-col-card">
          <div class="cs-col-title" style="background:var(--c-powers);">🔋 Powers of 2</div>
          <div class="cs-kv-list">${powRows(2, 10)}</div>
        </div>
        <div class="ink-box cs-col-card">
          <div class="cs-col-title" style="background:var(--c-fdp);">⚡ Powers of 3</div>
          <div class="cs-kv-list">${powRows(3, 6)}</div>
          <div class="cs-note">Notice: <strong>3⁶ = 9³ = 27² = 729</strong></div>
        </div>
        <div class="ink-box cs-col-card">
          <div class="cs-col-title" style="background:var(--c-wordstats);">🔥 Powers of 4 &amp; 5</div>
          <div class="cs-kv-list">
            ${powRows(4, 5)}
            <div style="border-top:2px dashed rgba(24,24,27,0.18); margin:6px 0;"></div>
            ${powRows(5, 4)}
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 4. FRACTIONS ↔ DECIMALS ↔ PERCENTS (MANHATTAN PREP 3-COLUMN LAYOUT)
  // --------------------------------------------------------------------------
  function renderFdpPoster(stage) {
    const SEEDS = new Set(['1/3', '1/6', '1/12', '1/8', '1/16', '1/7', '1/9', '1/11']);
    const groups = [
      {
        title: 'Halves, Quarters & >100%', bg: 'var(--c-fdp-soft)',
        rows: [
          ['1/2', '0.5', '50%'], ['3/2', '1.5', '150%'],
          ['1/4', '0.25', '25%'], ['3/4', '0.75', '75%'],
          ['5/4', '1.25', '125%'], ['7/4', '1.75', '175%']
        ]
      },
      {
        title: 'Thirds, Sixths & Twelfths', bg: 'var(--c-powers-soft)',
        rows: [
          ['1/3', '0.333', '33.3%'], ['2/3', '0.667', '66.7%'], ['4/3', '1.333', '133.3%'],
          ['1/6', '0.167', '16.7%'], ['5/6', '0.833', '83.3%'],
          ['1/12', '0.083', '8.3%'], ['5/12', '0.417', '41.7%']
        ]
      },
      {
        title: 'Eighths & Fifths', bg: 'var(--c-arithmetic-soft)',
        rows: [
          ['1/8', '0.125', '12.5%'], ['3/8', '0.375', '37.5%'],
          ['5/8', '0.625', '62.5%'], ['7/8', '0.875', '87.5%'],
          ['1/5', '0.2', '20%'], ['2/5', '0.4', '40%'],
          ['3/5', '0.6', '60%'], ['4/5', '0.8', '80%']
        ]
      },
      {
        title: '7ths, 9ths, 11ths & Small Units', bg: 'var(--c-algebra-soft)',
        rows: [
          ['1/7', '0.143', '14.3%'], ['2/7', '0.286', '28.6%'], ['3/7', '0.429', '42.9%'],
          ['1/9', '0.111', '11.1%'], ['4/9', '0.444', '44.4%'],
          ['1/11', '0.091', '9.09%'], ['2/11', '0.182', '18.18%'],
          ['1/16', '0.0625', '6.25%'], ['1/20', '0.05', '5%'], ['1/25', '0.04', '4%'], ['1/50', '0.02', '2%']
        ]
      }
    ];

    stage.innerHTML = `
      <div class="fdp-legend">
        <span class="fdp-seed-dot" aria-hidden="true"></span>
        <span><strong>8 Seeds</strong> — memorise these first; every other row is built from them.</span>
      </div>
      <div class="cs-cols-2">
        ${groups.map(g => `
          <div class="ink-box cs-col-card">
            <div class="cs-col-title" style="background:${g.bg};">${esc(g.title)}</div>
            <table class="fdp-table mono">
              <thead><tr><th>Fraction</th><th>Decimal</th><th>Percent</th></tr></thead>
              <tbody>
                ${g.rows.map(([f, d, p]) => {
                  const isSeed = SEEDS.has(f);
                  return `
                  <tr class="${isSeed ? 'fdp-seed-row' : ''}" onclick="this.classList.toggle('pinned-peek')">
                    <td style="font-weight:900;">
                      <span class="fdp-frac-wrap">
                        <span class="${isSeed ? 'fdp-seed-dot' : 'fdp-seed-spacer'}" ${isSeed ? 'title="Seed fraction — memorise this first"' : ''}></span>
                        <span>${f}</span>
                      </span>
                    </td>
                    <td><span class="cs-ans">${d}</span></td>
                    <td style="font-weight:900; color:#065F46;"><span class="cs-ans">${p}</span></td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        `).join('')}
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 5. PRIMES 1–100 GRID, FAKE PRIMES & FACTORIALS (0!–7!)
  // --------------------------------------------------------------------------
  function renderPrimesPoster(stage) {
    let cells = '';
    for (let n = 1; n <= 100; n++) {
      const isP = PRIMES_100.has(n);
      const fake = FAKE_PRIMES_100[n];
      const cls = isP ? 'pg-prime' : fake ? 'pg-fake' : 'pg-norm';
      const title = isP ? `${n} is Prime` : fake ? `Fake Prime Trap! ${n} = ${fake}` : String(n);
      cells += `<div class="pg-cell ${cls}" title="${esc(title)}">${n}</div>`;
    }

    const fakeList = [
      ['51', '3 × 17'], ['57', '3 × 19'], ['69', '3 × 23'], ['87', '3 × 29'],
      ['91', '7 × 13'], ['111', '3 × 37'], ['119', '7 × 17'], ['133', '7 × 19'],
      ['143', '11 × 13'], ['161', '7 × 23'], ['221', '13 × 17']
    ];
    const facs = [
      ['0!', '1'], ['1!', '1'], ['2!', '2'], ['3!', '6'],
      ['4!', '24'], ['5!', '120'], ['6!', '720'], ['7!', '5,040']
    ];

    stage.innerHTML = `
      <div class="cs-primes-layout">
        <div class="ink-box cs-col-card">
          <div class="cs-col-title" style="background:var(--c-fdp-soft);">🟢 All 25 Primes Under 100 (Red Ring = Fake Prime Trap!)</div>
          <div class="prime-grid mono">${cells}</div>
          <div class="cs-note">Remember: <strong>1 is NOT prime</strong> · <strong>2 is the only even prime</strong> · <strong>97</strong> is the largest 2-digit prime.</div>
        </div>

        <div style="display:flex; flex-direction:column; gap:14px;">
          <div class="ink-box cs-col-card">
            <div class="cs-col-title" style="background:var(--c-traps-soft);">🎯 GMAT Fake Primes</div>
            <div class="cs-kv-list" style="display:grid; grid-template-columns:1fr 1fr; gap:5px;">
              ${fakeList.map(([n, f]) => `
                <div class="cs-kv-row" onclick="this.classList.toggle('pinned-peek')">
                  <span class="mono cs-k">${n}</span>
                  <span class="mono cs-v cs-ans" style="font-size:12.5px;">${f}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="ink-box cs-col-card">
            <div class="cs-col-title" style="background:var(--c-arithmetic-soft);">❗ Factorials (0! to 7!)</div>
            <div class="cs-kv-list" style="display:grid; grid-template-columns:1fr 1fr; gap:5px;">
              ${facs.map(([k, v]) => `
                <div class="cs-kv-row" onclick="this.classList.toggle('pinned-peek')">
                  <span class="mono cs-k">${k}</span>
                  <span class="mono cs-v cs-ans">${v}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // SECTION 2: ALL 280 GMAT FOCUS CARDS & WEAK SPOTS (FULL-SCREEN SEARCHABLE)
  // --------------------------------------------------------------------------
  function renderGmatCardsSection(root) {
    const savedCards = (() => {
      try { return JSON.parse(localStorage.getItem('gmat_snap_state_v1') || '{}').cards || {}; }
      catch (e) { return {}; }
    })();

    const deckMap = {};
    (window.GMAT_DECKS || []).forEach(d => { deckMap[d.id] = d; });

    const allCards = window.FIXED_CARDS || [];
    const weakCount = allCards.filter(c => savedCards[c.id]?.status === 'weak').length;

    const items = allCards.filter(c => {
      if (csGmatFilter === 'weak') {
        if (savedCards[c.id]?.status !== 'weak') return false;
      } else if (csGmatFilter !== 'all') {
        if (c.deck !== csGmatFilter) return false;
      }
      if (csGmatQuery) {
        const hay = (c.prompt + ' ' + c.answer + ' ' + c.tip).toLowerCase();
        if (!hay.includes(csGmatQuery)) return false;
      }
      return true;
    });

    root.innerHTML = `
      <div class="ink-box cs-poster-card">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:10px;">
          <input id="cs-gmat-search" class="cheat-search" style="margin:0; max-width:340px;" type="search" placeholder="Search 280 GMAT cards (e.g. 91, 5/4, 243, SD)..." value="${esc(csGmatQuery)}" />
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="mono" style="font-size:12px; font-weight:800; color:var(--muted);">${items.length} cards</span>
            ${items.length > 0 && (csGmatFilter !== 'all' || csGmatQuery) ? `
              <button id="cs-drill-gmat" class="ink-btn-sm" style="padding:7px 13px; background:var(--c-arithmetic); font-size:12px;">
                ⚡ Drill These ${Math.min(items.length, 25)} →
              </button>
            ` : ''}
          </div>
        </div>

        <div class="cheat-filters" style="margin-bottom:12px;">
          <button class="filter-pill ${csGmatFilter === 'all' ? 'active' : ''}" data-gf="all">All (${allCards.length})</button>
          <button class="filter-pill ${csGmatFilter === 'weak' ? 'active' : ''}" data-gf="weak" style="background:var(--c-traps-soft);">🔴 Weak (${weakCount})</button>
          ${(window.GMAT_DECKS || []).map(d => `
            <button class="filter-pill ${csGmatFilter === d.id ? 'active' : ''}" data-gf="${d.id}" style="background:${d.soft};">${d.emoji} ${esc(d.name)}</button>
          `).join('')}
        </div>

        <div class="cs-gmat-grid">
          ${items.length === 0 ? `
            <div style="grid-column:1/-1; text-align:center; padding:24px; color:var(--muted); font-weight:800;">
              ${csGmatFilter === 'weak' ? 'Zero weak cards right now — nice!' : 'No matching cards found.'}
            </div>
          ` : items.map(c => {
            const d = deckMap[c.deck] || { color: '#FDE047', emoji: '⚡', name: 'GMAT' };
            const st = savedCards[c.id]?.status || 'new';
            const dot = st === 'mastered' ? '🟢 Mastered' : st === 'weak' ? '🔴 Weak' : st === 'learning' ? '🟡 Learning' : '⚪ New';
            return `
              <div class="review-item" style="padding:11px 13px;">
                <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:4px;">
                  <span class="ink-pill" style="background:${d.color}; font-size:10px; padding:2px 7px;">${d.emoji} ${esc(d.name)}</span>
                  <span style="font-size:10.5px; font-weight:800; color:var(--muted);">${dot}</span>
                </div>
                <div style="display:flex; align-items:baseline; justify-content:space-between; gap:8px;">
                  <span style="font-size:14.5px; font-weight:900;">${esc(c.prompt)}</span>
                  <span style="font-size:15px; font-weight:900; color:#065F46; text-align:right;">${esc(c.answer)}</span>
                </div>
                <div style="margin-top:4px; font-size:11.5px; font-weight:700; color:var(--muted); line-height:1.35;">
                  💡 ${esc(c.tip)}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    const inp = document.getElementById('cs-gmat-search');
    inp.oninput = (e) => {
      csGmatQuery = e.target.value.trim().toLowerCase();
      const pos = e.target.selectionStart;
      renderCheatSheet();
      const fresh = document.getElementById('cs-gmat-search');
      if (fresh) { fresh.focus(); fresh.setSelectionRange(pos, pos); }
    };
    root.querySelectorAll('[data-gf]').forEach(btn => {
      btn.onclick = () => { csGmatFilter = btn.dataset.gf; renderCheatSheet(); };
    });
    const drillBtn = document.getElementById('cs-drill-gmat');
    if (drillBtn && window.GMAT_APP && window.GMAT_APP.startCustomGmatRound) {
      drillBtn.onclick = () => {
        const shuffled = [...items].sort(() => Math.random() - 0.5).slice(0, 25);
        window.GMAT_APP.startCustomGmatRound(shuffled);
      };
    }
  }

  // Keyboard shortcuts when Cheat Sheet screen is open
  window.addEventListener('keydown', (e) => {
    const scr = document.getElementById('screen-cheatsheet');
    if (!scr || scr.classList.contains('hidden')) return;
    if (document.activeElement?.tagName === 'INPUT') {
      if (e.key === 'Escape') document.activeElement.blur();
      return;
    }
    if (e.key === 'Escape') { e.preventDefault(); closeCheatSheet(); }
    else if ((e.key === 'b' || e.key === 'B' || e.key === 'c' || e.key === 'C') && csMainTab === 'charts') {
      e.preventDefault();
      csBlur = !csBlur;
      renderCheatSheet();
    }
  });

  window.GMAT_CHEATSHEET = {
    open: showCheatSheet,
    initListeners: () => {
      document.getElementById('cs-btn-back').onclick = closeCheatSheet;
      document.getElementById('cs-tab-charts').onclick = () => { csMainTab = 'charts'; renderCheatSheet(); };
      document.getElementById('cs-tab-gmat').onclick = () => { csMainTab = 'gmat'; renderCheatSheet(); };
      document.getElementById('cs-btn-blur').onclick = () => { csBlur = !csBlur; renderCheatSheet(); };
    }
  };
})();
