// Cognitive Dashboard View — shows all 19 functions with scores and trend
import { el, refreshIcons } from '../ui.js';
import * as store from '../store.js';
import { COGNITIVE_FUNCTIONS, overallCognitiveScore, cognitiveTrend, getRecommendedWarmup } from '../cognitive.js';

export function renderCognitiveDashboard(params, { navigate }) {
  const student = store.activeStudent();
  if (!student) {
    return el(`<div class="p-8 text-center text-ink-soft">Select a student first.</div>`);
  }

  const overall = overallCognitiveScore(student.id, store);
  const trend = cognitiveTrend(student.id, store);
  const warmup = getRecommendedWarmup(student.id, store);
  const state = store.get().cognitive || {};
  const assessments = state.assessments[student.id] || {};

  const container = el(`<div class="max-w-4xl mx-auto p-4 sm:p-6 space-y-6"></div>`);

  // Header
  container.appendChild(el(`
    <div class="flex items-center justify-between">
      <div>
        <h1 class="font-display text-2xl font-600">Cognitive Development</h1>
        <p class="text-ink-soft text-sm mt-0.5">Track and strengthen ${student.name}'s neural foundations</p>
      </div>
      <button id="warmup-btn" class="px-4 py-2.5 rounded-xl bg-brand hover:bg-brand-dark text-white font-medium text-sm flex items-center gap-2 transition-colors">
        <i data-lucide="play" class="w-4 h-4"></i> Start Warmup
      </button>
    </div>
  `));

  // Overall score card
  const scoreColor = overall ? (overall.average >= 4 ? 'text-green-600' : overall.average >= 3 ? 'text-yellow-600' : 'text-red-600') : 'text-ink-faint';
  const trendIcon = trend.trend === 'improving' ? 'trending-up' : trend.trend === 'declining' ? 'trending-down' : 'minus';
  const trendColor = trend.trend === 'improving' ? 'text-green-500' : trend.trend === 'declining' ? 'text-red-500' : 'text-ink-faint';

  container.appendChild(el(`
    <div class="bg-paper-card border border-paper-line rounded-2xl p-5">
      <div class="flex items-center justify-between mb-4">
        <div>
          <p class="text-sm text-ink-soft">Overall Cognitive Score</p>
          <p class="text-3xl font-700 font-display ${scoreColor}">${overall ? overall.average : '—'}<span class="text-lg text-ink-faint">/5</span></p>
        </div>
        <div class="text-right">
          <p class="text-sm text-ink-soft">${overall ? overall.assessed + '/19 functions assessed' : 'Not yet assessed'}</p>
          ${trend.trend !== 'insufficient-data' ? el(`<p class="text-xs ${trendColor} flex items-center gap-1 justify-end mt-1"><i data-lucide="${trendIcon}" class="w-3 h-3"></i> ${trend.trend} (${trend.change})</p>`) : ''}
        </div>
      </div>
      <div class="w-full bg-paper-line rounded-full h-2">
        <div class="bg-brand h-2 rounded-full transition-all" style="width:${overall ? (overall.average / 5 * 100) : 0}%"></div>
      </div>
    </div>
  `));

  // Today's warmup section
  if (warmup.length > 0) {
    const warmupSection = el(`<div class="bg-paper-card border border-paper-line rounded-2xl p-5">
      <h2 class="font-600 text-sm mb-3 flex items-center gap-2">
        <i data-lucide="sun" class="w-4 h-4 text-brand"></i> Today's Neural Warmup
      </h2>
      <div class="space-y-2"></div>
    </div>`);

    const list = warmupSection.querySelector('.space-y-2');
    warmup.forEach(w => {
      const fn = w.function;
      const color = fn ? fn.color : '#8a847a';
      list.appendChild(el(`
        <div class="flex items-center justify-between p-3 rounded-xl border border-paper-line hover:bg-paper/50 transition-colors cursor-pointer" data-fn="${w.functionId}">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg flex items-center justify-center" style="background:${color}1a">
              <i data-lucide="${fn ? fn.icon : 'brain'}" class="w-4 h-4" style="color:${color}"></i>
            </div>
            <div>
              <p class="font-500 text-sm">${fn ? fn.name : w.functionId}</p>
              <p class="text-xs text-ink-faint">Score: ${w.score}/5 · ${w.exercise ? w.exercise.name : 'No exercise available'}</p>
            </div>
          </div>
          <i data-lucide="chevron-right" class="w-4 h-4 text-ink-faint"></i>
        </div>
      `));
    });

    // Click handler for exercise items
    warmupSection.querySelectorAll('[data-fn]').forEach(item => {
      item.addEventListener('click', () => {
        navigate('cognitive-exercise', { functionId: item.dataset.fn });
      });
    });

    container.appendChild(warmupSection);
  }

  // All 19 functions grid
  const grid = el(`<div>
    <h2 class="font-600 text-sm mb-3 flex items-center gap-2">
      <i data-lucide="grid" class="w-4 h-4 text-ink-faint"></i> All Cognitive Functions
    </h2>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2"></div>
  </div>`);

  const gridContainer = grid.querySelector('.grid');
  COGNITIVE_FUNCTIONS.forEach(fn => {
    const assessment = assessments[fn.id];
    const score = assessment ? assessment.score : null;
    const scoreLabel = score ? `${score}/5` : 'Not assessed';
    const barColor = score >= 4 ? '#3f7d5e' : score >= 3 ? '#c08a2e' : score ? '#b0603a' : '#e5e0d5';
    const barWidth = score ? (score / 5 * 100) : 0;

    const card = el(`
      <div class="flex items-center gap-3 p-3 rounded-xl border border-paper-line hover:bg-paper/50 transition-colors cursor-pointer" data-fn="${fn.id}">
        <div class="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style="background:${fn.color}1a">
          <i data-lucide="${fn.icon}" class="w-4 h-4" style="color:${fn.color}"></i>
        </div>
        <div class="flex-1 min-w-0">
          <p class="font-500 text-sm truncate">${fn.name}</p>
          <p class="text-xs text-ink-faint truncate">${fn.role}</p>
          <div class="w-full bg-paper-line rounded-full h-1.5 mt-1.5">
            <div class="h-1.5 rounded-full transition-all" style="width:${barWidth}%;background:${barColor}"></div>
          </div>
        </div>
        <span class="text-xs font-500 ${score >= 4 ? 'text-green-600' : score >= 3 ? 'text-yellow-600' : score ? 'text-red-500' : 'text-ink-faint'} shrink-0">${scoreLabel}</span>
      </div>
    `);

    card.addEventListener('click', () => {
      navigate('cognitive-exercise', { functionId: fn.id });
    });

    gridContainer.appendChild(card);
  });

  container.appendChild(grid);

  // Wire up warmup button
  container.querySelector('#warmup-btn').addEventListener('click', () => {
    navigate('cognitive-warmup');
  });

  refreshIcons();
  return container;
}
