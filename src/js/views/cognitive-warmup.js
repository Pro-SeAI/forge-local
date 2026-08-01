// Cognitive Warmup View — daily 15-20 min neural warmup routine
import { el, refreshIcons, toast } from '../ui.js';
import * as store from '../store.js';
import { COGNITIVE_FUNCTIONS, getRecommendedWarmup } from '../cognitive.js';

export function renderCognitiveWarmup(params, { navigate }) {
  const student = store.activeStudent();
  if (!student) {
    return el(`<div class="p-8 text-center text-ink-soft">Select a student first.</div>`);
  }

  const warmup = getRecommendedWarmup(student.id, store);
  const container = el(`<div class="max-w-2xl mx-auto p-4 sm:p-6 space-y-6"></div>`);

  // Header
  container.appendChild(el(`
    <div class="flex items-center gap-3">
      <button id="back-btn" class="w-8 h-8 rounded-lg border border-paper-line flex items-center justify-center hover:bg-paper transition-colors">
        <i data-lucide="arrow-left" class="w-4 h-4"></i>
      </button>
      <div>
        <h1 class="font-display text-lg font-600">Daily Neural Warmup</h1>
        <p class="text-xs text-ink-soft">15-20 minutes · ${warmup.length} exercises today</p>
      </div>
    </div>
  `));

  if (warmup.length === 0) {
    container.appendChild(el(`
      <div class="text-center py-12 text-ink-faint">
        <i data-lucide="brain" class="w-10 h-10 mx-auto mb-3"></i>
        <p class="text-sm">No functions need warmup yet.</p>
        <p class="text-xs mt-1">Start by assessing some cognitive functions first.</p>
        <button id="assess-btn" class="mt-4 px-4 py-2 rounded-xl bg-brand text-white text-sm font-medium">Go to Cognitive Dashboard</button>
      </div>
    `));
    container.querySelector('#assess-btn')?.addEventListener('click', () => navigate('cognitive'));
    refreshIcons();
    return container;
  }

  // Warmup timer
  let totalSeconds = 0;
  let timerInterval = null;
  let currentExerciseIdx = 0;
  const warmupState = { started: false, completed: false, results: [] };

  const timerSection = el(`
    <div class="bg-paper-card border border-paper-line rounded-2xl p-5 text-center">
      <p class="text-xs text-ink-soft uppercase tracking-wide font-600 mb-1">Warmup Timer</p>
      <p class="text-3xl font-700 font-display" id="timer-display">00:00</p>
      <div class="flex gap-2 justify-center mt-3">
        <button id="start-warmup-btn" class="px-4 py-2 rounded-xl bg-brand hover:bg-brand-dark text-white text-sm font-medium transition-colors">
          <i data-lucide="play" class="w-4 h-4 inline"></i> Start Warmup
        </button>
        <button id="complete-warmup-btn" class="px-4 py-2 rounded-xl border border-paper-line text-ink-soft text-sm font-medium transition-colors hidden">
          Complete Warmup
        </button>
      </div>
    </div>
  `);

  // Exercise cards
  const exerciseList = el(`<div class="space-y-3"></div>`);

  warmup.forEach((w, idx) => {
    const fn = w.function;
    const ex = w.exercise;
    const color = fn ? fn.color : '#8a847a';

    const card = el(`
      <div class="bg-paper-card border border-paper-line rounded-2xl p-4 warmup-exercise" data-idx="${idx}">
        <div class="flex items-start justify-between mb-2">
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-lg flex items-center justify-center" style="background:${color}1a">
              <i data-lucide="${fn ? fn.icon : 'brain'}" class="w-4 h-4" style="color:${color}"></i>
            </div>
            <div>
              <p class="font-500 text-sm">${fn ? fn.name : 'Unknown'}</p>
              <p class="text-xs text-ink-faint">${ex ? ex.name : 'No exercise'} · ${ex ? ex.duration : 5} min</p>
            </div>
          </div>
          <span class="status-badge text-xs font-500 px-2 py-0.5 rounded-full bg-paper-line text-ink-faint">Pending</span>
        </div>
        ${ex ? `
        <div class="exercise-content hidden mt-3 space-y-3 border-t border-paper-line pt-3">
          <p class="text-sm leading-relaxed">${ex.instructions}</p>
          <div class="flex gap-2">
            <div class="flex-1 bg-blue-50 rounded-xl p-2.5">
              <p class="text-xs font-600 text-blue-700">Materials</p>
              <p class="text-xs text-blue-600">${ex.materials.join(', ')}</p>
            </div>
            <div class="flex-1 bg-purple-50 rounded-xl p-2.5">
              <p class="text-xs font-600 text-purple-700">Scoring</p>
              <p class="text-xs text-purple-600">${ex.scoring.slice(0, 60)}...</p>
            </div>
          </div>
          <div class="flex gap-2">
            ${[1,2,3,4,5].map(s => `
              <button class="warmup-score flex-1 py-1.5 rounded-lg border border-paper-line text-xs font-500 hover:bg-brand hover:text-white hover:border-brand transition-colors" data-score="${s}">${s}</button>
            `).join('')}
          </div>
        </div>` : ''}
      </div>
    `);

    exerciseList.appendChild(card);
  });

  container.appendChild(timerSection);
  container.appendChild(exerciseList);

  // Timer logic
  function updateTimer() {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    const display = container.querySelector('#timer-display');
    if (display) display.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function startTimer() {
    if (timerInterval) return;
    warmupState.started = true;
    container.querySelector('#start-warmup-btn').innerHTML = '<i data-lucide="pause" class="w-4 h-4 inline"></i> Pause';
    container.querySelector('#complete-warmup-btn').classList.remove('hidden');
    
    // Show first exercise
    showExercise(0);

    timerInterval = setInterval(() => {
      totalSeconds++;
      updateTimer();
    }, 1000);
  }

  function pauseTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      container.querySelector('#start-warmup-btn').innerHTML = '<i data-lucide="play" class="w-4 h-4 inline"></i> Resume';
    }
  }

  function showExercise(idx) {
    currentExerciseIdx = idx;
    container.querySelectorAll('.warmup-exercise').forEach((card, i) => {
      const content = card.querySelector('.exercise-content');
      const badge = card.querySelector('.status-badge');
      if (i === idx) {
        content?.classList.remove('hidden');
        if (badge) { badge.textContent = 'Active'; badge.className = 'status-badge text-xs font-500 px-2 py-0.5 rounded-full bg-brand text-white'; }
      } else if (i < idx) {
        content?.classList.add('hidden');
        if (badge) { badge.textContent = 'Done ✓'; badge.className = 'status-badge text-xs font-500 px-2 py-0.5 rounded-full bg-green-100 text-green-700'; }
      } else {
        content?.classList.add('hidden');
        if (badge) { badge.textContent = 'Upcoming'; badge.className = 'status-badge text-xs font-500 px-2 py-0.5 rounded-full bg-paper-line text-ink-faint'; }
      }
    });
  }

  // Score buttons
  container.querySelectorAll('.warmup-score').forEach(btn => {
    btn.addEventListener('click', function() {
      const card = this.closest('.warmup-exercise');
      const idx = parseInt(card.dataset.idx);
      
      // Deselect others in this card
      card.querySelectorAll('.warmup-score').forEach(b => {
        b.classList.remove('bg-brand', 'text-white', 'border-brand');
      });
      this.classList.add('bg-brand', 'text-white', 'border-brand');

      const score = parseInt(this.dataset.score);
      const w = warmup[idx];
      warmupState.results[idx] = { functionId: w.functionId, score };

      // Auto-advance to next exercise
      if (idx < warmup.length - 1) {
        setTimeout(() => showExercise(idx + 1), 500);
      }
    });
  });

  // Start/Pause button
  container.querySelector('#start-warmup-btn').addEventListener('click', () => {
    if (timerInterval) {
      pauseTimer();
    } else {
      startTimer();
    }
  });

  // Complete warmup
  container.querySelector('#complete-warmup-btn').addEventListener('click', () => {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = null;
    warmupState.completed = true;

    // Save all results
    warmupState.results.forEach((r, idx) => {
      if (r) {
        const w = warmup[idx];
        store.saveExerciseResult(student.id, r.functionId, w.exercise?.id || 'warmup', r.score, 'Daily warmup');
        store.updateCognitiveScore(student.id, r.functionId, r.score);
      }
    });

    // Mark warmup done for today
    store.markWarmupDone(student.id);

    toast('Warmup complete! 🎉', 'success');
    setTimeout(() => navigate('cognitive'), 1000);
  });

  // Back button
  container.querySelector('#back-btn').addEventListener('click', () => {
    if (timerInterval) clearInterval(timerInterval);
    navigate('cognitive');
  });

  refreshIcons();
  return container;
}
