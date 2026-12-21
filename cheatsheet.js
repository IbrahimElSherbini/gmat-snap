// GMAT SNAP — Full-Screen Study Sheet (Number Charts, Rules & Formulas, and All GMAT Cards)

(function () {
  let csMainTab = 'charts';      // 'charts' | 'rules' | 'gmat'
  let csChart = 'times';         // 'times' | 'squares' | 'cubes' | 'fdp' | 'primes'
  let csRuleTab = 'frac_alg';    // 'frac_alg' | 'exp_root' | 'num_prop' | 'ineq_abs' | 'word_stats' | 'lines_seq'
  let csTimesRange = '2_12';     // '2_12' | '13_20' | '2_20'
  let csBlur = false;
  let csGmatFilter = 'all';
  let csGmatQuery = '';

  const PRIMES_100 = new Set([2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97]);
  const FAKE_PRIMES_100 = { 51: '3×17', 57: '3×19', 69: '3×23', 87: '3×29', 91: '7×13' };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function vFrac(num, den) {
    return `<span class="vfrac"><span class="vf-n">${num}</span><span class="vf-d">${den}</span></span>`;
  }

  // Convert math fractions (e.g. 3/4, a/b, (a + b) / c, √a / √b) into real stacked vertical fractions
  // while leaving English prose slashes (e.g. Add / Subtract, and/or, M/D) untouched.
  function fmtMath(raw) {
    let s = esc(raw);

    // 1. Protect explicit English prose slashes with a temporary sentinel
    const proseProtect = [
      'and/or', 'Add/Sub', 'Mult/Div', 'M/D', 'A/S', '0/5', '÷2/÷3',
      'Toward/Away', 'Add / Subtract', 'Multiply / Divide', '&lt; / &gt;', 'km/h', 'mi/h',
      'compounds/year', 'inequality/exponent', 'even/odd', 'Even / Odd'
    ];
    const tokens = [];
    proseProtect.forEach(p => {
      if (s.includes(p)) {
        const idx = tokens.length;
        tokens.push(p);
        s = s.split(p).join(`@@PROSE_${idx}@@`);
      }
    });

    // 2. Special nested / complex fraction patterns first
    s = s.replace(/\ba \/ \(b\/c\)/g, () => vFrac('a', vFrac('b', 'c')));
    s = s.replace(/\(a\/b\) \/ c/g, () => vFrac(vFrac('a', 'b'), 'c'));
    s = s.replace(/6 \/ \(3\/4\)/g, () => vFrac('6', vFrac('3', '4')));
    s = s.replace(/\(1\/2\) \/ 5/g, () => vFrac(vFrac('1', '2'), '5'));
    s = s.replace(/n! \/ \[\(n−k\)!k!\]/g, () => vFrac('n!', '(n−k)!k!'));
    s = s.replace(/N! \/ \(r₁!r₂!\)/g, () => vFrac('N!', 'r₁!r₂!'));
    s = s.replace(/n! \/ \(n−k\)!/g, () => vFrac('n!', '(n−k)!'));
    s = s.replace(/\(\(New − Old\) \/ Old\)/g, () => vFrac('New − Old', 'Old'));
    s = s.replace(/\(\(High − Low\)\/Step\)/g, () => vFrac('High − Low', 'Step'));
    s = s.replace(/\(First \+ Last\)\/2/g, () => vFrac('First + Last', '2'));
    s = s.replace(/\(a \+ b\)\/2/g, () => vFrac('a + b', '2'));
    s = s.replace(/\(n\+1\)\/2th/g, () => `${vFrac('n + 1', '2')}th`);
    s = s.replace(/\(n\/2\+1\)th/g, () => `(${vFrac('n', '2')} + 1)th`);
    s = s.replace(/n\/2th/g, () => `${vFrac('n', '2')}th`);
    s = s.replace(/Fav\/Total/g, () => vFrac('Favorable', 'Total'));
    s = s.replace(/Total D \/ Total T/g, () => vFrac('Total D', 'Total T'));
    s = s.replace(/ΔDistance \/ ΔRate/g, () => vFrac('ΔDistance', 'ΔRate'));
    s = s.replace(/Rise \/ Run/g, () => vFrac('Rise', 'Run'));
    s = s.replace(/Even \/ Even/g, () => vFrac('Even', 'Even'));

    // 3. Parenthesized numerator & denominator: (expr) / (expr)
    s = s.replace(/\(([^()\/]+)\)\s*\/\s*\(([^()\/]+)\)/g, (_, n, d) => vFrac(n.trim(), d.trim()));

    // 4. Parenthesized numerator / simple denominator: (expr) / tok
    s = s.replace(/\(([^()\/]+)\)\s*\/\s*([A-Za-z0-9√∛ₐ-ₜ⁰-⁹¹²³ₙ₁₂−]+)/g, (_, n, d) => vFrac(n.trim(), d.trim()));

    // 5. Simple numerator / parenthesized denominator: tok / (expr)
    s = s.replace(/([A-Za-z0-9√∛ₐ-ₜ⁰-⁹¹²³ₙ₁₂−!]+)\s*\/\s*\(([^()\/]+)\)/g, (_, n, d) => vFrac(n.trim(), d.trim()));

    // 6. Simple math fraction: tok/tok or tok / tok (digits+powers, 1-2 char math symbols/vars/powers/roots)
    const mTok = '(?:−?\\d+[ᵃᵇⁿ⁰-⁹¹²³]*|[√∛]\\d+|[√∛][a-z]|(?<![A-Za-z])[a-zA-Z]{1,2}[ᵃᵇⁿ⁰-⁹¹²³₁₂]?(?![A-Za-z]))';
    const simpleRe = new RegExp(`(${mTok})\\s*\\/\\s*(${mTok})`, 'g');
    s = s.replace(simpleRe, (_, n, d) => vFrac(n.trim(), d.trim()));

    // 7. Restore protected English prose slashes
    tokens.forEach((p, idx) => {
      s = s.split(`@@PROSE_${idx}@@`).join(p);
    });
    return s;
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
    document.getElementById('cs-tab-rules')?.classList.toggle('active', csMainTab === 'rules');
    document.getElementById('cs-tab-gmat').classList.toggle('active', csMainTab === 'gmat');

    const blurBtn = document.getElementById('cs-btn-blur');
    blurBtn.classList.toggle('hidden', csMainTab === 'gmat');
    blurBtn.textContent = csBlur ? '👀 Show Answers' : '🙈 Blur Answers';
    blurBtn.style.background = csBlur ? '#FDE047' : '#7DD3FC';

    if (csMainTab === 'rules') {
      renderRulesSection(root);
      return;
    }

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
    const SEEDS = new Set(['1/2', '1/3', '1/4', '1/5', '1/6', '1/7', '1/8', '1/9', '1/11', '1/12', '1/16']);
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
        <span class="fdp-seed-swatch" aria-hidden="true"></span>
        <span><strong>Base ${vFrac('1', 'x')} Anchors</strong> — know these first; every other row is built from them.</span>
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
                  const [fn, fd] = f.split('/');
                  return `
                  <tr class="${isSeed ? 'fdp-seed-row' : ''}" onclick="this.classList.toggle('pinned-peek')" ${isSeed ? 'title="Base anchor fraction — memorise this first"' : ''}>
                    <td style="font-weight:900;">${fd ? vFrac(fn, fd) : esc(f)}</td>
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
  // RULES & FORMULAS SECTION (6 CLEAN SUB-TABS — COMPLETE GMAT FOCUS MECHANICS)
  // --------------------------------------------------------------------------
  const RULE_SECTIONS = {
    frac_alg: {
      label: '🍕 Fractions & Algebra',
      color: '#FEF9C3',
      practiceTopic: 'fracops',
      practiceLabel: '⚡ Practice Fraction Ops in Basics →',
      items: [
        { name: 'Add / Subtract Fractions', rule: 'Same denom: (a ± c) / b · Different denom: (ad ± bc) / bd', ex: '2/3 + 1/4 = (8 + 3) / 12 = 11/12' },
        { name: 'Multiply Fractions', rule: '(a/b) × (c/d) = (ac) / (bd)', ex: '2/3 × 9/10 → cancel 2 & 10, 3 & 9 → 3/5', trap: 'Always cancel diagonally FIRST before multiplying!' },
        { name: 'Divide Fractions (Keep-Change-Flip)', rule: '(a/b) ÷ (c/d) = (a/b) × (d/c) = (ad) / (bc)', ex: '2/3 ÷ 5/7 = 2/3 × 7/5 = 14/15' },
        { name: 'Stacked / Complex Fractions', rule: 'a / (b/c) = ac / b · (a/b) / c = a / (bc)', ex: '6 / (3/4) = 6 × 4/3 = 8 · (1/2) / 5 = 1/10' },
        { name: 'Bow-Tie Fraction Compare', rule: 'For positive fractions: a/b > c/d iff ad > bc', ex: '3/4 vs 5/7 → 21 > 20, so 3/4 > 5/7' },
        { name: 'Split Numerator vs Denominator', rule: '(a + b) / c = a/c + b/c  ✅ LEGAL', ex: '(6 + 9) / 3 = 6/3 + 9/3 = 2 + 3 = 5', trap: 'c / (a + b) ≠ c/a + c/b  ❌ NEVER split a denominator!' },
        { name: 'Cross-Multiply Rule', rule: 'ONLY across "=": a/b = c/d → ad = bc', ex: '3/x = 6/10 → 6x = 30 → x = 5', trap: 'Never cross-multiply across +, −, ×, or across < / > with an unknown sign!' },
        { name: 'Negative Sign in a Fraction', rule: '−(a/b) = (−a)/b = a/(−b)', ex: '−(3/4) = −3/4 = 3/(−4)', trap: 'One negative sign only — (−a)/(−b) = +a/b!' },
        { name: 'Square of a Sum', rule: '(a + b)² = a² + 2ab + b²', ex: '(x + 4)² = x² + 8x + 16', trap: 'Don’t forget the middle +2ab term!' },
        { name: 'Square of a Difference', rule: '(a − b)² = a² − 2ab + b²', ex: '(x − 5)² = x² − 10x + 25', trap: 'Last term is ALWAYS +b² because (−b)² = +b².' },
        { name: 'Difference of Squares', rule: 'a² − b² = (a − b)(a + b)', ex: '4x² − 25 = (2x − 5)(2x + 5) · 19² − 1 = 18×20 = 360', trap: 'a² + b² does NOT factor!' },
        { name: 'Distribute a Negative & Flipped Subtraction', rule: '−(a − b) = b − a · (a − b) / (b − a) = −1', ex: '(x − 7) / (7 − x) = −1 (for x ≠ 7)' },
        { name: 'Factor Out GCF First', rule: 'ab + ac = a(b + c)', ex: '4x + 4y = 4(x + y) · 2¹⁰ − 2⁹ = 2⁹(2 − 1) = 2⁹' },
        { name: 'Zero Product Property', rule: 'If a × b = 0, then a = 0 OR b = 0 (or both)', ex: 'x(x + 10) = 0 → x = 0 OR x = −10', trap: 'NEVER divide both sides by x — you lose the x = 0 solution!' },
        { name: 'Factoring x² + bx + c = 0 & PEMDAS', rule: 'Find p, q: p·q = c and p + q = b · Roots: Sum = −b, Prod = c', ex: 'x² − 3x − 28 = (x − 7)(x + 4) · Order: P → E → M/D (L→R) → A/S (L→R)' }
      ]
    },
    exp_root: {
      label: '⚡ Exponents & Roots',
      color: '#E0F2FE',
      practiceTopic: 'traps',
      practiceLabel: '🚨 Drill Legal or Trap? in Basics →',
      items: [
        { name: 'Multiply Same Base → Add Powers', rule: 'xᵃ · xᵇ = x^(a + b)', ex: '2³ · 2⁴ = 2⁷ = 128', trap: 'Do NOT multiply exponents here!' },
        { name: 'Divide Same Base → Subtract Powers', rule: 'xᵃ / xᵇ = x^(a − b)', ex: '5⁸ / 5³ = 5⁵' },
        { name: 'Power to a Power → Multiply Powers', rule: '(xᵃ)ᵇ = x^(a·b)', ex: '(x³)⁴ = x¹²', trap: 'x^(a^b) ≠ (xᵃ)ᵇ — e.g. 2^(3²) = 2⁹, NOT 2⁶!' },
        { name: 'Same Exponent, Different Bases', rule: 'aⁿ · bⁿ = (ab)ⁿ · aⁿ / bⁿ = (a/b)ⁿ', ex: '2⁵ · 5⁵ = 10⁵ · 6⁴ / 2⁴ = 3⁴ = 81' },
        { name: 'Negative Exponent = Flip (Reciprocal)', rule: 'x⁻ᵃ = 1 / xᵃ · (a/b)⁻ⁿ = (b/a)ⁿ', ex: '2⁻³ = 1/8 · (3/7)⁻² = (7/3)² = 49/9', trap: 'A negative exponent does NOT make a positive base negative!' },
        { name: 'Zero & First Powers', rule: 'x⁰ = 1 (for x ≠ 0) · x¹ = x', ex: '99⁰ = 1 · (−5)⁰ = 1' },
        { name: 'Fractional Exponent = Root', rule: 'x^(1/2) = √x · x^(1/3) = ∛x · x^(a/b) = (ᵇ√x)ᵃ', ex: '8^(2/3) = (∛8)² = 2² = 4' },
        { name: 'Parentheses Negative-Base Trap', rule: '(−2)⁴ = +16 · −2⁴ = −(2⁴) = −16', ex: 'Without parentheses, exponent hits ONLY the 2, then the minus applies!', trap: 'Classic GMAT sign killer!' },
        { name: 'Adding / Subtracting Like Bases', rule: 'Factor out the smaller power! Special: 2ⁿ + 2ⁿ = 2ⁿ⁺¹ · 3·3ⁿ = 3ⁿ⁺¹', ex: '2¹⁰ + 2¹¹ + 2¹² = 2¹⁰(1 + 2 + 4) = 7 · 2¹⁰', trap: 'xᵃ + xᵇ ≠ x^(a+b) — NEVER add powers when adding terms!' },
        { name: 'Multiply / Divide Radicals (LEGAL)', rule: '√a · √b = √(ab) · √a / √b = √(a/b)', ex: '√54 / √6 = √(54/6) = √9 = 3' },
        { name: 'Add / Subtract Radicals (TRAP)', rule: 'Combine ONLY like roots: 3√2 + 5√2 = 8√2', ex: '√(9 + 16) = √25 = 5, NOT 3 + 4 = 7!', trap: '√(a + b) ≠ √a + √b — NEVER split a root across + or −!' },
        { name: 'Pull Out Perfect Squares & Rationalize', rule: '√72 = √(36×2) = 6√2 · 1/√2 = √2 / 2', ex: 'Multiply top & bottom by √2 to clear a root from the denominator.' },
        { name: 'Nested / Multiple Roots', rule: 'ᵃ√(ᵇ√x) = x^(1 / ab)', ex: '√(∛x) = x^(1/6)' },
        { name: 'Square Root of a Square', rule: '√(x²) = |x| (ALWAYS ≥ 0)', ex: '√((−5)²) = +5 · Meanwhile x² = 9 has TWO roots: x = +3 OR −3!', trap: '√ symbol means positive root only; solving x² = k gives ±√k.' },
        { name: 'Roots of Decimals & Big Powers of 10', rule: '√ cuts zeros or decimal places in HALF · ∛ cuts them into THIRDS', ex: '√10,000 = 100 · √0.0004 = 0.02 · ∛0.000027 = 0.03', trap: 'A perfect-square decimal MUST have an even number of decimal places!' }
      ]
    },
    num_prop: {
      label: '🎯 Number Properties',
      color: '#FFE4E6',
      practiceTopic: 'traps',
      practiceLabel: '🚨 Drill Legal or Trap? in Basics →',
      items: [
        { name: 'Zero Rules', rule: '0 / x = 0 · x / 0 = UNDEFINED · 0 is EVEN · 0 is neither + nor −', ex: '0 ÷ 7 = 0, but 7 ÷ 0 is impossible.', trap: 'Forgetting 0 is even is a top Data Sufficiency trap!' },
        { name: '1 and 2 Prime Traps', rule: '1 is NOT prime · 2 is the ONLY even prime', ex: 'Smallest prime is 2 (primes: 2, 3, 5, 7, 11...)' },
        { name: 'Sign Rules', rule: 'Same signs → (+) · Different signs → (−) · (−1)^even = +1 · (−1)^odd = −1', ex: '(−)(−) = (+) · (−)/(−) = (+) · (+)/(−) = (−)' },
        { name: 'Even / Odd: Add & Subtract', rule: 'Same parity → EVEN (E±E, O±O) · Different parity → ODD (E±O)', ex: 'Odd + Odd = Even · Even − Odd = Odd' },
        { name: 'Even / Odd: Multiply & Divide', rule: 'Any Even factor → EVEN (only O×O = O) · E/O = E · O/O = O', ex: '8/2 = 4 (even), but 6/2 = 3 (odd)!', trap: 'Even / Even can be EVEN or ODD!' },
        { name: 'Divisibility Rules (2, 3, 4, 5, 6)', rule: '2: even last digit · 3: digit sum ÷3 · 4: last 2 digits ÷4 · 5: ends 0/5 · 6: ÷2 & ÷3', ex: '432 → sum 9 (÷3) & even (÷2) & 32÷4 → divisible by 2, 3, 4, 6!' },
        { name: 'Divisibility Rules (8, 9, 11)', rule: '8: last 3 digits ÷8 · 9: digit sum ÷9 · 11: (odd-place sum − even-place sum) ÷11', ex: '1,364 → (1+6) − (3+4) = 0 (÷11) → divisible by 11!' },
        { name: 'Division & Remainder Formula', rule: 'x = Q·y + R  (x/y = Q + R/y) · 0 ≤ Remainder < Divisor', ex: '23/5 = 4 + 3/5 → Quotient 4, Remainder 3 (and R/y = 0.6 → R = 0.6×5 = 3)' },
        { name: 'Total Number of Positive Factors', rule: 'Prime factorize → add 1 to each exponent → multiply', ex: '240 = 2⁴ × 3¹ × 5¹ → (4+1)(1+1)(1+1) = 5×2×2 = 20 factors' },
        { name: 'LCM & GCF via Prime Factorization', rule: 'LCM = highest power of every prime · GCF = lowest power of shared primes · LCM × GCF = a × b', ex: '24 (2³·3) & 60 (2²·3·5) → GCF = 2²·3 = 12 · LCM = 2³·3·5 = 120' },
        { name: 'Consecutive Integers Rule', rule: 'n and n + 1 NEVER share a prime factor → GCF(n, n + 1) = 1', ex: 'GCF(14, 15) = 1 · GCF(99, 100) = 1' },
        { name: 'Perfect Square & Cube Prime Signature', rule: 'Perfect Square = all prime exponents EVEN · Perfect Cube = all multiples of 3', ex: '144 = 2⁴ × 3² (even powers → square) · 27 = 3³ (mult of 3 → cube)' },
        { name: 'Terminating Decimals', rule: 'Reduced fraction terminates IFF denominator primes are ONLY 2s and/or 5s', ex: '1/20 (2²·5) = 0.05 terminates · 1/12 (2²·3) = 0.0833... repeats!', trap: 'Always REDUCE the fraction first (e.g. 3/12 = 1/4 terminates!).' },
        { name: 'Trailing Zeroes & Units Digit Cycles', rule: 'Trailing 0s = (2×5) pairs (any n! ≥ 5! ends in 0) · Cycles: 2(2486) 3(3971) 7(7931) 8(8426) · 4(46) 9(91)', ex: '0, 1, 5, 6 always end in themselves! Divide exponent by 4 to find cycle spot.' }
      ]
    },
    ineq_abs: {
      label: '⚖️ Inequalities & |x|',
      color: '#EDE9FE',
      practiceTopic: 'traps',
      practiceLabel: '🚨 Drill Legal or Trap? in Basics →',
      items: [
        { name: 'Sign Flip Rule', rule: 'Multiply or divide by a NEGATIVE → FLIP < ↔ >', ex: '−2x < 10 → x > −5', trap: 'Adding or subtracting a negative NEVER flips the inequality!' },
        { name: 'Unknown-Variable Inequality Trap', rule: 'NEVER multiply or divide an inequality by x unless you know x’s sign', ex: 'If x/y > 1, you CANNOT write x > y unless you know y > 0!', trap: 'Top Data Sufficiency killer!' },
        { name: 'Combining Two Inequalities', rule: 'CAN add inequalities facing the same way: a > b & c > d → a + c > b + d', ex: 'x > 5 and y > 2 → x + y > 7', trap: 'NEVER subtract or divide two inequalities blindly!' },
        { name: 'Absolute Value Definition & Distance', rule: '|a| = a (if a ≥ 0), −a (if a < 0) · |x − c| = d means distance from c is d', ex: '|x − 4| = 7 → 4 + 7 = 11 and 4 − 7 = −3' },
        { name: 'Absolute Value Inequalities (< vs >)', rule: '|x| < k → −k < x < k (inside) · |x| > k → x > k OR x < −k (outside)', ex: '|x| < 5 → (−5, 5) · |x| > 5 → less than −5 or greater than 5' },
        { name: 'Two Absolute Values Equal (|A| = |B|)', rule: 'Solve just 2 cases: A = B  OR  A = −B', ex: '|2x + 4| = |x − 1| → (2x+4 = x−1) OR (2x+4 = −x+1)' },
        { name: 'Triangle Inequality (|a + b| = |a| + |b|)', rule: 'Always |a + b| ≤ |a| + |b| · Equals IFF a & b have the SAME sign (or one is 0)', ex: '|3 + 5| = |3| + |5| ✅ · |3 + (−5)| = 2 ≠ 8 ❌' },
        { name: 'The 4 Number Zones (Plug 2, 1/2, −1/2, −2)', rule: '0 < x < 1 → x² < x < √x  ·  −1 < x < 0 → x < x³ < x²', ex: 'For x = 1/2: x² = 1/4 (smaller!) and √x ≈ 0.71 (bigger!)', trap: 'Always test all 4 zones in inequality/exponent DS questions!' }
      ]
    },
    word_stats: {
      label: '📈 Word, Sets & Stats',
      color: '#D1FAE5',
      practiceTopic: 'traps',
      practiceLabel: '🚨 Drill Legal or Trap? in Basics →',
      items: [
        { name: 'Percent Change Formula', rule: '((New − Old) / Old) × 100%', ex: '80 → 100 is +20/80 = +25% · 100 → 80 is −20/100 = −20%', trap: 'Always divide by OLD (initial), never New!' },
        { name: 'Fast Multipliers & Undo Trap', rule: '+20% → ×1.2 · −20% → ×0.8 · +150% → ×2.5', ex: '+25% (×5/4) is undone by −20% (×4/5), NOT −25%!', trap: '+150% means 1 + 1.5 = ×2.5 (NOT ×1.5!).' },
        { name: 'Word Translations', rule: 'is/was → "=" · of/times/as many → "×" · more → "+" · less/fewer → "−"', ex: '"A is what % of B?" → (A / B) × 100' },
        { name: 'Ratios & Combining 2 Ratios', rule: 'a : b means a / (a + b) of Total · Combine x:y & x:z via LCM of x', ex: 'x:y = 3:4 & x:z = 7:11 → match x = 21 → 21 : 28 : 33', trap: 'Ratio 2:3 is 2/5 of total, NOT 2/3!' },
        { name: 'Profit & Interest', rule: 'Profit = Revenue − Cost · Simple = P·r·t · Compound = P(1 + r/n)^(nt)', ex: 'n = compounds/year (quarterly → n = 4, t = years)' },
        { name: 'Rate, Distance & Work', rule: 'D = R × T · W = R × T · Avg Speed = Total D / Total T', ex: 'Same-distance round trip at speeds a & b → Avg Speed = 2ab / (a + b)', trap: 'Average speed is NEVER (a + b)/2 — always closer to slower speed!' },
        { name: 'Converging & Catch-Up Shortcut', rule: 'Toward/Away: add rates (R₁ + R₂) · Catch-up: Time = ΔDistance / ΔRate', ex: '20 mi behind, 10 mph faster → catches up in 20/10 = 2 hrs' },
        { name: 'Combined Work Formula', rule: '1/T = 1/A + 1/B  ·  2-Worker shortcut: T = (A × B) / (A + B)', ex: '6 hrs & 3 hrs together → (6×3)/(6+3) = 2 hrs' },
        { name: 'Averages & Weighted Average', rule: 'Sum = Avg × Count · Weighted avg pulls toward heavier group (Seesaw)', ex: 'Mix 10% & 40% to get 30% → distances 20 & 10 → flip → 1:2 ratio' },
        { name: 'Evenly Spaced Sets & Counting', rule: 'Mean = Median = (First + Last)/2 · Inclusive: High − Low + 1 · Multiples: ((High − Low)/Step) + 1', ex: 'Exclusive ("strictly between"): High − Low − 1' },
        { name: 'Median, Mode & Range', rule: 'Odd n → (n+1)/2th term · Even n → avg of n/2th & (n/2+1)th · Range = Max − Min', ex: 'Always sort the list first before finding Median!' },
        { name: 'Standard Deviation Rules', rule: 'Add/Sub constant k → 0 change · Mult/Div by k → scales SD by |k| · Bounds = mean ± x(SD)', ex: 'Multiply every term by −3 → SD multiplies by +3 (SD is always ≥ 0!)' },
        { name: 'Overlapping Sets (2 & 3 Groups)', rule: '2 Groups: A + B − Both + Neither · 3 Groups: A + B + C − (Exactly 2) − 2(All 3) + Neither', ex: 'Subtract overlaps so nobody gets double-counted!' },
        { name: 'Combinations & Permutations', rule: 'nCk = n! / [(n−k)!k!] (order NO) · nPk = n! / (n−k)! (order YES) · Repeats: N! / (r₁!r₂!) · Circle: (n−1)!', ex: 'AABB arrangements = 4! / (2!·2!) = 6 · 5 in a circle = 4! = 24' },
        { name: 'Probability Rules', rule: 'P = Fav/Total · P(≥1) = 1 − P(none) · P(A & B) = P(A)·P(B) (indep.) · P(A or B) = P(A)+P(B)−P(A&B)', ex: 'P(at least 1) = 1 − P(none) is almost always 5× faster!' }
      ]
    },
    lines_seq: {
      label: '📉 Lines & Sequences',
      color: '#FFEDD5',
      practiceTopic: 'learn',
      practiceLabel: '📚 Go to Learn Tables →',
      items: [
        { name: 'Slope-Intercept Form', rule: 'y = mx + b  (m = slope, b = y-intercept)', ex: 'y = 3x − 2 → slope is 3, crosses y-axis at (0, −2)' },
        { name: 'Slope Formula', rule: 'm = (y₂ − y₁) / (x₂ − x₁) = Rise / Run', ex: 'Horizontal line → m = 0 · Vertical line → m is UNDEFINED' },
        { name: 'Parallel vs Perpendicular Lines', rule: 'Parallel: m₁ = m₂ · Perpendicular: m₁ · m₂ = −1 (negative reciprocal)', ex: 'Perpendicular to slope 2/3 is −3/2' },
        { name: 'The 4 Quadrants', rule: 'I: (+, +) · II: (−, +) · III: (−, −) · IV: (+, −)', ex: 'Goes counter-clockwise starting top-right!' },
        { name: 'Reflections on Coordinate Plane', rule: 'Over x-axis: (x, −y) · Over y-axis: (−x, y) · Over origin: (−x, −y)', ex: 'Reflect (3, 5) over x-axis → (3, −5); over y-axis → (−3, 5)' },
        { name: 'Distance Formula', rule: 'Distance = √[(x₂ − x₁)² + (y₂ − y₁)²]', ex: 'From (1, 2) to (4, 6) → √(3² + 4²) = √25 = 5' },
        { name: 'Midpoint Formula', rule: 'Midpoint = ((x₁ + x₂) / 2, (y₁ + y₂) / 2)', ex: 'Just the average of the x’s and the average of the y’s!' },
        { name: 'Arithmetic Sequence & Sum', rule: 'aₙ = a₁ + (n − 1)d  ·  Sum Sₙ = (n / 2)(a₁ + aₙ)', ex: '5, 10, 15, 20 → a₄ = 5 + 3(5) = 20 · Sum = 2(25) = 50' },
        { name: 'Geometric Sequence & Domain/Range', rule: 'aₙ = a₁ · r^(n − 1) · Domain = valid inputs (x) · Range = possible outputs (y)', ex: '5, 10, 20, 40 → a₄ = 5 × 2³ = 40' }
      ]
    }
  };

  function renderRulesSection(root) {
    const keys = Object.keys(RULE_SECTIONS);
    const cur = RULE_SECTIONS[csRuleTab] || RULE_SECTIONS.frac_alg;

    root.innerHTML = `
      <div class="cs-subbar">
        <div class="cs-chart-pills">
          ${keys.map(k => {
            const s = RULE_SECTIONS[k];
            const active = csRuleTab === k;
            return `<button class="cs-chart-pill ${active ? 'active' : ''}" data-r="${k}" style="background:${active ? 'var(--ink)' : s.color}; color:${active ? 'var(--paper)' : 'var(--ink)'};">
              ${s.label}
            </button>`;
          }).join('')}
        </div>
        <button id="cs-btn-rule-practice" class="ink-btn-sm" style="padding:8px 14px; background:var(--c-fdp); font-size:12.5px; white-space:nowrap;">
          ${esc(cur.practiceLabel)}
        </button>
      </div>

      <div id="cs-rules-stage" class="${csBlur ? 'cs-blurred' : ''}">
        <div class="cs-rules-grid">
          ${cur.items.map(it => `
            <div class="ink-box-sm cs-rule-card" onclick="this.classList.toggle('pinned-peek')">
              <div class="cs-rule-title">${esc(it.name)}</div>
              <div class="cs-rule-formula mono"><span class="cs-ans">${fmtMath(it.rule)}</span></div>
              <div class="cs-rule-ex"><span class="cs-ans"><strong>Ex:</strong> ${fmtMath(it.ex)}</span></div>
              ${it.trap ? `<div class="cs-rule-trap"><span class="cs-ans">⚠️ ${fmtMath(it.trap)}</span></div>` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    `;

    root.querySelectorAll('[data-r]').forEach(btn => {
      btn.onclick = () => { csRuleTab = btn.dataset.r; renderCheatSheet(); };
    });

    document.getElementById('cs-btn-rule-practice').onclick = () => {
      if (cur.practiceTopic === 'learn' && window.GMAT_APP && window.GMAT_APP.openLearnTab) {
        window.GMAT_APP.openLearnTab();
      } else {
        jumpToBasicsTopic(cur.practiceTopic || 'fracops');
      }
    };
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
                  <span style="font-size:14.5px; font-weight:900;">${fmtMath(c.prompt)}</span>
                  <span style="font-size:15px; font-weight:900; color:#065F46; text-align:right;">${fmtMath(c.answer)}</span>
                </div>
                <div style="margin-top:4px; font-size:11.5px; font-weight:700; color:var(--muted); line-height:1.35;">
                  💡 ${fmtMath(c.tip)}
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

  // Keyboard shortcuts when Study Sheet screen is open
  window.addEventListener('keydown', (e) => {
    const scr = document.getElementById('screen-cheatsheet');
    if (!scr || scr.classList.contains('hidden')) return;
    if (document.activeElement?.tagName === 'INPUT') {
      if (e.key === 'Escape') document.activeElement.blur();
      return;
    }
    if (e.key === 'Escape') { e.preventDefault(); closeCheatSheet(); }
    else if ((e.key === 'b' || e.key === 'B' || e.key === 'c' || e.key === 'C') && (csMainTab === 'charts' || csMainTab === 'rules')) {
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
      const rTab = document.getElementById('cs-tab-rules');
      if (rTab) rTab.onclick = () => { csMainTab = 'rules'; renderCheatSheet(); };
      document.getElementById('cs-tab-gmat').onclick = () => { csMainTab = 'gmat'; renderCheatSheet(); };
      document.getElementById('cs-btn-blur').onclick = () => { csBlur = !csBlur; renderCheatSheet(); };
    }
  };
})();
