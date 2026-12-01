# HirePeaks Concept Quest

An adaptive, infinite-loop onboarding quiz built from the **HirePeaks Recruiter Cheat Sheet**.
26 concepts · 205 questions · 3 difficulty levels · ELI-12 section explainers · deep mastery checks · prerequisite-based remediation · a plant that grows with you.

## How the game works

- **Section explainers.** Every concept opens with an "explain it like I'm 12" screen — an analogy, a visual (flow / timeline / comparison / rules-of-thumb), and worked examples. Three wrong answers in the same concept bring the explainer back before the retry. The "Explain simply" button reopens it anytime.

- **Three levels.** Level 1 (Basics, easy language) → Level 2 (Practitioner, applied scenarios) → Level 3 (Expert). A level is cleared only when **every** concept is answered correctly at that tier.
- **Deep mastery checks.** At Level 3 each concept needs two clears: a standard expert question, then a longer multi-aspect scenario. Any Level 3 miss resets both.
- **Remediation loop.** A wrong answer queues the concept's prerequisite concepts (with lessons), steps down through the lower levels of the same concept, then retries the missed question. Basics are rebuilt before the learner moves back up.
- **XP.** Correct: `(6 + 4 × level) + streak bonus`. Wrong: `−(3 + 2 × level)`. Hint: `−2`.
- **A living world.** A pixel-art street scene (blossom trees, drifting clouds, falling petals, a little skyline) drawn entirely in code, re-themed per level: Sakura Morning (L1) → Golden Ginkgo (L2) → Twilight Street (L3) → Blue Blossom Lane (endless).
- **The garden companion.** A plant with a friendly face grows one step per correct answer and droops one step per wrong one, always with an encouraging message. At full bloom the flower is planted in the player's garden forever — wrong answers can never remove it — and a new seedling starts.
- **No exit.** After all three levels: endless review mode, oldest concepts first; a miss reopens remediation.
- Progress is saved per browser via `localStorage`.

## Hosting on GitHub Pages

1. Create a repository and push this folder's contents (with `index.html` at the repo root).
2. Repo **Settings → Pages → Deploy from a branch** → select `main` and `/ (root)`.
3. Open `https://<username>.github.io/<repo>/` and share it (QR code works nicely).

### Local preview

Questions are loaded with `fetch()`, which browsers block for pages opened straight from disk.
Run a tiny server in this folder instead:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Editing questions (no code needed)

All content lives in `/data/` — never in the HTML/JS (see `style-guide.md`, Golden Rules).

- `data/modules.json` — the module list and level names.
- `data/questions/*.json` — one file per module. Each concept has:
  - `id`, `title`, `prereqs` (concept ids drilled when this one is missed),
  - `lesson` (shown during remediation), `example`,
  - `questions` keyed by level `"1" | "2" | "3"`; each question has `question`, `options`,
    `correctIndex` (position of the right answer in `options`), `hint`, `why`
    (the explanation shown after answering), and on Level 3 `deep: true` marks
    the deep mastery scenarios. Concepts without a deep question clear Level 3 with
    a single correct answer.
  - each concept also has an `explainer`: `kid` (the simple-language story),
    `examples`, and a `visual` of type `flow`, `timeline`, `compare` or `pills`.

Question IDs shown in-game (e.g. `clocks-L3-2`) mean: concept `clocks`, Level 3, 2nd question
in that level's array — so reported questions are easy to find and edit.

## Project structure

See `style-guide.md` (master design reference) for the palette, typography, component rules
and the folder layout. The `assets/` folders are reserved for future icons, images and audio;
all current icons are inline SVGs.
