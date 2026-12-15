import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  CANONICAL_STATUSES,
  adaptCanonicalProgress,
  getCanonicalStatusMeta,
  isCanonicalItemCompleted,
  isCanonicalItemStudied,
  normalizeCanonicalStatus,
  summarizeCanonicalGroup
} from '../src/services/canonicalProgressAdapter.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function makeMinimalCanonicalDoc(overrides = {}) {
  return {
    schema_version: '1.1.0',
    project: 'sre-dev-roadmap',
    last_updated: '2026-12-12',
    experience_summary: {
      learning_stage: 'Module 2 -> Python DevOps Libraries Integrated Practical Recall Lab',
      practical_implementation: 'Module 1 Completed & HiveBox P2 Completed',
      operational_experience_years: 0
    },
    completion_manifest: {
      modules: {
        'module-01': {
          official_sections: ['sec-1-1', 'sec-1-2'],
          extension_sections: ['ext-1-1'],
          module_quiz: 'quiz-m1',
          module_interview: 'interview-m1',
          practical_labs: ['lab-m1'],
          hivebox_phase: 'hivebox-phase-1'
        },
        'module-02': {
          official_sections: ['sec-2-1', 'sec-2-2', 'sec-2-3'],
          extension_sections: ['ext-2-1'],
          module_quiz: 'quiz-m2',
          module_interview: 'interview-m2',
          practical_labs: ['m2-python-libs-recall'],
          hivebox_phase: 'hivebox-phase-2'
        }
      }
    },
    items: [
      {
        id: 'module-01',
        category: 'module',
        title: 'Module 1',
        track: 'Track A',
        applicable: true,
        status: 'Completed',
        study_stages: null,
        governance_note: null
      },
      {
        id: 'module-02',
        category: 'module',
        title: 'Module 2',
        track: 'Track A',
        applicable: true,
        status: 'In Progress',
        study_stages: null,
        governance_note: null
      },
      {
        id: 'sec-1-1',
        category: 'section',
        title: '1.1 Foreword',
        track: 'Track A',
        applicable: true,
        status: 'Completed',
        study_stages: { studied: true, quiz_completed: true, reviewed: true }
      },
      {
        id: 'sec-1-2',
        category: 'section',
        title: '1.2 SDLC',
        track: 'Track A',
        applicable: true,
        status: 'Reviewed',
        study_stages: { studied: true, quiz_completed: true, reviewed: true }
      },
      {
        id: 'sec-2-1',
        category: 'section',
        title: '2.1 Python',
        track: 'Track A',
        applicable: true,
        status: 'Studied',
        study_stages: { studied: true, quiz_completed: false, reviewed: false },
        subtopic_coverage: { checked: 14, total: 14 },
        assessment_metadata: {
          section_id: 'sec-2-1',
          question_count: 5,
          topic_coverage: { covered: 14, total: 14 },
          score: 3,
          critical_gaps: ['venv isolation'],
          remediation_status: 'pending',
          assessment_date: '2026-12-12'
        }
      },
      {
        id: 'sec-2-2',
        category: 'section',
        title: '2.2 Dev Tools',
        track: 'Track A',
        applicable: true,
        status: 'Quiz Completed',
        study_stages: { studied: true, quiz_completed: true, reviewed: false }
      },
      {
        id: 'sec-2-3',
        category: 'section',
        title: '2.3 Git Basics (Skipped N/A test)',
        track: 'Track A',
        applicable: false,
        status: 'Not Started',
        study_stages: { studied: false, quiz_completed: false, reviewed: false }
      },
      {
        id: 'ext-1-1',
        category: 'extension_section',
        title: 'M1 Extension',
        track: 'Track B',
        applicable: true,
        status: 'Needs Review',
        study_stages: { studied: true, quiz_completed: false, reviewed: false }
      },
      {
        id: 'ext-2-1',
        category: 'extension_section',
        title: 'M2 Extension A',
        track: 'Track B',
        applicable: true,
        status: 'Blocked',
        study_stages: { studied: false, quiz_completed: false, reviewed: false }
      },
      {
        id: 'quiz-m1',
        category: 'quiz',
        title: 'Module 1 Quiz',
        applicable: true,
        status: 'Completed'
      },
      {
        id: 'quiz-m2',
        category: 'quiz',
        title: 'Module 2 Quiz',
        applicable: true,
        status: 'Not Started'
      },
      {
        id: 'interview-m1',
        category: 'interview',
        title: 'Module 1 Interview',
        applicable: true,
        status: 'Completed'
      },
      {
        id: 'interview-m2',
        category: 'interview',
        title: 'Module 2 Interview',
        applicable: true,
        status: 'Not Started'
      },
      {
        id: 'lab-m1',
        category: 'lab',
        title: 'Module 1 Lab',
        applicable: true,
        status: 'Completed'
      },
      {
        id: 'm2-python-libs-coursework',
        category: 'supporting',
        title: 'Python Libs Coursework',
        applicable: true,
        status: 'Completed'
      },
      {
        id: 'm2-python-libs-recall',
        category: 'supporting',
        title: 'Python Libs Recall Lab',
        applicable: true,
        status: 'In Progress'
      },
      {
        id: 'hivebox-phase-1',
        category: 'hivebox',
        title: 'HiveBox Phase 1',
        applicable: true,
        status: 'Completed',
        evidence_urls: ['https://github.com/yossefbelal1/Hivebox'],
        governance_note: {
          status: 'Needs Review',
          note: 'Repository metadata has fork: false; kept separate from learning workflow completion.'
        }
      },
      {
        id: 'hivebox-phase-2',
        category: 'hivebox',
        title: 'HiveBox Phase 2',
        applicable: true,
        status: 'Completed',
        evidence_urls: ['https://github.com/yossefbelal1/Hivebox/pull/6'],
        governance_note: null
      },
      {
        id: 'gate-r0',
        category: 'gate',
        title: 'Gate R0',
        applicable: true,
        status: 'Not Started'
      },
      {
        id: 'capstone-module-7',
        category: 'capstone',
        title: 'Capstone',
        applicable: true,
        status: 'Not Started'
      }
    ],
    history: [{ entry_id: 'h1', item_id: 'hivebox-phase-2', new_status: 'Completed' }],
    ...overrides
  };
}

test('supports all 8 canonical statuses with normalization and metadata', () => {
  assert.equal(CANONICAL_STATUSES.length, 8);
  for (const status of CANONICAL_STATUSES) {
    assert.equal(normalizeCanonicalStatus(status), status);
    assert.equal(normalizeCanonicalStatus(status.toLowerCase()), status);
    const meta = getCanonicalStatusMeta(status);
    assert.equal(meta.status, status);
    assert.ok(meta.labelAr.length > 0);
    assert.ok(meta.labelEn.length > 0);
    assert.ok(meta.badgeClasses.length > 0);
    assert.equal(meta.badgeClasses.includes('border-l-'), false);
  }
  assert.equal(normalizeCanonicalStatus('quiz_completed'), 'Quiz Completed');
  assert.equal(normalizeCanonicalStatus('unknown_value'), 'Not Started');
});

test('adapts canonical progress with applicable=false exclusion, study_stages, subtopic_coverage, and assessment_metadata', () => {
  const adapted = adaptCanonicalProgress({
    ok: true,
    status: 'ok',
    source: 'github_pages',
    cached: false,
    stale: false,
    fetchedAt: '2026-12-13T00:00:00Z',
    data: makeMinimalCanonicalDoc()
  });

  assert.equal(adapted.available, true);
  assert.equal(adapted.readOnly, true);
  assert.equal(adapted.syncMeta.source, 'github_pages');

  // 5 section items total, 1 has applicable=false -> 4 applicable (sec-1-1 Completed, sec-1-2 Reviewed, sec-2-1 Studied, sec-2-2 Quiz Completed)
  assert.equal(adapted.overall.total, 4);
  assert.equal(adapted.overall.inapplicableCount, 1);
  assert.equal(adapted.overall.completed, 2); // Completed + Reviewed
  assert.equal(adapted.overall.strictPct, 50);
  assert.equal(adapted.overall.studied, 4);
  assert.equal(adapted.overall.studiedPct, 100);
  assert.equal(adapted.overall.quizCompleted, 3);

  const sec21 = adapted.sections['sec-2-1'];
  assert.equal(sec21.status, 'Studied');
  assert.deepEqual(sec21.study_stages, {
    studied: true,
    quiz_completed: false,
    reviewed: false
  });
  assert.deepEqual(sec21.subtopic_coverage, { checked: 14, total: 14, pct: 100 });
  assert.equal(sec21.assessment_metadata.score, 3);
  assert.deepEqual(sec21.assessment_metadata.critical_gaps, ['venv isolation']);

  // Module 2 summary excludes sec-2-3 (applicable: false)
  const mod2 = adapted.modulesById['module-2'];
  assert.equal(mod2.status, 'In Progress');
  assert.equal(mod2.sectionSummary.total, 2);
  assert.equal(mod2.sectionSummary.inapplicableCount, 1);
  assert.equal(mod2.subtopicCoverage.checked, 14);
  assert.equal(mod2.subtopicCoverage.total, 14);
  assert.equal(mod2.extensionSummary.blocked, 1);
});

test('preserves independent governance_note on HiveBox Phase 1 without forkVerified override', () => {
  const adapted = adaptCanonicalProgress(makeMinimalCanonicalDoc());
  const hb1 = adapted.hivebox.phasesById['hb-1'];
  assert.equal(hb1.status, 'Completed');
  assert.equal(hb1.kanbanColumn, 'done');
  assert.equal(hb1.governance_note.status, 'Needs Review');
  assert.match(hb1.governance_note.note, /fork: false/i);

  const hb2 = adapted.hivebox.phasesById['hb-2'];
  assert.equal(hb2.status, 'Completed');
  assert.equal(hb2.governance_note, null);
});

test('respects explicit top-level overall and sections when supplied in canonical payload', () => {
  const doc = makeMinimalCanonicalDoc({
    overall: { strictPct: 42, studiedPct: 77, customLabel: 'override-ok' },
    sections: { 'sec-1-1': { id: 'sec-1-1', status: 'Completed', custom: true } }
  });
  const adapted = adaptCanonicalProgress(doc);
  assert.equal(adapted.overall.strictPct, 42);
  assert.equal(adapted.overall.studiedPct, 77);
  assert.equal(adapted.overall.customLabel, 'override-ok');
  assert.equal(adapted.sections['sec-1-1'].custom, true);
});

test('derives currentFocus dynamically from canonical state instead of hardcoded module-2', () => {
  const doc = makeMinimalCanonicalDoc({
    items: [
      { id: 'module-01', category: 'module', title: 'M1', status: 'Completed', applicable: true },
      { id: 'module-02', category: 'module', title: 'M2', status: 'Completed', applicable: true },
      { id: 'module-03', category: 'module', title: 'M3', status: 'In Progress', applicable: true },
      { id: 'sec-3-1', category: 'section', title: '3.1', status: 'In Progress', applicable: true }
    ]
  });
  const adapted = adaptCanonicalProgress(doc);
  assert.equal(adapted.currentFocus.currentModuleId, 'module-3');
  assert.equal(adapted.currentFocus.currentTopicId, 'm3-1');
});

test('handles unavailable canonical payload gracefully', () => {
  const adapted = adaptCanonicalProgress({
    ok: false,
    status: 'unavailable',
    error: 'Upstream timeout',
    data: null
  });
  assert.equal(adapted.available, false);
  assert.equal(adapted.syncMeta.status, 'unavailable');
  assert.equal(adapted.syncMeta.error, 'Upstream timeout');
  assert.equal(adapted.overall.total, 0);
  assert.deepEqual(adapted.modules, []);
});

test('isCanonicalItemCompleted and isCanonicalItemStudied handle section vs non-section rules', () => {
  assert.equal(isCanonicalItemCompleted({ category: 'section', status: 'Reviewed' }), true);
  assert.equal(isCanonicalItemCompleted({ category: 'section', status: 'Quiz Completed' }), false);
  assert.equal(isCanonicalItemCompleted({ category: 'hivebox', status: 'Completed' }), true);
  assert.equal(
    isCanonicalItemStudied({
      category: 'section',
      status: 'Needs Review',
      study_stages: { studied: true, quiz_completed: false, reviewed: false }
    }),
    true
  );
  const group = summarizeCanonicalGroup([
    { category: 'section', status: 'Completed', applicable: true },
    { category: 'section', status: 'Not Started', applicable: false }
  ]);
  assert.equal(group.total, 1);
  assert.equal(group.strictPct, 100);
});

test('parses real canonical progress.json reference snapshot if available in sibling repo', () => {
  const refPath = path.resolve(__dirname, '../../devopsroadmap-clone/static/data/progress.json');
  if (!fs.existsSync(refPath)) return;
  const raw = JSON.parse(fs.readFileSync(refPath, 'utf8'));
  const adapted = adaptCanonicalProgress(raw);
  assert.equal(adapted.available, true);
  assert.equal(adapted.overall.total, 51);
  assert.equal(adapted.modules.length, 7);
  assert.equal(adapted.modulesById['module-1'].status, 'Completed');
  assert.equal(adapted.modulesById['module-2'].status, 'In Progress');
  assert.equal(adapted.hivebox.phasesById['hb-1'].status, 'Completed');
  assert.equal(adapted.hivebox.phasesById['hb-1'].governance_note?.status, 'Needs Review');
  assert.equal(adapted.hivebox.phasesById['hb-2'].status, 'Completed');
  assert.equal(adapted.quizzes.byModuleId['module-1'].status, 'Completed');
  assert.equal(adapted.quizzes.byModuleId['module-2'].status, 'Not Started');
  assert.equal(adapted.modulesById['module-2'].officialPracticalLabs.length, 0);
  assert.ok(adapted.modulesById['module-2'].extensionLabs.some((l) => l.id === 'm2-python-libs-recall'));
});

test('separates official_practical_labs from extension_labs when completion_manifest uses Track A/B split', () => {
  const doc = makeMinimalCanonicalDoc({
    items: [
      { id: 'module-02', category: 'module', title: 'M2', track: 'Track A: Original Roadmap', status: 'In Progress', applicable: true },
      { id: 'sec-2-1', category: 'section', title: '2.1', track: 'Track A: Original Roadmap', status: 'Reviewed', applicable: true },
      { id: 'quiz-m2', category: 'quiz', title: 'Quiz M2', track: 'Track A: Original Roadmap', status: 'Completed', applicable: true },
      { id: 'interview-m2', category: 'interview', title: 'Interview M2', track: 'Track A: Original Roadmap', status: 'Completed', applicable: true },
      { id: 'hivebox-phase-2', category: 'hivebox', title: 'HB2', track: 'Track A: Original Roadmap', status: 'Completed', applicable: true },
      { id: 'm2-python-libs-recall', category: 'supporting', title: 'Python Libs Lab', track: 'Track B: SRE Dev Extension', status: 'Completed', applicable: true },
      { id: 'm2-bash-healthcheck-lab', category: 'supporting', title: 'Bash Lab', track: 'Track B: Required SRE Dev Practice', status: 'Not Started', applicable: true }
    ],
    completion_manifest: {
      modules: {
        'module-02': {
          official_sections: ['sec-2-1'],
          extension_sections: [],
          official_practical_labs: [],
          extension_labs: ['m2-python-libs-recall', 'm2-bash-healthcheck-lab'],
          module_quiz: 'quiz-m2',
          module_interview: 'interview-m2',
          hivebox_phase: 'hivebox-phase-2'
        }
      }
    }
  });
  const adapted = adaptCanonicalProgress(doc);
  const mod2 = adapted.modulesById['module-2'];
  assert.equal(mod2.officialPracticalLabs.length, 0);
  assert.equal(mod2.extensionLabs.length, 2);
  assert.equal(mod2.allGatesCompleted, true);
});
