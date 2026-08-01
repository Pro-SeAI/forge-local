// Cognitive Exercise View — run an exercise session for one function
import { el, refreshIcons, toast } from '../ui.js';
import * as store from '../store.js';
import { COGNITIVE_FUNCTIONS, EXERCISES, getExercisesForFunction } from '../cognitive.js';

export function renderCognitiveExercise(params, { navigate }) {
  const student = store.activeStudent();
  if (!student) {
    return el(`<div class="p-8 text-center text-ink-soft">Select a student first.</div>`);
  }

  const fn = COGNITIVE_FUNCTIONS.find(f => f.id === params.functionId);
  if (!fn) {
    return el(`<div class="p-8 text-center text-ink-soft">Function not found.</div>`);
  }

  const state = store.get().cognitive || {};
  const assessments = state.assessments[student.id] || {};
  const currentScore = assessments[fn.id]?.score || 1;
  const exercises = getExercisesForFunction(fn.id, currentScore);

  const container = el(`<div class="max-w-2xl mx-auto p-4 sm:p-6 space-y-6"></div>`);

  // Header with back button
  container.appendChild(el(`
    <div class="flex items-center gap-3">
      <button id="back-btn" class="w-8 h-8 rounded-lg border border-paper-line flex items-center justify-center hover:bg-paper transition-colors">
        <i data-lucide="arrow-left" class="w-4 h-4"></i>
      </button>
      <div class="flex items-center gap-2.5">
        <div class="w-8 h-8 rounded-lg flex items-center justify-center" style="background:${fn.color}1a">
          <i data-lucide="${fn.icon}" class="w-4 h-4" style="color:${fn.color}"></i>
        </div>
        <div>
          <h1 class="font-display text-lg font-600">${fn.name}</h1>
          <p class="text-xs text-ink-soft">${fn.role} · Current score: ${currentScore}/5</p>
        </div>
      </div>
    </div>
  `));

  // Function description
  container.appendChild(el(`
    <div class="bg-paper-card border border-paper-line rounded-2xl p-4">
      <p class="text-sm text-ink-soft leading-relaxed">${fn.description}</p>
    </div>
  `));

  // Exercise list
  if (exercises.length === 0) {
    container.appendChild(el(`
      <div class="text-center py-8 text-ink-faint">
        <i data-lucide="brain" class="w-8 h-8 mx-auto mb-2"></i>
        <p class="text-sm">No exercises available for this level yet.</p>
      </div>
    `));
  } else {
    const exerciseSection = el(`<div class="space-y-3"></div>`);
    
    exercises.forEach((ex, idx) => {
      const card = el(`
        <div class="bg-paper-card border border-paper-line rounded-2xl p-4 exercise-card" data-exercise-id="${ex.id}">
          <div class="flex items-start justify-between mb-3">
            <div>
              <div class="flex items-center gap-2">
                <span class="text-xs font-600 px-2 py-0.5 rounded-full ${ex.level === 'beginner' ? 'bg-green-100 text-green-700' : ex.level === 'intermediate' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}">${ex.level}</span>
                <span class="text-xs text-ink-faint">${ex.duration} min</span>
              </div>
              <h3 class="font-600 text-sm mt-1">${ex.name}</h3>
            </div>
            <button class="start-btn px-3 py-1.5 rounded-lg bg-brand hover:bg-brand-dark text-white text-xs font-medium transition-colors">
              Start
            </button>
          </div>
          <p class="text-sm text-ink-soft">${ex.description}</p>
          
          <!-- Expanded details (hidden by default) -->
          <div class="exercise-details hidden mt-3 space-y-3 border-t border-paper-line pt-3">
            <div>
              <p class="text-xs font-600 text-ink-soft uppercase tracking-wide mb-1">Materials</p>
              <p class="text-sm">${ex.materials.join(', ')}</p>
            </div>
            <div>
              <p class="text-xs font-600 text-ink-soft uppercase tracking-wide mb-1">Instructions</p>
              <p class="text-sm leading-relaxed">${ex.instructions}</p>
            </div>
            <div>
              <p class="text-xs font-600 text-ink-soft uppercase tracking-wide mb-1">Scoring Guide</p>
              <p class="text-sm leading-relaxed">${ex.scoring}</p>
            </div>
            <div class="flex gap-2">
              <div class="flex-1 bg-blue-50 rounded-xl p-3">
                <p class="text-xs font-600 text-blue-700 mb-0.5">Make it easier</p>
                <p class="text-xs text-blue-600">${ex.easier}</p>
              </div>
              <div class="flex-1 bg-purple-50 rounded-xl p-3">
                <p class="text-xs font-600 text-purple-700 mb-0.5">Make it harder</p>
                <p class="text-xs text-purple-600">${ex.harder}</p>
              </div>
            </div>
            
            <!-- Score input after exercise -->
            <div class="border-t border-paper-line pt-3">
              <p class="text-sm font-500 mb-2">How did it go?</p>
              <div class="flex gap-2 mb-3" id="score-btns-${ex.id}">
                ${[1,2,3,4,5].map(s => `
                  <button class="score-btn flex-1 py-2 rounded-lg border border-paper-line text-sm font-500 hover:bg-brand hover:text-white hover:border-brand transition-colors" data-score="${s}">${s}</button>
                `).join('')}
              </div>
              <textarea id="notes-${ex.id}" placeholder="Notes about how ${student.name} did..." class="w-full px-3 py-2 rounded-lg border border-paper-line bg-paper text-sm focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand" rows="2"></textarea>
              <button class="save-btn mt-2 w-full px-4 py-2 rounded-xl bg-brand text-white font-medium text-sm transition-colors" data-exercise-id="${ex.id}">
                Save & Log
              </button>
            </div>
          </div>
        </div>
      `);

      // Toggle details on card click
      card.querySelector('.start-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        const details = card.querySelector('.exercise-details');
        details.classList.toggle('hidden');
        card.querySelector('.start-btn').textContent = details.classList.contains('hidden') ? 'Start' : 'Hide';
      });

      // Score button selection
      card.querySelectorAll('.score-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          card.querySelectorAll('.score-btn').forEach(b => {
            b.classList.remove('bg-brand', 'text-white', 'border-brand');
          });
          btn.classList.add('bg-brand', 'text-white', 'border-brand');
        });
      });

      // Save button
      card.querySelector('.save-btn').addEventListener('click', () => {
        const selectedScore = card.querySelector('.score-btn.bg-brand');
        if (!selectedScore) {
          toast('Please select a score first', 'error');
          return;
        }
        const score = parseInt(selectedScore.dataset.score);
        const notes = card.querySelector(`#notes-${ex.id}`).value.trim();

        // Save to store
        store.saveExerciseResult(student.id, fn.id, ex.id, score, notes);
        toast('Exercise logged!', 'success');
        
        // Update the function score
        store.updateCognitiveScore(student.id, fn.id, score);
        
        // Navigate back to cognitive dashboard
        setTimeout(() => navigate('cognitive'), 1000);
      });

      exerciseSection.appendChild(card);
    });

    container.appendChild(exerciseSection);
  }

  // Back button handler
  container.querySelector('#back-btn').addEventListener('click', () => {
    navigate('cognitive');
  });

  refreshIcons();
  return container;
}
