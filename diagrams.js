// SVG Diagram Generators for Engineering Essentials Final Prep

function renderDiagram(diagram) {
  if (!diagram) return '';
  switch (diagram.type) {
    case 'caliper':
      return renderCaliperSVG(diagram.reading, diagram.showAnswer || false);
    case 'gears':
      return renderGearTrainSVG(diagram);
    case 'lever':
      return renderLeverSVG(diagram);
    case 'isometric':
      return renderIsometricSVG(diagram);
    case 'circuit':
      return renderCircuitSVG(diagram);
    default:
      return '';
  }
}

/**
 * Renders a crisp, mathematically accurate inch dial caliper (0.001" resolution).
 * Beam shows 0.0" to 3.0" with a zoomed window around the reference edge so every
 * 0.1" tick is unmistakably legible on both desktop and mobile screens.
 */
function renderCaliperSVG(readingInches, showAnswer = false) {
  const val = Math.max(0, Math.min(2.999, Number(readingInches)));
  const totalThousandths = Math.round(val * 1000);
  const wholeIn = Math.floor(totalThousandths / 1000);
  const tenths = Math.floor((totalThousandths % 1000) / 100);
  const dialVal = totalThousandths % 100;

  // Beam window: show a 1.4" span centered near the reading so ticks are wide & crystal clear
  const pxPerInch = 220;
  const pxPerTenth = pxPerInch / 10; // 22px per 0.1"
  let minInch = Math.max(0, Math.floor((val - 0.55) * 10) / 10);
  if (minInch + 1.35 > 3.1) minInch = 1.7;
  const maxInch = minInch + 1.35;

  const beamX0 = 24;
  const beamW = 310;
  const beamY = 46;
  const beamH = 56;
  const toBeamX = (inch) => beamX0 + 12 + (inch - minInch) * pxPerInch;
  const edgeX = toBeamX(val);

  // Build beam ticks
  let beamTicks = '';
  const startTenth = Math.ceil(minInch * 10 - 1e-6);
  const endTenth = Math.floor(maxInch * 10 + 1e-6);
  for (let t = startTenth; t <= endTenth; t++) {
    const inchPos = t / 10;
    const x = toBeamX(inchPos);
    if (x < beamX0 + 4 || x > beamX0 + beamW - 4) continue;
    const isWhole = t % 10 === 0;
    const isHalf = t % 10 === 5;
    const tickH = isWhole ? 24 : isHalf ? 18 : 13;
    const strokeW = isWhole ? 2.2 : 1.3;
    beamTicks += `<line x1="${x.toFixed(1)}" y1="${beamY}" x2="${x.toFixed(1)}" y2="${beamY + tickH}" stroke="var(--svg-ink)" stroke-width="${strokeW}"/>`;
    if (isWhole) {
      const wholeNum = Math.round(inchPos);
      beamTicks += `<text x="${x.toFixed(1)}" y="${beamY + 42}" text-anchor="middle" font-size="15" font-weight="700" fill="var(--svg-accent)">${wholeNum}"</text>`;
    } else {
      const tenthDigit = t % 10;
      beamTicks += `<text x="${x.toFixed(1)}" y="${beamY + 34}" text-anchor="middle" font-size="11" font-weight="600" fill="var(--svg-ink)">${tenthDigit}</text>`;
    }
  }

  // Dial face (right side)
  const cx = 440;
  const cy = 96;
  const r = 72;
  let dialTicks = '';
  for (let i = 0; i < 100; i++) {
    const rad = ((i * 3.6 - 90) * Math.PI) / 180;
    const isMajor = i % 10 === 0;
    const isMid = i % 5 === 0 && !isMajor;
    const innerR = isMajor ? r - 14 : isMid ? r - 10 : r - 6;
    const x1 = cx + Math.cos(rad) * innerR;
    const y1 = cy + Math.sin(rad) * innerR;
    const x2 = cx + Math.cos(rad) * (r - 2);
    const y2 = cy + Math.sin(rad) * (r - 2);
    dialTicks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--svg-ink)" stroke-width="${isMajor ? 1.8 : isMid ? 1.2 : 0.8}"/>`;
    if (isMajor) {
      const labelR = r - 24;
      const lx = cx + Math.cos(rad) * labelR;
      const ly = cy + Math.sin(rad) * labelR + 4;
      dialTicks += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">${i}</text>`;
    }
  }

  // Needle
  const needleRad = ((dialVal * 3.6 - 90) * Math.PI) / 180;
  const nx = cx + Math.cos(needleRad) * (r - 12);
  const ny = cy + Math.sin(needleRad) * (r - 12);
  const tailX = cx - Math.cos(needleRad) * 16;
  const tailY = cy - Math.sin(needleRad) * 16;

  // Slider block covering beam to the right of edgeX
  const sliderX = Math.max(beamX0 + 8, Math.min(beamX0 + beamW - 14, edgeX));
  const sliderW = beamX0 + beamW - sliderX + 8;

  const breakdown = showAnswer
    ? `<text x="178" y="166" text-anchor="middle" font-size="13" font-weight="700" fill="var(--svg-accent)">${wholeIn}.000" + 0.${tenths}00" + 0.0${String(dialVal).padStart(2, '0')}" = ${val.toFixed(3)}"</text>`
    : `<text x="178" y="166" text-anchor="middle" font-size="11.5" fill="var(--svg-muted)">Beam: 0.1" per mark  |  Dial: 0.001" per tick (0.100"/rev)</text>`;

  return `
  <svg viewBox="0 0 540 190" class="diagram-svg" role="img" aria-label="Inch dial caliper reading diagram">
    <!-- Beam label -->
    <text x="${beamX0}" y="28" font-size="12" font-weight="700" fill="var(--svg-muted)">MAIN BEAM (INCHES &amp; TENTHS)</text>
    <!-- Beam body -->
    <rect x="${beamX0}" y="${beamY}" width="${beamW}" height="${beamH}" rx="4" fill="var(--svg-surface)" stroke="var(--svg-ink)" stroke-width="2"/>
    ${beamTicks}
    <!-- Sliding reference edge -->
    <rect x="${sliderX.toFixed(1)}" y="${beamY - 7}" width="${sliderW.toFixed(1)}" height="${beamH + 14}" rx="3" fill="var(--svg-slider)" fill-opacity="0.88" stroke="var(--svg-accent)" stroke-width="2"/>
    <line x1="${sliderX.toFixed(1)}" y1="${beamY - 12}" x2="${sliderX.toFixed(1)}" y2="${beamY + beamH + 12}" stroke="var(--svg-danger)" stroke-width="2.4"/>
    <polygon points="${(sliderX - 6).toFixed(1)},${beamY - 15} ${(sliderX + 6).toFixed(1)},${beamY - 15} ${sliderX.toFixed(1)},${beamY - 6}" fill="var(--svg-danger)"/>
    <text x="${Math.min(beamX0 + beamW - 32, sliderX + 8).toFixed(1)}" y="${beamY + 32}" font-size="10.5" font-weight="700" fill="#ffffff">SLIDER</text>
    <text x="${Math.min(beamX0 + beamW - 32, sliderX + 8).toFixed(1)}" y="${beamY + 45}" font-size="9.5" fill="#e2e8f0">EDGE</text>

    <!-- Connector line to dial -->
    <line x1="${beamX0 + beamW + 8}" y1="74" x2="${cx - r - 6}" y2="74" stroke="var(--svg-muted)" stroke-width="1.5" stroke-dasharray="4 3"/>

    <!-- Dial bezel & face -->
    <circle cx="${cx}" cy="${cy}" r="${r + 7}" fill="var(--svg-slider)" stroke="var(--svg-ink)" stroke-width="2"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--svg-surface)" stroke="var(--svg-ink)" stroke-width="1.5"/>
    <text x="${cx}" y="${cy + 24}" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-muted)">.001"</text>
    ${dialTicks}
    <!-- Needle -->
    <line x1="${tailX.toFixed(1)}" y1="${tailY.toFixed(1)}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="var(--svg-danger)" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="5.5" fill="var(--svg-ink)"/>
    <circle cx="${cx}" cy="${cy}" r="2.2" fill="var(--svg-surface)"/>

    ${breakdown}
  </svg>`;
}

/**
 * Renders a meshing spur gear train (simple, idler, or compound).
 */
function renderGearTrainSVG(cfg) {
  function gearPath(cx, cy, r, teeth) {
    const pts = [];
    const toothDepth = Math.min(7, r * 0.16);
    const rOut = r + toothDepth / 2;
    const rIn = r - toothDepth / 2;
    const n = Math.max(8, Math.min(36, teeth));
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2;
      const a1 = ((i + 0.22) / n) * Math.PI * 2;
      const a2 = ((i + 0.5) / n) * Math.PI * 2;
      const a3 = ((i + 0.72) / n) * Math.PI * 2;
      pts.push(`${(cx + Math.cos(a0) * rIn).toFixed(1)},${(cy + Math.sin(a0) * rIn).toFixed(1)}`);
      pts.push(`${(cx + Math.cos(a1) * rOut).toFixed(1)},${(cy + Math.sin(a1) * rOut).toFixed(1)}`);
      pts.push(`${(cx + Math.cos(a2) * rOut).toFixed(1)},${(cy + Math.sin(a2) * rOut).toFixed(1)}`);
      pts.push(`${(cx + Math.cos(a3) * rIn).toFixed(1)},${(cy + Math.sin(a3) * rIn).toFixed(1)}`);
    }
    return `<polygon points="${pts.join(' ')}" />`;
  }

  const gears = cfg.gears || [];
  let body = '';
  let xCursor = 95;
  const cy = 102;
  const placed = [];

  gears.forEach((g, idx) => {
    const r = Math.max(24, Math.min(62, g.radius || g.teeth * 1.15));
    let cx = xCursor;
    if (idx > 0) {
      const prev = placed[idx - 1];
      if (g.sameShaft) {
        cx = prev.cx;
      } else {
        cx = prev.cx + prev.r + r + 3;
      }
    }
    placed.push({ ...g, cx, cy, r });
  });

  // Center horizontally in 540px viewBox
  if (placed.length) {
    const minX = Math.min(...placed.map((p) => p.cx - p.r - 10));
    const maxX = Math.max(...placed.map((p) => p.cx + p.r + 10));
    const shift = (540 - (maxX - minX)) / 2 - minX;
    placed.forEach((p) => (p.cx += shift));
  }

  placed.forEach((p) => {
    const fill =
      p.role === 'driver'
        ? 'var(--svg-gear-driver)'
        : p.role === 'driven'
        ? 'var(--svg-gear-driven)'
        : 'var(--svg-gear-idler)';
    const opacity = p.sameShaft ? 0.92 : 0.88;
    body += `
      <g fill="${fill}" fill-opacity="${opacity}" stroke="var(--svg-ink)" stroke-width="1.6">
        ${gearPath(p.cx, p.cy, p.r, p.teeth)}
        <circle cx="${p.cx.toFixed(1)}" cy="${p.cy}" r="${Math.max(8, p.r * 0.24).toFixed(1)}" fill="var(--svg-surface)"/>
      </g>
    `;
    const labelY = p.sameShaft ? p.cy + p.r + 36 : p.cy + p.r + 22;
    body += `<text x="${p.cx.toFixed(1)}" y="${p.cy + 4}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-ink)">${p.teeth}T</text>`;
    if (p.label) {
      body += `<text x="${p.cx.toFixed(1)}" y="${labelY}" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-muted)">${p.label}</text>`;
    }
    if (p.dir) {
      // Curved arrow showing CW or CCW
      const ar = p.r + 14;
      const cw = p.dir === 'CW';
      const xStart = p.cx - 16;
      const xEnd = p.cx + 16;
      const yTop = p.cy - ar;
      body += `<path d="M ${cw ? xStart : xEnd} ${yTop + 4} Q ${p.cx} ${yTop - 8} ${cw ? xEnd : xStart} ${yTop + 4}" fill="none" stroke="var(--svg-danger)" stroke-width="2.2"/>`;
      const tipX = cw ? xEnd : xStart;
      const d = cw ? -5 : 5;
      body += `<polygon points="${tipX},${yTop + 4} ${tipX + d},${yTop - 1} ${tipX + d},${yTop + 8}" fill="var(--svg-danger)"/>`;
      body += `<text x="${p.cx.toFixed(1)}" y="${yTop - 8}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-danger)">${p.dir}</text>`;
    }
  });

  if (cfg.caption) {
    body += `<text x="270" y="198" text-anchor="middle" font-size="12" font-weight="600" fill="var(--svg-muted)">${cfg.caption}</text>`;
  }

  return `<svg viewBox="0 0 540 210" class="diagram-svg" role="img" aria-label="Gear train diagram">${body}</svg>`;
}

/**
 * Renders 1st, 2nd, or 3rd class lever with fulcrum, load, effort, and arms.
 */
function renderLeverSVG(cfg) {
  // Positions along beam from x=70 to x=470 (length 400)
  const x0 = 70;
  const x1 = 470;
  const beamY = 104;
  const posX = (pct) => x0 + pct * (x1 - x0);

  const fx = posX(cfg.fulcrum);
  const ex = posX(cfg.effort);
  const lx = posX(cfg.load);

  const effortDir = cfg.effortDir || 'down'; // 'down' or 'up'
  const effortArrow =
    effortDir === 'down'
      ? `<line x1="${ex}" y1="36" x2="${ex}" y2="${beamY - 10}" stroke="var(--svg-accent)" stroke-width="3"/>
         <polygon points="${ex},${beamY - 4} ${ex - 7},${beamY - 16} ${ex + 7},${beamY - 16}" fill="var(--svg-accent)"/>
         <text x="${ex}" y="27" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">${cfg.effortLabel || 'Effort (Fe)'}</text>`
      : `<line x1="${ex}" y1="${beamY + 52}" x2="${ex}" y2="${beamY + 14}" stroke="var(--svg-accent)" stroke-width="3"/>
         <polygon points="${ex},${beamY + 8} ${ex - 7},${beamY + 20} ${ex + 7},${beamY + 20}" fill="var(--svg-accent)"/>
         <text x="${ex}" y="${beamY + 68}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">${cfg.effortLabel || 'Effort (Fe)'}</text>`;

  // Distance dimension lines
  let dims = '';
  if (cfg.deLabel) {
    const minE = Math.min(fx, ex);
    const maxE = Math.max(fx, ex);
    dims += `
      <line x1="${minE}" y1="156" x2="${maxE}" y2="156" stroke="var(--svg-accent)" stroke-width="1.6"/>
      <line x1="${minE}" y1="150" x2="${minE}" y2="162" stroke="var(--svg-accent)" stroke-width="1.6"/>
      <line x1="${maxE}" y1="150" x2="${maxE}" y2="162" stroke="var(--svg-accent)" stroke-width="1.6"/>
      <text x="${(minE + maxE) / 2}" y="174" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-accent)">${cfg.deLabel}</text>
    `;
  }
  if (cfg.drLabel) {
    const minR = Math.min(fx, lx);
    const maxR = Math.max(fx, lx);
    const dy = cfg.deLabel && ((ex > fx && lx > fx) || (ex < fx && lx < fx)) ? 182 : 156;
    dims += `
      <line x1="${minR}" y1="${dy}" x2="${maxR}" y2="${dy}" stroke="var(--svg-danger)" stroke-width="1.6"/>
      <line x1="${minR}" y1="${dy - 6}" x2="${minR}" y2="${dy + 6}" stroke="var(--svg-danger)" stroke-width="1.6"/>
      <line x1="${maxR}" y1="${dy - 6}" x2="${maxR}" y2="${dy + 6}" stroke="var(--svg-danger)" stroke-width="1.6"/>
      <text x="${(minR + maxR) / 2}" y="${dy + 16}" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-danger)">${cfg.drLabel}</text>
    `;
  }

  return `
  <svg viewBox="0 0 540 205" class="diagram-svg" role="img" aria-label="Lever diagram">
    <!-- Beam -->
    <rect x="${x0 - 10}" y="${beamY - 6}" width="${x1 - x0 + 20}" height="12" rx="4" fill="var(--svg-surface)" stroke="var(--svg-ink)" stroke-width="2.2"/>
    <!-- Fulcrum triangle -->
    <polygon points="${fx},${beamY + 6} ${fx - 18},${beamY + 34} ${fx + 18},${beamY + 34}" fill="var(--svg-slider)" stroke="var(--svg-ink)" stroke-width="2"/>
    <text x="${fx}" y="${beamY + 48}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">Fulcrum</text>
    <!-- Load box -->
    <rect x="${lx - 24}" y="${beamY - 46}" width="48" height="38" rx="4" fill="var(--svg-danger)" fill-opacity="0.18" stroke="var(--svg-danger)" stroke-width="2"/>
    <text x="${lx}" y="${beamY - 23}" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--svg-danger)">${cfg.loadLabel || 'Load'}</text>
    <!-- Effort arrow -->
    ${effortArrow}
    ${dims}
  </svg>`;
}

/**
 * Renders isometric 30-degree axes or multiview / line-type diagrams.
 */
function renderIsometricSVG(cfg) {
  if (cfg.variant === 'axes') {
    const cx = 270;
    const cy = 128;
    const len = 95;
    const rad30 = (30 * Math.PI) / 180;
    const rx = cx + Math.cos(rad30) * len;
    const ry = cy - Math.sin(rad30) * len;
    const lx = cx - Math.cos(rad30) * len;
    const ly = cy - Math.sin(rad30) * len;

    return `
    <svg viewBox="0 0 540 190" class="diagram-svg" role="img" aria-label="Isometric axes diagram">
      <!-- Horizontal reference -->
      <line x1="120" y1="${cy}" x2="420" y2="${cy}" stroke="var(--svg-muted)" stroke-width="1.4" stroke-dasharray="5 4"/>
      <!-- Vertical axis -->
      <line x1="${cx}" y1="${cy}" x2="${cx}" y2="26" stroke="var(--svg-accent)" stroke-width="2.6"/>
      <text x="${cx}" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">Height (90°)</text>
      <!-- Left & Right receding axes -->
      <line x1="${cx}" y1="${cy}" x2="${lx.toFixed(1)}" y2="${ly.toFixed(1)}" stroke="var(--svg-accent)" stroke-width="2.6"/>
      <line x1="${cx}" y1="${cy}" x2="${rx.toFixed(1)}" y2="${ry.toFixed(1)}" stroke="var(--svg-accent)" stroke-width="2.6"/>
      <!-- Cube outline -->
      <polygon points="${cx},${cy} ${rx.toFixed(1)},${ry.toFixed(1)} ${rx.toFixed(1)},${(ry - 58).toFixed(1)} ${cx},${cy - 58}" fill="var(--svg-accent)" fill-opacity="0.22" stroke="var(--svg-ink)" stroke-width="1.6"/>
      <polygon points="${cx},${cy} ${lx.toFixed(1)},${ly.toFixed(1)} ${lx.toFixed(1)},${(ly - 58).toFixed(1)} ${cx},${cy - 58}" fill="var(--svg-accent)" fill-opacity="0.11" stroke="var(--svg-ink)" stroke-width="1.6"/>
      <polygon points="${cx},${cy - 58} ${rx.toFixed(1)},${(ry - 58).toFixed(1)} ${cx},${(cy - 58 - Math.sin(rad30) * len * 2).toFixed(1)} ${lx.toFixed(1)},${(ly - 58).toFixed(1)}" fill="var(--svg-surface)" fill-opacity="0.7" stroke="var(--svg-ink)" stroke-width="1.6"/>
      <!-- Angle arcs -->
      <path d="M ${cx + 42} ${cy} A 42 42 0 0 0 ${(cx + 42 * Math.cos(rad30)).toFixed(1)} ${(cy - 42 * Math.sin(rad30)).toFixed(1)}" fill="none" stroke="var(--svg-danger)" stroke-width="2"/>
      <text x="${cx + 58}" y="${cy - 8}" font-size="12.5" font-weight="800" fill="var(--svg-danger)">θ = ?</text>
      <path d="M ${cx - 42} ${cy} A 42 42 0 0 1 ${(cx - 42 * Math.cos(rad30)).toFixed(1)} ${(cy - 42 * Math.sin(rad30)).toFixed(1)}" fill="none" stroke="var(--svg-danger)" stroke-width="2"/>
      <text x="${cx - 84}" y="${cy - 8}" font-size="12.5" font-weight="800" fill="var(--svg-danger)">θ = ?</text>
      <text x="270" y="168" text-anchor="middle" font-size="11.5" fill="var(--svg-muted)">Standard isometric pictorial projection</text>
    </svg>`;
  }

  // Line types diagram
  return `
  <svg viewBox="0 0 540 165" class="diagram-svg" role="img" aria-label="Technical sketching line types">
    <text x="45" y="42" font-size="12.5" font-weight="700" fill="var(--svg-ink)">Line A:</text>
    <line x1="120" y1="38" x2="480" y2="38" stroke="var(--svg-ink)" stroke-width="3"/>
    <text x="45" y="84" font-size="12.5" font-weight="700" fill="var(--svg-ink)">Line B:</text>
    <line x1="120" y1="80" x2="480" y2="80" stroke="var(--svg-accent)" stroke-width="2.2" stroke-dasharray="9 6"/>
    <text x="45" y="126" font-size="12.5" font-weight="700" fill="var(--svg-ink)">Line C:</text>
    <line x1="120" y1="122" x2="480" y2="122" stroke="var(--svg-danger)" stroke-width="2" stroke-dasharray="28 6 6 6"/>
  </svg>`;
}

/**
 * Renders clean Series or Parallel DC circuit schematics.
 */
function renderCircuitSVG(cfg) {
  if (cfg.layout === 'series') {
    const rLabels = cfg.resistors || ['R1 = 100Ω', 'R2 = 200Ω'];
    return `
    <svg viewBox="0 0 540 185" class="diagram-svg" role="img" aria-label="Series circuit schematic">
      <!-- Loop wires -->
      <polyline points="110,48 440,48 440,145 110,145 110,108" fill="none" stroke="var(--svg-ink)" stroke-width="2.4"/>
      <line x1="110" y1="48" x2="110" y2="82" stroke="var(--svg-ink)" stroke-width="2.4"/>
      <!-- Battery -->
      <line x1="90" y1="82" x2="130" y2="82" stroke="var(--svg-danger)" stroke-width="3.2"/>
      <line x1="100" y1="92" x2="120" y2="92" stroke="var(--svg-ink)" stroke-width="2.2"/>
      <line x1="90" y1="100" x2="130" y2="100" stroke="var(--svg-danger)" stroke-width="3.2"/>
      <line x1="100" y1="108" x2="120" y2="108" stroke="var(--svg-ink)" stroke-width="2.2"/>
      <text x="58" y="99" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-danger)">${cfg.voltage || '9V'}</text>
      <text x="136" y="79" font-size="12" font-weight="700" fill="var(--svg-danger)">+</text>
      <!-- Resistor 1 -->
      <rect x="175" y="34" width="84" height="28" rx="4" fill="var(--svg-surface)" stroke="var(--svg-accent)" stroke-width="2.4"/>
      <text x="217" y="53" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">${rLabels[0]}</text>
      <!-- Resistor 2 -->
      <rect x="305" y="34" width="84" height="28" rx="4" fill="var(--svg-surface)" stroke="var(--svg-accent)" stroke-width="2.4"/>
      <text x="347" y="53" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">${rLabels[1]}</text>
      ${rLabels[2] ? `<rect x="240" y="131" width="84" height="28" rx="4" fill="var(--svg-surface)" stroke="var(--svg-accent)" stroke-width="2.4"/><text x="282" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">${rLabels[2]}</text>` : ''}
      <text x="275" y="176" text-anchor="middle" font-size="11.5" fill="var(--svg-muted)">Series Circuit — Single Current Path</text>
    </svg>`;
  }

  // Parallel circuit
  const rLabels = cfg.resistors || ['R1 = 60Ω', 'R2 = 60Ω'];
  return `
  <svg viewBox="0 0 540 190" class="diagram-svg" role="img" aria-label="Parallel circuit schematic">
    <!-- Top & bottom rails -->
    <line x1="110" y1="36" x2="410" y2="36" stroke="var(--svg-ink)" stroke-width="2.4"/>
    <line x1="110" y1="152" x2="410" y2="152" stroke="var(--svg-ink)" stroke-width="2.4"/>
    <!-- Battery left -->
    <line x1="110" y1="36" x2="110" y2="80" stroke="var(--svg-ink)" stroke-width="2.4"/>
    <line x1="110" y1="108" x2="110" y2="152" stroke="var(--svg-ink)" stroke-width="2.4"/>
    <line x1="90" y1="80" x2="130" y2="80" stroke="var(--svg-danger)" stroke-width="3.2"/>
    <line x1="100" y1="90" x2="120" y2="90" stroke="var(--svg-ink)" stroke-width="2.2"/>
    <line x1="90" y1="99" x2="130" y2="99" stroke="var(--svg-danger)" stroke-width="3.2"/>
    <line x1="100" y1="108" x2="120" y2="108" stroke="var(--svg-ink)" stroke-width="2.2"/>
    <text x="58" y="99" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-danger)">${cfg.voltage || '12V'}</text>
    <!-- Branch 1 -->
    <line x1="255" y1="36" x2="255" y2="152" stroke="var(--svg-ink)" stroke-width="2.2"/>
    <circle cx="255" cy="36" r="3.5" fill="var(--svg-ink)"/>
    <circle cx="255" cy="152" r="3.5" fill="var(--svg-ink)"/>
    <rect x="210" y="76" width="90" height="32" rx="4" fill="var(--svg-surface)" stroke="var(--svg-accent)" stroke-width="2.4"/>
    <text x="255" y="97" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">${rLabels[0]}</text>
    <!-- Branch 2 -->
    <line x1="410" y1="36" x2="410" y2="152" stroke="var(--svg-ink)" stroke-width="2.2"/>
    <rect x="365" y="76" width="90" height="32" rx="4" fill="var(--svg-surface)" stroke="var(--svg-accent)" stroke-width="2.4"/>
    <text x="410" y="97" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">${rLabels[1]}</text>
    <text x="275" y="179" text-anchor="middle" font-size="11.5" fill="var(--svg-muted)">Parallel Circuit — Multiple Branches</text>
  </svg>`;
}
