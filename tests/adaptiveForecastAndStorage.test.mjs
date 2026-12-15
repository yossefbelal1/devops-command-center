import test from 'node:test';
import assert from 'node:assert/strict';

import { adaptCanonicalProgress } from '../src/services/canonicalProgressAdapter.js';
import {
  computeAdaptiveForecast,
  computeHiveboxRemainingForecast,
  formatMonthRange,
  getCategoryLabel,
  getDifficultyLabel
} from '../src/services/adaptiveForecast.js';
import {
  isFreshDefaultState,
  normalizeAppState,
  normalizeLanguage
} from '../src/services/storage.js';
import { ROADMAP_MODULES } from '../src/data/roadmapData.js';
import { HIVEBOX_DATA } from '../src/data/hiveboxData.js';

test('computeAdaptiveForecast deducts canonical completion without overwriting local velocity', () => {
  const canonical = adaptCanonicalProgress({
    schema_version: '1.1.0',
    last_updated: '2026-12-13',
    items: [
      // M1 fully completed
      ...['sec-1-1', 'sec-1-2', 'sec-1-3', 'sec-1-4', 'sec-1-5', 'sec-1-6', 'sec-1-7'].map((id) => ({
        id,
        category: 'section',
        status: 'Completed',
        applicable: true
      })),
      { id: 'quiz-m1', category: 'quiz', status: 'Completed', applicable: true },
      { id: 'interview-m1', category: 'interview', status: 'Completed', applicable: true },
      { id: 'hivebox-phase-1', category: 'hivebox', status: 'Completed', applicable: true },
      { id: 'lab-m1', category: 'lab', status: 'Completed', applicable: true },
      { id: 'module-01', category: 'module', status: 'Completed', applicable: true }
    ]
  });

  const localState = {
    targetWeeklyHours: 10,
    studySessions: [
      {
        id: 's1',
        category: 'lab',
        difficulty: 'intermediate',
        estimatedMinutes: 60,
        actualActiveMinutes: 60,
        completedAt: new Date().toISOString()
      }
    ]
  };

  const forecast = computeAdaptiveForecast({
    modules: ROADMAP_MODULES,
    progress: localState,
    canonical,
    targetWeeklyHours: 10,
    studySessions: localState.studySessions
  });

  const m1Breakdown = forecast.moduleBreakdown.find((m) => m.id === 'module-1');
  const m2Breakdown = forecast.moduleBreakdown.find((m) => m.id === 'module-2');
  assert.equal(m1Breakdown.remainingHours, 0);
  assert.ok(m2Breakdown.remainingHours > 0);
  assert.equal(forecast.observationCount, 1);
  assert.ok(typeof forecast.expectedMonthRangeLabelEn === 'string' && forecast.expectedMonthRangeLabelEn.length > 0);
  assert.equal(getCategoryLabel('lab', 'en'), 'Hands-on Lab');
  assert.equal(getDifficultyLabel('advanced', 'en'), 'Advanced');
  assert.ok(formatMonthRange('2027-01-15', '2027-03-15', 'en').includes('2027'));
});

test('computeHiveboxRemainingForecast reflects canonical HiveBox phase completion', () => {
  const canonical = adaptCanonicalProgress({
    items: [
      {
        id: 'hivebox-phase-1',
        category: 'hivebox',
        status: 'Completed',
        applicable: true,
        governance_note: { status: 'Needs Review', note: 'fork: false' }
      },
      { id: 'hivebox-phase-2', category: 'hivebox', status: 'Completed', applicable: true }
    ]
  });

  const hbForecast = computeHiveboxRemainingForecast({
    phases: HIVEBOX_DATA.phases,
    canonical,
    weeklyHours: 7.5
  });

  assert.ok(hbForecast.completedHours > 0);
  assert.ok(hbForecast.remainingHours < hbForecast.totalHours);
  assert.ok(typeof hbForecast.expectedMonthLabelEn === 'string' && hbForecast.expectedMonthLabelEn.length > 0);
});

test('normalizeAppState strips stale forkVerified and preserves local-only fields', () => {
  const normalized = normalizeAppState({
    language: 'en',
    targetWeeklyHours: 12,
    activeTimer: { topicId: 'm2-5', isRunning: false },
    topicNotes: { 'm2-5': 'Review subprocess' },
    studySessions: [{ id: 'sess-1', actualActiveMinutes: 50, category: 'lab', difficulty: 'medium' }],
    hivebox: { forkVerified: true, 'hb1-1': true },
    quizzes: { 'module-1': { q1: { solved: true, selected: 0 } } }
  });

  assert.equal('forkVerified' in normalized.hivebox, false);
  assert.equal(normalized.language, 'en');
  assert.equal(normalized.targetWeeklyHours, 12);
  assert.equal(normalized.activeTimer.topicId, 'm2-5');
  assert.equal(normalized.topicNotes['m2-5'], 'Review subprocess');
  assert.equal(normalized.studySessions.length, 1);
  assert.equal(normalized.quizzes['module-1'].q1.solved, true);
});

test('normalizeLanguage and default state handle bilingual AR/EN preferences safely', () => {
  assert.equal(normalizeLanguage('en'), 'en');
  assert.equal(normalizeLanguage('EN'), 'en');
  assert.equal(normalizeLanguage('ar'), 'ar');
  assert.equal(normalizeLanguage('fr'), 'ar');
  assert.equal(normalizeLanguage(undefined), 'ar');

  const defaultNormalized = normalizeAppState({});
  assert.equal(defaultNormalized.language, 'ar');
  assert.equal(isFreshDefaultState(defaultNormalized), true);

  const enNormalized = normalizeAppState({ language: 'en' });
  assert.equal(enNormalized.language, 'en');
  assert.equal(isFreshDefaultState(enNormalized), false);
});
