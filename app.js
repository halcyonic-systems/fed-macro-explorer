import { ZOOM_LEVELS, GLOSSARY, SECTIONS, BIBLIOGRAPHY } from "./data/content.js";

// State: global zoom depth (0..3) plus per-section overrides
const state = {
  globalZoom: 0,
  sectionZoom: Object.fromEntries(SECTIONS.map((s) => [s.id, 0])),
  nk: {
    form: "nk", // "nk" or "t93"
    phiPi: 1.5,
    phiY: 0.5,
    kappa: 0.15,
    sigma: 1.0,
    shock: "demand" // "demand" or "supply"
  },
  bgg: {
    equityShare: 0.5, // N / (Q K)
    nu: 0.05,         // spread elasticity
    assetShock: -15   // % drop in Q
  }
};

// Render inline LaTeX safely with KaTeX (falls back to raw text if CDN offline)
function renderTex(latex, displayMode = false) {
  if (window.katex) {
    try {
      return window.katex.renderToString(latex, {
        displayMode,
        throwOnError: false,
        strict: false
      });
    } catch {
      return `<code>${escapeHtml(latex)}</code>`;
    }
  }
  return `<code>${escapeHtml(latex)}</code>`;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Convert $inline LaTeX$, {{glossary key}}, and **bold** inside prose, notes, legends, and tables
function formatProse(text) {
  // 1. Extract $...$ math spans before HTML-escaping so LaTeX operators (<, >, &) stay intact
  const mathTokens = [];
  let tokenized = String(text).replace(/\$([^$]+)\$/g, (_, tex) => {
    const idx = mathTokens.length;
    mathTokens.push(renderTex(tex.trim(), false));
    return `@@MATH_${idx}@@`;
  });

  // 2. Escape HTML and format **bold** and {{glossary term}}
  let html = escapeHtml(tokenized);
  html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\{\{([^}]+)\}\}/g, (_, rawKey) => {
    const key = rawKey.trim().toLowerCase();
    const entry = GLOSSARY[key];
    if (!entry) return rawKey;
    return `<button class="term-inline" type="button" data-term="${escapeHtml(key)}">${escapeHtml(rawKey)}</button>`;
  });

  // 3. Restore rendered KaTeX spans
  html = html.replace(/@@MATH_(\d+)@@/g, (_, idx) => mathTokens[Number(idx)]);
  return html;
}

// ---------- Navigation & Global Zoom Controls ----------

function renderZoomControls() {
  const railEl = document.getElementById("global-zoom");
  const topEl = document.getElementById("top-zoom-pills");

  railEl.innerHTML = ZOOM_LEVELS.map(
    (z) => `
      <button type="button" class="zoom-btn ${state.globalZoom === z.id ? "active" : ""}" data-global-zoom="${z.id}" role="radio" aria-checked="${state.globalZoom === z.id}">
        <span class="z-code">${z.code}</span>
        <span>
          <span class="z-label">${z.label}</span>
          <span class="z-sub">${z.subtitle}</span>
        </span>
      </button>
    `
  ).join("");

  topEl.innerHTML = ZOOM_LEVELS.map(
    (z) => `
      <button type="button" class="seg-btn ${state.globalZoom === z.id ? "active" : ""}" data-global-zoom="${z.id}" title="${z.label}: ${z.subtitle}">
        ${z.code}
      </button>
    `
  ).join("");
}

function renderToc() {
  const tocEl = document.getElementById("toc-list");
  tocEl.innerHTML = SECTIONS.map(
    (s) => `
      <li>
        <a class="toc-link" href="#${s.id}" data-toc="${s.id}">
          <span class="toc-num">${s.number}</span>
          <span>${escapeHtml(s.shortTitle)}</span>
        </a>
      </li>
    `
  ).join("");
}

// ---------- Section Rendering ----------

function renderTable(table) {
  return `
    <div class="table-wrap">
      <table class="sci-table">
        <caption>${escapeHtml(table.caption)}</caption>
        <thead>
          <tr>${table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${table.rows
            .map(
              (row) =>
                `<tr>${row.map((cell) => `<td>${formatProse(cell)}</td>`).join("")}</tr>`
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderParamTable(params) {
  return `
    <div class="table-wrap">
      <table class="sci-table">
        <caption>Parameter &amp; Symbol Specification</caption>
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Economic Meaning</th>
            <th>Domain / Sign</th>
          </tr>
        </thead>
        <tbody>
          ${params
            .map(
              (p) => `
                <tr>
                  <td class="sym-cell">${renderTex(p.symbol, false)}</td>
                  <td>${formatProse(p.meaning)}</td>
                  <td class="sym-cell">${formatProse(p.sign)}</td>
                </tr>
              `
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderSources(keys) {
  const list = keys.map((k) => BIBLIOGRAPHY[k]).filter(Boolean);
  return `
    <ul class="source-list">
      ${list
        .map(
          (b) => `
            <li class="source-item">
              <div>
                <a href="${escapeHtml(b.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(b.title)}</a><br />
                <span>${escapeHtml(b.authors)} (${b.year}). <em>${escapeHtml(b.venue)}</em>.</span>
              </div>
              <span class="source-tag">${escapeHtml(b.tag)}</span>
            </li>
          `
        )
        .join("")}
    </ul>
  `;
}

function renderLayer(sectionId, levelIdx, data) {
  const meta = ZOOM_LEVELS[levelIdx];
  const parts = [];

  parts.push(`
    <div class="layer-header">
      <span class="layer-badge">${meta.code} · ${meta.label.toUpperCase()}</span>
      <p class="layer-summary">${escapeHtml(data.summary)}</p>
    </div>
  `);

  if (data.paragraphs) {
    for (const p of data.paragraphs) {
      parts.push(`<p>${formatProse(p)}</p>`);
    }
  }

  if (data.callout) {
    const cls = data.callout.kind === "warning" ? "callout callout-warning" : "callout";
    parts.push(`
      <div class="${cls}">
        <div class="callout-title">${escapeHtml(data.callout.title)}</div>
        <p>${formatProse(data.callout.body)}</p>
      </div>
    `);
  }

  if (data.equations) {
    parts.push(`
      <div class="eq-list">
        ${data.equations
          .map(
            (eq) => `
              <div class="eq-box">
                <div class="eq-label">${escapeHtml(eq.label)}</div>
                <div class="eq-render">${renderTex(eq.latex, true)}</div>
                <div class="eq-note">${formatProse(eq.note)}</div>
              </div>
            `
          )
          .join("")}
      </div>
    `);
  }

  if (data.params) {
    parts.push(renderParamTable(data.params));
  }

  if (data.table) {
    parts.push(renderTable(data.table));
  }

  if (data.lab === "nk-lab") {
    parts.push(`<div id="nk-lab-mount"></div>`);
  }

  if (data.lab === "bgg-lab") {
    parts.push(`<div id="bgg-lab-mount"></div>`);
  }

  if (data.prompts) {
    parts.push(`
      <div class="prompt-list">
        ${data.prompts
          .map(
            (pr, idx) => `
              <div class="prompt-item">
                <div class="prompt-head">
                  <span class="prompt-level">${escapeHtml(pr.level)}</span>
                  <button class="btn-copy" type="button" data-copy-prompt="${idx}">Copy prompt</button>
                </div>
                <p>${formatProse(pr.text)}</p>
              </div>
            `
          )
          .join("")}
      </div>
    `);
  }

  if (data.sources) {
    parts.push(renderSources(data.sources));
  }

  if (data.showFullBib) {
    parts.push(renderSources(Object.keys(BIBLIOGRAPHY)));
  }

  return `<div class="layer-block layer-${levelIdx}">${parts.join("")}</div>`;
}

function renderSections() {
  const root = document.getElementById("sections-root");
  root.innerHTML = SECTIONS.map((s) => {
    const activeDepth = state.sectionZoom[s.id];
    // Cumulative zoom: show all layers from L0 up to activeDepth so zooming in preserves context
    const visibleLayers = [];
    for (let lvl = 0; lvl <= activeDepth; lvl++) {
      if (s.levels[lvl]) {
        visibleLayers.push(renderLayer(s.id, lvl, s.levels[lvl]));
      }
    }

    return `
      <article class="concept-section" id="${s.id}">
        <div class="section-head">
          <div>
            <div class="section-num">SECTION ${s.number}</div>
            <h3 class="section-title">${escapeHtml(s.title)}</h3>
            <p class="section-question">${escapeHtml(s.question)}</p>
          </div>
          <div class="seg-control" aria-label="Section zoom depth for ${escapeHtml(s.shortTitle)}">
            ${ZOOM_LEVELS.map(
              (z) => `
                <button type="button" class="seg-btn ${activeDepth === z.id ? "active" : ""}" data-section-zoom="${s.id}:${z.id}" title="Zoom to ${z.code} (${z.label})">
                  ${z.code}
                </button>
              `
            ).join("")}
          </div>
        </div>
        <div class="section-body">
          ${visibleLayers.join("")}
        </div>
      </article>
    `;
  }).join("");

  mountNkLab();
  mountBggLab();
}

// ---------- Interactive Lab 1: New Keynesian Control Loop & Taylor Principle ----------

function computeNkIrf() {
  const { form, phiPi, phiY, kappa, sigma, shock } = state.nk;
  const beta = 0.99;
  const rho = 0.7;

  // Effective total inflation coefficient ∂i/∂π
  const effPhiPi = form === "t93" ? 1 + phiPi : phiPi;
  // Exact Bullard-Mitra (2002) determinacy metric
  const bm = kappa * (effPhiPi - 1) + (1 - beta) * phiY;
  const determinate = bm > 0.0001;

  const epsD = shock === "demand" ? 1.0 : 0.0;
  const epsS = shock === "supply" ? 1.0 : 0.0;

  const quarters = 12;
  const series = { y: [], pi: [], i: [], r: [] };

  if (determinate) {
    const D = (1 - rho + sigma * phiY) * (1 - beta * rho) + sigma * kappa * (effPhiPi - rho);
    const y0 = ((1 - beta * rho) * epsD - sigma * (effPhiPi - rho) * epsS) / D;
    const pi0 = (kappa * y0 + epsS) / (1 - beta * rho);
    const i0 = effPhiPi * pi0 + phiY * y0;
    const r0 = i0 - rho * pi0;

    for (let t = 0; t < quarters; t++) {
      const decay = Math.pow(rho, t);
      series.y.push(y0 * decay);
      series.pi.push(pi0 * decay);
      series.i.push(i0 * decay);
      series.r.push(r0 * decay);
    }
  } else {
    // Illustrative unanchored / sunspot drift when Taylor Principle fails
    let pi = shock === "supply" ? 1.0 : 0.4;
    let y = shock === "demand" ? 1.0 : -0.3;
    for (let t = 0; t < quarters; t++) {
      const i = effPhiPi * pi + phiY * y;
      const r = i - pi;
      series.y.push(y);
      series.pi.push(pi);
      series.i.push(i);
      series.r.push(r);
      // Real rate falls when inflation rises -> positive feedback amplification
      const nextPi = Math.min(8, pi * (1 + 0.14 * (1 - effPhiPi) + 0.06));
      const nextY = Math.max(-6, Math.min(6, y - sigma * 0.25 * r));
      pi = nextPi;
      y = nextY;
    }
  }

  return { effPhiPi, bm, determinate, series };
}

function buildLineChartSvg(seriesMap, colors, labels, xTicksCustom, yUnit) {
  const W = 560;
  const H = 220;
  const pad = { top: 20, right: 16, bottom: 28, left: 54 };
  const innerW = W - pad.left - pad.right;
  const innerH = H - pad.top - pad.bottom;

  const keys = Object.keys(seriesMap);
  const allVals = keys.flatMap((k) => seriesMap[k]).concat([0]);
  const rawMin = Math.min(...allVals);
  const rawMax = Math.max(...allVals);
  const span = Math.max(0.5, rawMax - rawMin);
  const yMin = rawMin - span * 0.12;
  const yMax = rawMax + span * 0.12;
  const n = seriesMap[keys[0]].length;

  const xPos = (idx) => pad.left + (idx / (n - 1)) * innerW;
  const yPos = (v) => pad.top + ((yMax - v) / (yMax - yMin)) * innerH;
  const zeroY = yPos(0);

  const paths = keys
    .map((k) => {
      const pts = seriesMap[k]
        .map((v, idx) => `${idx === 0 ? "M" : "L"} ${xPos(idx).toFixed(1)} ${yPos(v).toFixed(1)}`)
        .join(" ");
      return `<path d="${pts}" fill="none" stroke="${colors[k]}" stroke-width="2" />`;
    })
    .join("");

  const legend = keys
    .map(
      (k, idx) => `
        <g transform="translate(${pad.left + idx * 124}, 12)">
          <rect x="0" y="-7" width="10" height="3" fill="${colors[k]}" />
          <text x="14" y="-2" font-family="IBM Plex Mono, monospace" font-size="10" fill="#111827">${labels[k]}</text>
        </g>
      `
    )
    .join("");

  const yTicks = [yMax, 0, yMin]
    .map(
      (v) => `
        <text x="${pad.left - 6}" y="${(yPos(v) + 3).toFixed(1)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" fill="#6b7280">
          ${yUnit === " bps" ? Math.round(v) : v.toFixed(1)}${yUnit}
        </text>
      `
    )
    .join("");

  const xTicks = xTicksCustom
    .filter((t) => t.idx < n)
    .map(
      (t) => `
        <text x="${xPos(t.idx).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#6b7280">
          ${t.label}
        </text>
      `
    )
    .join("");

  return `
    <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Impulse response chart">
      <line x1="${pad.left}" y1="${zeroY.toFixed(1)}" x2="${W - pad.right}" y2="${zeroY.toFixed(1)}" stroke="#c7cdd6" stroke-width="1" stroke-dasharray="3 3" />
      <line x1="${pad.left}" y1="${pad.top}" x2="${pad.left}" y2="${H - pad.bottom}" stroke="#e2e5ea" stroke-width="1" />
      <line x1="${pad.left}" y1="${H - pad.bottom}" x2="${W - pad.right}" y2="${H - pad.bottom}" stroke="#e2e5ea" stroke-width="1" />
      ${yTicks}
      ${xTicks}
      ${paths}
      ${legend}
    </svg>
  `;
}

function mountNkLab() {
  const mount = document.getElementById("nk-lab-mount");
  if (!mount) return;

  const { form, phiPi, phiY, kappa, sigma, shock } = state.nk;
  const res = computeNkIrf();

  const phiMin = form === "t93" ? -0.5 : 0.5;
  const phiMax = form === "t93" ? 1.5 : 2.5;
  const phiLabel = form === "t93" ? "φ<sub>π</sub> (Taylor 1993)" : "φ<sub>π</sub> (NK Form)";

  mount.innerHTML = `
    <div class="lab-panel">
      <div class="lab-head">
        <span class="lab-title">LAB 2.1 — TAYLOR PRINCIPLE &amp; 12-QUARTER NK IMPULSE SIMULATOR</span>
        <span class="status-pill ${res.determinate ? "status-ok" : "status-bad"}">
          ${res.determinate ? "DETERMINATE · UNIQUE EQUILIBRIUM" : "INDETERMINATE · TAYLOR PRINCIPLE VIOLATED"}
        </span>
      </div>
      <div class="lab-grid">
        <div class="lab-controls">
          <div class="control-row">
            <label class="field-label" for="nk-form">Taylor Rule Parameterization</label>
            <select id="nk-form" class="lab-select">
              <option value="nk" ${form === "nk" ? "selected" : ""}>New Keynesian (∂i/∂π = φπ)</option>
              <option value="t93" ${form === "t93" ? "selected" : ""}>Taylor 1993 (∂i/∂π = 1 + φπ)</option>
            </select>
          </div>
          <div class="control-row">
            <label class="field-label" for="nk-shock">Exogenous Shock (+1.0 pp, ρ = 0.7)</label>
            <select id="nk-shock" class="lab-select">
              <option value="demand" ${shock === "demand" ? "selected" : ""}>Positive Demand Shock (εᵈ = +1%)</option>
              <option value="supply" ${shock === "supply" ? "selected" : ""}>Cost-Push Supply Shock (εˢ = +1%)</option>
            </select>
          </div>
          <div class="control-row">
            <div class="control-top"><span>${phiLabel}</span><span class="control-val">${phiPi.toFixed(2)}</span></div>
            <input id="nk-phipi" type="range" min="${phiMin}" max="${phiMax}" step="0.05" value="${phiPi}" />
          </div>
          <div class="control-row">
            <div class="control-top"><span>Output weight φ<sub>y</sub></span><span class="control-val">${phiY.toFixed(2)}</span></div>
            <input id="nk-phiy" type="range" min="0" max="1.5" step="0.05" value="${phiY}" />
          </div>
          <div class="control-row">
            <div class="control-top"><span>Phillips slope κ</span><span class="control-val">${kappa.toFixed(2)}</span></div>
            <input id="nk-kappa" type="range" min="0.05" max="0.50" step="0.01" value="${kappa}" />
          </div>
          <div class="control-row">
            <div class="control-top"><span>Demand elasticity σ</span><span class="control-val">${sigma.toFixed(2)}</span></div>
            <input id="nk-sigma" type="range" min="0.3" max="2.0" step="0.05" value="${sigma}" />
          </div>
        </div>
        <div class="lab-viz">
          <div class="lab-readout">
            <strong>Effective inflation response ∂i/∂π:</strong> ${res.effPhiPi.toFixed(2)} ·
            <strong>Bullard–Mitra index κ(∂i/∂π − 1) + (1−β)φ<sub>y</sub>:</strong> ${res.bm.toFixed(4)}
            ${
              res.determinate
                ? `<br />Impact at Q0: Output gap y₀ = ${res.series.y[0].toFixed(2)}%, Inflation π₀ = ${res.series.pi[0].toFixed(2)}%, Nominal i₀ = ${res.series.i[0].toFixed(2)}%, Real r₀ = ${res.series.r[0].toFixed(2)}%.`
                : `<br />Because ∂i/∂π ≤ 1 (or Bullard–Mitra ≤ 0), higher inflation lowers the real rate rₜ, feeding self-fulfilling inflation drift instead of converging.`
            }
          </div>
          ${buildLineChartSvg(
            res.series,
            { y: "#111827", pi: "#b91c1c", i: "#1d4ed8", r: "#0f766e" },
            { y: "Output yₜ", pi: "Inflation πₜ", i: "Nominal iₜ", r: "Real rₜ" },
            [{ idx: 0, label: "Q0" }, { idx: 3, label: "Q3" }, { idx: 6, label: "Q6" }, { idx: 9, label: "Q9" }, { idx: 11, label: "Q11" }],
            "%"
          )}
        </div>
      </div>
    </div>
  `;

  mount.querySelector("#nk-form").addEventListener("change", (e) => {
    const newForm = e.target.value;
    // Keep effective response ∂i/∂π continuous when switching parameterizations
    if (newForm === "t93" && state.nk.form === "nk") {
      state.nk.phiPi = Number((state.nk.phiPi - 1).toFixed(2));
    } else if (newForm === "nk" && state.nk.form === "t93") {
      state.nk.phiPi = Number((state.nk.phiPi + 1).toFixed(2));
    }
    state.nk.form = newForm;
    mountNkLab();
  });
  mount.querySelector("#nk-shock").addEventListener("change", (e) => {
    state.nk.shock = e.target.value;
    mountNkLab();
  });
  mount.querySelector("#nk-phipi").addEventListener("input", (e) => {
    state.nk.phiPi = parseFloat(e.target.value);
    mountNkLab();
  });
  mount.querySelector("#nk-phiy").addEventListener("input", (e) => {
    state.nk.phiY = parseFloat(e.target.value);
    mountNkLab();
  });
  mount.querySelector("#nk-kappa").addEventListener("input", (e) => {
    state.nk.kappa = parseFloat(e.target.value);
    mountNkLab();
  });
  mount.querySelector("#nk-sigma").addEventListener("input", (e) => {
    state.nk.sigma = parseFloat(e.target.value);
    mountNkLab();
  });
}

// ---------- Interactive Lab 2: BGG Financial Accelerator & Balance-Sheet Shock ----------

function mountBggLab() {
  const mount = document.getElementById("bgg-lab-mount");
  if (!mount) return;

  const { equityShare, nu, assetShock } = state.bgg;
  // Normalize initial assets Q_0 K = 100 -> initial net worth N_0 = 100 * equityShare, Debt D = 100 - N_0
  const Q0 = 100;
  const N0 = Q0 * equityShare;
  const debt = Q0 - N0;
  const Q1 = Q0 * (1 + assetShock / 100);
  const N1 = Math.max(1, Q1 - debt); // equity absorbs first loss
  const eq1 = N1 / Q1;
  const lev0 = Q0 / N0;
  const lev1 = Q1 / N1;
  const insolvent = Q1 <= debt;

  // External finance premium in bps: 10000 * ((QK/N)^nu - 1)
  const spreadBps = (ratio) => 10000 * (Math.pow(1 / ratio, nu) - 1);
  const s0 = spreadBps(equityShare);
  const s1 = spreadBps(eq1);

  // Build curve over asset shocks from 0% to -35%
  const shocks = [];
  const spreads = [];
  for (let sh = 0; sh >= -35; sh -= 5) {
    shocks.push(sh);
    const q = Q0 * (1 + sh / 100);
    const n = Math.max(1, q - debt);
    spreads.push(Math.min(2500, spreadBps(n / q)));
  }

  mount.innerHTML = `
    <div class="lab-panel">
      <div class="lab-head">
        <span class="lab-title">LAB 3.1 — BGG FINANCIAL ACCELERATOR &amp; BALANCE-SHEET AMPLIFICATION</span>
        <span class="status-pill ${insolvent ? "status-bad" : "status-ok"}">
          ${insolvent ? "EQUITY WIPED OUT · INSOLVENCY THRESHOLD" : `SPREAD WIDENING: +${(s1 - s0).toFixed(0)} BPS`}
        </span>
      </div>
      <div class="lab-grid">
        <div class="lab-controls">
          <div class="control-row">
            <div class="control-top"><span>Initial equity share N/(QK)</span><span class="control-val">${(equityShare * 100).toFixed(0)}% (${lev0.toFixed(1)}× lev)</span></div>
            <input id="bgg-eq" type="range" min="0.20" max="0.80" step="0.05" value="${equityShare}" />
          </div>
          <div class="control-row">
            <div class="control-top"><span>Spread elasticity ν</span><span class="control-val">${nu.toFixed(2)}</span></div>
            <input id="bgg-nu" type="range" min="0.02" max="0.15" step="0.01" value="${nu}" />
          </div>
          <div class="control-row">
            <div class="control-top"><span>Asset price shock ΔQ/Q</span><span class="control-val">${assetShock}%</span></div>
            <input id="bgg-shock" type="range" min="-35" max="0" step="1" value="${assetShock}" />
          </div>
        </div>
        <div class="lab-viz">
          <div class="lab-readout">
            <strong>Curve specification:</strong> External finance premium = ${renderTex("10{,}000\\,[(Q K / N)^\\nu - 1]", false)} bps (initial assets normalized to ${renderTex("Q_0 K = 100", false)}).<br />
            <strong>Pre-shock:</strong> Net worth = ${N0.toFixed(1)}, Leverage = ${lev0.toFixed(2)}×, Spread = ${s0.toFixed(0)} bps.<br />
            <strong>Post-shock (${assetShock}% asset drop):</strong> Net worth = ${insolvent ? "0.0 (wiped out)" : N1.toFixed(1)}, Leverage = ${insolvent ? "∞" : lev1.toFixed(2) + "×"}, Spread = ${insolvent ? "Credit freeze" : s1.toFixed(0) + " bps"}.
          </div>
          ${buildLineChartSvg(
            { spread: spreads },
            { spread: "#0f766e" },
            { spread: "External Finance Premium (bps) vs. Asset Price Shock (ΔQ/Q)" },
            [{ idx: 0, label: "0%" }, { idx: 2, label: "−10%" }, { idx: 4, label: "−20%" }, { idx: 6, label: "−30%" }, { idx: 7, label: "−35%" }],
            " bps"
          )}
        </div>
      </div>
    </div>
  `;

  mount.querySelector("#bgg-eq").addEventListener("input", (e) => {
    state.bgg.equityShare = parseFloat(e.target.value);
    mountBggLab();
  });
  mount.querySelector("#bgg-nu").addEventListener("input", (e) => {
    state.bgg.nu = parseFloat(e.target.value);
    mountBggLab();
  });
  mount.querySelector("#bgg-shock").addEventListener("input", (e) => {
    state.bgg.assetShock = parseInt(e.target.value, 10);
    mountBggLab();
  });
}

// ---------- Glossary Drawer ----------

function openGlossary(highlightKey = null) {
  const drawer = document.getElementById("glossary-drawer");
  const titleEl = document.getElementById("drawer-title");
  const kickerEl = document.getElementById("drawer-kicker");
  const bodyEl = document.getElementById("drawer-body");

  const entries = Object.entries(GLOSSARY);
  if (highlightKey && GLOSSARY[highlightKey]) {
    kickerEl.textContent = `TERM DEFINITION · ${GLOSSARY[highlightKey].category.toUpperCase()}`;
    titleEl.textContent = GLOSSARY[highlightKey].term;
    // Put highlighted term first, followed by the rest
    entries.sort(([a], [b]) => (a === highlightKey ? -1 : b === highlightKey ? 1 : a.localeCompare(b)));
  } else {
    kickerEl.textContent = "FULL GLOSSARY";
    titleEl.textContent = `Key Macro-Financial Terms (${entries.length})`;
    entries.sort(([a], [b]) => a.localeCompare(b));
  }

  bodyEl.innerHTML = entries
    .map(
      ([key, g]) => `
        <div class="gloss-entry ${key === highlightKey ? "highlighted" : ""}">
          <div class="gloss-head">
            <span class="gloss-name">${escapeHtml(g.term)}</span>
            <span class="gloss-cat">${escapeHtml(g.category)}</span>
          </div>
          <div class="gloss-sym">${renderTex(g.symbol, false)}</div>
          ${g.symbolLegend ? `<div class="gloss-legend">${formatProse(g.symbolLegend)}</div>` : ""}
          <p class="gloss-plain">${formatProse(g.plain)}</p>
        </div>
      `
    )
    .join("");

  drawer.hidden = false;
  bodyEl.scrollTop = 0;
}

function closeGlossary() {
  document.getElementById("glossary-drawer").hidden = true;
}

// ---------- Instant Search ----------

function setupSearch() {
  const input = document.getElementById("search-input");
  const resultsEl = document.getElementById("search-results");

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!q) {
      resultsEl.hidden = true;
      resultsEl.innerHTML = "";
      return;
    }

    const hits = [];
    for (const [key, g] of Object.entries(GLOSSARY)) {
      if (g.term.toLowerCase().includes(q) || g.plain.toLowerCase().includes(q) || key.includes(q)) {
        hits.push({ kind: `Glossary · ${g.category}`, title: g.term, type: "glossary", target: key });
      }
    }
    for (const s of SECTIONS) {
      const hay = `${s.title} ${s.shortTitle} ${s.question} ${JSON.stringify(s.levels)}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({ kind: `Section ${s.number}`, title: s.title, type: "section", target: s.id });
      }
    }

    if (hits.length === 0) {
      resultsEl.innerHTML = `<div class="search-hit"><span class="search-hit-kind">No matches for "${escapeHtml(q)}"</span></div>`;
    } else {
      resultsEl.innerHTML = hits
        .slice(0, 8)
        .map(
          (h) => `
            <button type="button" class="search-hit" data-hit-type="${h.type}" data-hit-target="${escapeHtml(h.target)}">
              <span class="search-hit-title">${escapeHtml(h.title)}</span>
              <span class="search-hit-kind">${escapeHtml(h.kind)}</span>
            </button>
          `
        )
        .join("");
    }
    resultsEl.hidden = false;
  });

  resultsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".search-hit");
    if (!btn) return;
    const type = btn.dataset.hitType;
    const target = btn.dataset.hitTarget;
    if (type === "glossary") {
      openGlossary(target);
    } else if (type === "section") {
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
    }
    resultsEl.hidden = true;
    input.value = "";
  });
}

// ---------- Event Wiring ----------

function setGlobalZoom(level) {
  state.globalZoom = level;
  for (const s of SECTIONS) {
    state.sectionZoom[s.id] = level;
  }
  renderZoomControls();
  renderSections();
}

function wireEvents() {
  document.addEventListener("click", (e) => {
    const globalBtn = e.target.closest("[data-global-zoom]");
    if (globalBtn) {
      setGlobalZoom(parseInt(globalBtn.dataset.globalZoom, 10));
      return;
    }

    const secBtn = e.target.closest("[data-section-zoom]");
    if (secBtn) {
      const [id, lvl] = secBtn.dataset.sectionZoom.split(":");
      state.sectionZoom[id] = parseInt(lvl, 10);
      renderSections();
      return;
    }

    const termBtn = e.target.closest("[data-term]");
    if (termBtn) {
      openGlossary(termBtn.dataset.term);
      return;
    }

    const copyBtn = e.target.closest("[data-copy-prompt]");
    if (copyBtn) {
      const idx = parseInt(copyBtn.dataset.copyPrompt, 10);
      const bibSec = SECTIONS.find((s) => s.id === "bibliography");
      const text = bibSec?.levels[1]?.prompts?.[idx]?.text;
      if (text && navigator.clipboard) {
        navigator.clipboard.writeText(text);
        copyBtn.textContent = "Copied";
        setTimeout(() => {
          copyBtn.textContent = "Copy prompt";
        }, 1400);
      }
      return;
    }

    const svgNode = e.target.closest(".svg-node");
    if (svgNode) {
      const targetId = svgNode.dataset.target;
      // Ensure at least L1 is visible when clicking into a diagram node
      if (state.sectionZoom[targetId] < 1) {
        state.sectionZoom[targetId] = 1;
        renderSections();
      }
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
    }
  });

  // Keyboard support for SVG diagram nodes
  document.getElementById("system-diagram").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const svgNode = e.target.closest(".svg-node");
      if (svgNode) {
        e.preventDefault();
        svgNode.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      }
    }
  });

  document.getElementById("open-glossary-btn").addEventListener("click", () => openGlossary(null));
  document.getElementById("close-drawer-btn").addEventListener("click", closeGlossary);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeGlossary();
  });

  // Highlight active TOC item on scroll
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          document.querySelectorAll(".toc-link").forEach((el) => {
            el.classList.toggle("active", el.dataset.toc === entry.target.id);
          });
        }
      }
    },
    { rootMargin: "-20% 0px -65% 0px" }
  );

  // Observe after initial render
  requestAnimationFrame(() => {
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
  });
}

// ---------- Boot ----------

function init() {
  document.getElementById("glossary-count").textContent = String(Object.keys(GLOSSARY).length);
  renderZoomControls();
  renderToc();
  renderSections();
  setupSearch();
  wireEvents();
}

// Wait for deferred KaTeX script before initial render
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(init, 0);
  });
} else {
  setTimeout(init, 0);
}
