/* SummaryScreen.js — level-up interstitials and the final victory screen. */
import { icon } from './Header.js';

const THEME_NOTES = {
  2: '🍂 The season turns: welcome to Golden Ginkgo Avenue — Level 2 territory.',
  3: '🌙 Dusk settles over Twilight Street — Level 3, expert territory.'
};

export function renderSummary(el, kind, data, onContinue) {
  if (kind === 'levelup') {
    const next = data.nextLevel;
    el.innerHTML = `
      <div class="summary-screen">
        <div class="trophy">${icon('star')}</div>
        <h2>Level ${data.clearedLevel} cleared!</h2>
        <p>Every concept answered correctly at the <b>${data.clearedName}</b> tier.</p>
        <p>Next: <b>Level ${next} · ${data.nextName}</b> — the same concepts, ${
          next === 2
            ? 'applied scenarios with real numbers.'
            : 'hard judgment calls. Each concept now needs a standard expert question AND a longer deep-scenario check before it counts as cleared.'
        } A miss costs XP and sends you back down to rebuild the basics first.</p>
        <span class="theme-note">${THEME_NOTES[next] || ''}</span><br>
        <button class="continue-btn" data-role="go">Start Level ${next} →</button>
      </div>`;
  } else {
    el.innerHTML = `
      <div class="summary-screen">
        <div class="trophy">${icon('trophy')}</div>
        <h2>Quest complete!</h2>
        <p>Every concept from the Recruiter Cheat Sheet cleared at all three levels, deep mastery checks included. </p>
        <div class="stat-row">
          <span class="badge xp">${icon('zap')} ${data.xp} XP</span>
          <span class="badge streak">${icon('flame')} Best streak ${data.best}</span>
        </div>
        <p>The game never truly ends: endless review keeps serving your oldest concepts at random difficulty, and any miss reopens the remediation loop.</p>
        <span class="theme-note">💙 Welcome to Blue Blossom Lane — endless review.</span><br>
        <button class="continue-btn" data-role="go">Enter endless review →</button>
      </div>`;
  }
  const btn = el.querySelector('[data-role="go"]');
  btn.addEventListener('click', onContinue);
  btn.focus({ preventScroll: true });
}
