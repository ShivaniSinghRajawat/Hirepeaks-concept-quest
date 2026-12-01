/* Effects.js — confetti, and the garden companion (the growing plant).

   The plant is the game's positive-reinforcement loop:
   - every correct answer grows it one step; a wrong answer makes it droop one step
     (never below zero), with an encouraging message either way;
   - at MAX_GROWTH it reaches full bloom: that flower is planted in the garden
     FOREVER (wrong answers can't remove it) and a new seedling starts.          */

const CONFETTI_COLORS = ['#2563EB', '#7C3AED', '#16A34A', '#D97706', '#DC2626', '#FBBF24', '#FF9EC0'];

export function confetti(big = false) {
  const count = big ? 140 : 32;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    const size = 6 + Math.random() * (big ? 10 : 6);
    p.style.width = size + 'px';
    p.style.height = size * (Math.random() < 0.4 ? 1 : 0.5) + 'px';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.background = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
    p.style.setProperty('--cx', (Math.random() * 160 - 80) + 'px');
    p.style.setProperty('--cr', (Math.random() * 720 - 360) + 'deg');
    p.style.animationDuration = (big ? 2.2 : 1.3) + Math.random() * (big ? 1.6 : 0.7) + 's';
    p.style.animationDelay = Math.random() * (big ? 0.8 : 0.15) + 's';
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 5000);
  }
}

/* ---------- The plant ---------- */
export const MAX_GROWTH = 20;

export function stageOf(g) {
  if (g >= MAX_GROWTH) return 'Full bloom';
  if (g >= 16) return 'Budding';
  if (g >= 12) return 'Leafy plant';
  if (g >= 7) return 'Sapling';
  if (g >= 3) return 'Sprout';
  return 'Seedling';
}

const pick = (a) => a[Math.floor(Math.random() * a.length)];
const GROW_LINES = [
  "Yes! I felt that one — I just grew a little.",
  "That's pure sunshine to me. Keep going!",
  "Roots deeper, leaves wider. Lovely work.",
  "You're on it — I'm stretching taller!",
  "Another right answer, another new leaf.",
  "You really know this. I can feel it in my stem."
];
const WITHER_LINES = [
  "A little droop — but my roots are still strong. We'll get the next one.",
  "Wrong answers are just rain. And rain helps me grow too.",
  "Shake it off — every expert sprout wilted a few times first.",
  "No worries. Read the explanation and I'll perk right back up.",
  "That one was tricky. Now we both know it better."
];
export const plantLines = {
  idle: "Hi! Every right answer helps me grow. Let's bloom together.",
  grow: () => pick(GROW_LINES),
  wither: () => pick(WITHER_LINES),
  streak: (n) => `${n} in a row! I'm growing faster than ever.`,
  stage: (s) => `Look at me — I just became a ${s.toLowerCase()}!`,
  bloom: "FULL BLOOM! You grew a whole flower. It's in your garden forever — let's grow another!",
  bloomSafe: "Don't worry — a bloomed flower never wilts. It's yours to keep."
};

const px = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;

function plantSvg(g) {
  const G1 = '#3FB950', G2 = '#2A8F3C', G3 = '#7ADB86',
        POT = '#D9773F', POT_L = '#EE9A62', POT_D = '#B55A28', SOIL = '#5C4327',
        INK = '#3B2416', CHEEK = '#FF9EB0', PINK = '#FF7FAE', PINK_L = '#FFB7D0', GOLD = '#FFD43B';
  let a = '';
  // pot with a friendly face
  a += px(11, 50, 26, 3, POT_L);
  a += px(13, 53, 22, 10, POT);
  a += px(13, 53, 3, 10, POT_L);
  a += px(32, 53, 3, 10, POT_D);
  a += px(15, 63, 18, 1, POT_D);
  a += px(13, 49, 22, 1, SOIL);
  a += px(19, 56, 2, 2, INK) + px(27, 56, 2, 2, INK);             // eyes
  a += px(21, 59, 1, 1, INK) + px(22, 60, 4, 1, INK) + px(26, 59, 1, 1, INK); // smile
  a += px(16, 58, 2, 1, CHEEK) + px(30, 58, 2, 1, CHEEK);         // cheeks

  if (g <= 0) { // a seed, waiting
    a += px(23, 47, 2, 2, '#8A6A3A');
    return a;
  }
  // stem
  const stemH = Math.min(36, Math.round(g * 1.8));
  const topY = 49 - stemH;
  const xAt = (i) => 23 + ((Math.floor(i / 6) % 2) ? 1 : 0);
  for (let i = 0; i < stemH; i++) a += px(xAt(i), 48 - i, 2, 1, i % 4 === 0 ? G2 : G1);
  // leaves — a new pair every few steps, bigger lower down
  const leafCount = Math.floor(stemH / 5);
  for (let i = 0; i < leafCount; i++) {
    const y = 46 - i * 5 - 2, x = xAt(48 - y);
    const big = i < leafCount - 2 ? 1 : 0;
    if (i % 2 === 0) {
      a += px(x - 5 - big, y, 5 + big, 2, G1) + px(x - 7 - big, y - 1, 4, 2, G3) + px(x - 4, y + 2, 3, 1, G2);
    } else {
      a += px(x + 2, y, 5 + big, 2, G1) + px(x + 5 + big, y - 1, 4, 2, G3) + px(x + 3, y + 2, 3, 1, G2);
    }
  }
  const tx = xAt(stemH - 1);
  if (g >= MAX_GROWTH) {
    // full flower
    const cx = tx - 1, cy = topY - 5;
    a += px(cx, cy - 4, 4, 4, PINK) + px(cx, cy + 4, 4, 4, PINK) + px(cx - 4, cy, 4, 4, PINK) + px(cx + 4, cy, 4, 4, PINK);
    a += px(cx - 3, cy - 3, 3, 3, PINK_L) + px(cx + 4, cy - 3, 3, 3, PINK_L) + px(cx - 3, cy + 4, 3, 3, PINK_L) + px(cx + 4, cy + 4, 3, 3, PINK_L);
    a += px(cx, cy, 4, 4, GOLD) + px(cx + 1, cy + 1, 1, 1, '#FFF3B0');
    // two side blossoms
    a += px(tx - 9, topY + 9, 3, 3, PINK_L) + px(tx - 8, topY + 10, 1, 1, GOLD);
    a += px(tx + 8, topY + 14, 3, 3, PINK_L) + px(tx + 9, topY + 15, 1, 1, GOLD);
  } else if (g >= 16) {
    a += px(tx - 1, topY - 4, 4, 4, PINK) + px(tx, topY - 5, 2, 1, PINK_L) + px(tx - 1, topY - 1, 4, 1, G2);
  } else if (g >= 12) {
    a += px(tx - 1, topY - 3, 4, 3, G2) + px(tx, topY - 4, 2, 1, G3);
  } else {
    a += px(tx - 3, topY - 1, 3, 2, G3) + px(tx + 2, topY - 2, 3, 2, G3);
  }
  return a;
}

const MINI_FLOWER = `<svg class="mini-flower" viewBox="0 0 9 9" shape-rendering="crispEdges" aria-hidden="true">
  <rect x="3" y="0" width="3" height="3" fill="#FF7FAE"/><rect x="3" y="6" width="3" height="3" fill="#FF7FAE"/>
  <rect x="0" y="3" width="3" height="3" fill="#FF7FAE"/><rect x="6" y="3" width="3" height="3" fill="#FF7FAE"/>
  <rect x="3" y="3" width="3" height="3" fill="#FFD43B"/></svg>`;

/* Render the garden companion panel.
   state: { plant, garden }   opts: { pulse: 'grow' | 'wither' | 'bloom' | null, message } */
export function renderGarden(el, state, opts = {}) {
  const g = Math.max(0, Math.min(MAX_GROWTH, state.plant));
  const stage = stageOf(g);
  const pct = Math.round((g / MAX_GROWTH) * 100);
  const shown = Math.min(state.garden || 0, 12);
  const extra = (state.garden || 0) - shown;
  const sparks = (opts.pulse === 'grow' || opts.pulse === 'bloom')
    ? Array.from({ length: opts.pulse === 'bloom' ? 9 : 5 }, (_, i) =>
        `<span class="spark" style="left:${15 + Math.random() * 70}%;top:${10 + Math.random() * 55}%;animation-delay:${(i * 0.07).toFixed(2)}s">✦</span>`).join('')
    : '';
  el.innerHTML = `
    <div class="garden-title">Your sprout</div>
    <div class="garden-plant">
      <svg class="plant-svg" viewBox="0 0 48 64" shape-rendering="crispEdges" role="img" aria-label="Your plant: ${stage}">${plantSvg(g)}</svg>
      ${g >= MAX_GROWTH ? '' : '<div class="garden-goal">bloom line</div>'}
      ${sparks}
    </div>
    <div class="garden-info">
      <div class="garden-stage">${stage}</div>
      <div class="garden-meter" aria-hidden="true"><span style="width:${pct}%"></span></div>
      <div class="garden-count">${g >= MAX_GROWTH ? 'A new seed is waiting!' : `${g} / ${MAX_GROWTH} to full bloom`}</div>
      <div class="garden-bubble">${opts.message || plantLines.idle}</div>
      <div class="garden-row">${MINI_FLOWER.repeat(shown)}${extra > 0 ? `<span class="garden-extra">+${extra}</span>` : ''}</div>
      <div class="garden-caption">${state.garden ? `Garden: ${state.garden} bloom${state.garden === 1 ? '' : 's'} — yours to keep` : 'Bloom a flower to start your garden'}</div>
    </div>`;
  el.classList.remove('grow', 'wither', 'bloom');
  if (opts.pulse) { void el.offsetWidth; el.classList.add(opts.pulse); }
}
