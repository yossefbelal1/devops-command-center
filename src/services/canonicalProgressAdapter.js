// ==============================================================================
// CANONICAL PROGRESS ADAPTER (READ-ONLY SOURCE OF TRUTH FROM PROGRESS.JSON)
// Maps the 8-state canonical progress schema from sre-dev-roadmap into UI models
// without letting local state overwrite official roadmap/HiveBox/quiz progress.
// ==============================================================================

export const CANONICAL_PIPELINE_URL = 'https://github.com/yossefbelal1/sre-dev-roadmap';
export const CANONICAL_PROGRESS_DOCS_URL =
  'https://yossefbelal1.github.io/sre-dev-roadmap/sre-dev/progress-evidence';

export const CANONICAL_STATUSES = [
  'Not Started',
  'In Progress',
  'Studied',
  'Quiz Completed',
  'Reviewed',
  'Needs Review',
  'Completed',
  'Blocked'
];

const STATUS_LOOKUP = new Map(CANONICAL_STATUSES.map((s) => [s.toLowerCase(), s]));

export const CANONICAL_STATUS_META = {
  'Not Started': {
    status: 'Not Started',
    labelAr: 'لم يبدأ',
    labelEn: 'Not Started',
    badgeClasses: 'bg-slate-100 border border-slate-200 text-slate-700 font-semibold',
    executionStatus: 'not_started',
    isComplete: false,
    isStudied: false,
    isBlocked: false,
    needsReview: false
  },
  'In Progress': {
    status: 'In Progress',
    labelAr: 'قيد التنفيذ',
    labelEn: 'In Progress',
    badgeClasses: 'bg-blue-500/10 border-s-4 border-blue-500 text-blue-900 font-bold',
    executionStatus: 'in_progress',
    isComplete: false,
    isStudied: false,
    isBlocked: false,
    needsReview: false
  },
  Studied: {
    status: 'Studied',
    labelAr: 'تمت الدراسة',
    labelEn: 'Studied',
    badgeClasses: 'bg-sky-50 border border-sky-300 text-sky-900 font-bold',
    executionStatus: 'in_progress',
    isComplete: false,
    isStudied: true,
    isBlocked: false,
    needsReview: false
  },
  'Quiz Completed': {
    status: 'Quiz Completed',
    labelAr: 'اكتمل الاختبار',
    labelEn: 'Quiz Completed',
    badgeClasses: 'bg-indigo-50 border border-indigo-300 text-indigo-900 font-bold',
    executionStatus: 'in_progress',
    isComplete: false,
    isStudied: true,
    isBlocked: false,
    needsReview: false
  },
  Reviewed: {
    status: 'Reviewed',
    labelAr: 'تمت المراجعة',
    labelEn: 'Reviewed',
    badgeClasses: 'bg-teal-500/10 border-s-4 border-teal-500 text-teal-900 font-bold',
    executionStatus: 'completed',
    isComplete: true,
    isStudied: true,
    isBlocked: false,
    needsReview: false
  },
  'Needs Review': {
    status: 'Needs Review',
    labelAr: 'يحتاج مراجعة',
    labelEn: 'Needs Review',
    badgeClasses: 'bg-amber-50 border border-amber-300 text-amber-900 font-bold',
    executionStatus: 'in_progress',
    isComplete: false,
    isStudied: false,
    isBlocked: false,
    needsReview: true
  },
  Completed: {
    status: 'Completed',
    labelAr: '✅ مكتمل',
    labelEn: 'Completed',
    badgeClasses: 'bg-emerald-500/10 border-s-4 border-emerald-500 text-emerald-900 font-bold',
    executionStatus: 'completed',
    isComplete: true,
    isStudied: true,
    isBlocked: false,
    needsReview: false
  },
  Blocked: {
    status: 'Blocked',
    labelAr: 'محجوب / متوقف',
    labelEn: 'Blocked',
    badgeClasses: 'bg-rose-50 border border-rose-300 text-rose-900 font-bold',
    executionStatus: 'in_progress',
    isComplete: false,
    isStudied: false,
    isBlocked: true,
    needsReview: false
  }
};

export const UI_TOPIC_TO_CANONICAL_IDS = {
  'm1-1': ['sec-1-1', 'sec-1-2', 'sec-1-3', 'sec-1-4', 'sec-1-5', 'sec-1-6', 'sec-1-7'],
  'm1-2': ['quiz-m1', 'interview-m1'],
  'm1-3': ['hivebox-phase-1', 'lab-m1'],
  'm2-1': ['sec-2-4', 'sec-2-5', 'm2-linux-tools-rca'],
  'm2-2': ['sec-2-3'],
  'm2-3': ['sec-2-7', 'sec-2-8'],
  'm2-4': ['sec-2-1', 'sec-2-2'],
  'm2-5': ['m2-python-libs-coursework', 'm2-python-libs-recall', 'm2-api-security-inspector'],
  'm2-6': ['sec-2-6', 'm2-bash-healthcheck-lab'],
  'm2-7': ['hivebox-phase-2', 'quiz-m2', 'interview-m2'],
  'm3-1': ['sec-3-1', 'sec-3-2'],
  'm3-2': ['sec-3-3', 'sec-3-4'],
  'm3-3': ['sec-3-5'],
  'm3-4': ['sec-3-6', 'sec-3-7', 'sec-3-8', 'lab-m3'],
  'm3-5': ['hivebox-phase-3', 'quiz-m3', 'interview-m3'],
  'm4-1': ['sec-4-1', 'sec-4-2', 'sec-4-3'],
  'm4-2': ['sec-4-5', 'lab-m4'],
  'm4-3': ['sec-4-6'],
  'm4-4': ['sec-4-8'],
  'm4-5': ['sec-4-4', 'sec-4-7'],
  'm4-6': ['hivebox-phase-4', 'quiz-m4', 'interview-m4'],
  'm5-1': ['sec-5-1', 'sec-5-2'],
  'm5-2': ['sec-5-6'],
  'm5-3': ['sec-5-4', 'sec-5-5', 'sec-5-7', 'lab-m5'],
  'm5-4': ['sec-5-3', 'sec-5-8', 'hivebox-phase-5', 'quiz-m5', 'interview-m5'],
  'm6-1': ['sec-6-1', 'sec-6-2', 'sec-6-3', 'lab-m6'],
  'm6-2': ['sec-6-4', 'sec-6-5'],
  'm6-3': ['sec-6-6', 'sec-6-7', 'sec-6-8'],
  'm6-4': ['hivebox-phase-6', 'quiz-m6', 'interview-m6'],
  'm7-1': ['sec-7-1', 'sec-7-2', 'sec-7-3', 'sec-7-4', 'capstone-module-7'],
  'm7-2': ['hivebox-phase-7'],
  'm7-3': ['gate-r5'],
  'm7-4': ['interview-m7']
};

function isPlainObject(val) {
  return Boolean(val) && typeof val === 'object' && !Array.isArray(val);
}

export function normalizeCanonicalStatus(rawStatus) {
  if (typeof rawStatus !== 'string') return 'Not Started';
  const cleaned = rawStatus.trim();
  if (!cleaned) return 'Not Started';
  const exact = STATUS_LOOKUP.get(cleaned.toLowerCase());
  if (exact) return exact;
  const snake = cleaned.toLowerCase().replace(/[_-]+/g, ' ');
  return STATUS_LOOKUP.get(snake) || 'Not Started';
}

export function getCanonicalStatusMeta(rawStatus) {
  const status = normalizeCanonicalStatus(rawStatus);
  return CANONICAL_STATUS_META[status] || CANONICAL_STATUS_META['Not Started'];
}

export function isCanonicalItemCompleted(item) {
  if (!item) return false;
  const status = normalizeCanonicalStatus(item.status);
  if (item.category === 'section' || item.category === 'extension_section') {
    return status === 'Reviewed' || status === 'Completed';
  }
  return status === 'Completed';
}

export function isCanonicalItemStudied(item) {
  if (!item) return false;
  if (isPlainObject(item.study_stages) && typeof item.study_stages.studied === 'boolean') {
    return item.study_stages.studied;
  }
  const status = normalizeCanonicalStatus(item.status);
  return (
    status === 'Studied' ||
    status === 'Quiz Completed' ||
    status === 'Reviewed' ||
    status === 'Completed'
  );
}

export function canonicalStatusToKanbanColumn(rawStatus) {
  const status = normalizeCanonicalStatus(rawStatus);
  if (status === 'Completed' || status === 'Reviewed') return 'done';
  if (
    status === 'In Progress' ||
    status === 'Studied' ||
    status === 'Quiz Completed' ||
    status === 'Needs Review' ||
    status === 'Blocked'
  ) {
    return 'in_progress';
  }
  return 'todo';
}

function normalizeStudyStages(raw) {
  if (!isPlainObject(raw)) return null;
  return {
    studied: Boolean(raw.studied),
    quiz_completed: Boolean(raw.quiz_completed),
    reviewed: Boolean(raw.reviewed)
  };
}

function normalizeSubtopicCoverage(raw) {
  if (!isPlainObject(raw)) return null;
  const total = Math.max(0, Number(raw.total) || 0);
  const checked = Math.max(0, Math.min(total || Infinity, Number(raw.checked) || 0));
  const pct = total > 0 ? Math.round((checked / total) * 100) : 0;
  return { checked, total, pct };
}

function normalizeAssessmentMetadata(raw) {
  if (!isPlainObject(raw)) return null;
  let topicCoverage = null;
  if (isPlainObject(raw.topic_coverage)) {
    const total = Math.max(0, Number(raw.topic_coverage.total) || 0);
    const covered = Math.max(0, Number(raw.topic_coverage.covered) || 0);
    topicCoverage = { covered, total };
  } else if (typeof raw.topic_coverage === 'number') {
    topicCoverage = raw.topic_coverage;
  }
  return {
    section_id: raw.section_id || null,
    question_count: Number(raw.question_count) || 0,
    topic_coverage: topicCoverage,
    score: raw.score !== undefined && raw.score !== null ? Number(raw.score) : null,
    critical_gaps: Array.isArray(raw.critical_gaps) ? [...raw.critical_gaps] : [],
    remediation_status: raw.remediation_status || null,
    assessment_date: raw.assessment_date || null
  };
}

function normalizeGovernanceNote(raw) {
  if (!isPlainObject(raw)) return null;
  return {
    status: normalizeCanonicalStatus(raw.status),
    statusMeta: getCanonicalStatusMeta(raw.status),
    note: typeof raw.note === 'string' ? raw.note : ''
  };
}

export function normalizeCanonicalItem(raw = {}) {
  const status = normalizeCanonicalStatus(raw.status);
  const statusMeta = getCanonicalStatusMeta(status);
  return {
    id: String(raw.id || ''),
    category: String(raw.category || 'section'),
    title: String(raw.title || raw.id || ''),
    track: String(raw.track || ''),
    experience_scope: String(raw.experience_scope || 'learning'),
    applicable: raw.applicable !== false,
    status,
    statusMeta,
    study_stages: normalizeStudyStages(raw.study_stages),
    subtopic_coverage: normalizeSubtopicCoverage(raw.subtopic_coverage),
    assessment_metadata: normalizeAssessmentMetadata(raw.assessment_metadata),
    evidence_urls: Array.isArray(raw.evidence_urls) ? raw.evidence_urls.filter(Boolean) : [],
    governance_note: normalizeGovernanceNote(raw.governance_note),
    completion_date: raw.completion_date || null,
    notes: typeof raw.notes === 'string' ? raw.notes : '',
    last_updated: raw.last_updated || null
  };
}

export function summarizeCanonicalGroup(items = []) {
  const inapplicableCount = items.filter((i) => i.applicable === false).length;
  const applicable = items.filter((i) => i.applicable !== false);
  const total = applicable.length;

  if (total === 0) {
    return {
      total: 0,
      inapplicableCount,
      completed: 0,
      studied: 0,
      quizCompleted: 0,
      reviewed: 0,
      inProgress: 0,
      needsReview: 0,
      blocked: 0,
      notStarted: 0,
      strictPct: 0,
      studiedPct: 0
    };
  }

  const completed = applicable.filter((i) => isCanonicalItemCompleted(i)).length;
  const studied = applicable.filter((i) => isCanonicalItemStudied(i)).length;
  const quizCompleted = applicable.filter(
    (i) =>
      i.study_stages?.quiz_completed ||
      i.status === 'Quiz Completed' ||
      ((i.category === 'section' || i.category === 'extension_section') &&
        isCanonicalItemCompleted(i))
  ).length;
  const reviewed = applicable.filter(
    (i) =>
      i.study_stages?.reviewed ||
      ((i.category === 'section' || i.category === 'extension_section') &&
        isCanonicalItemCompleted(i))
  ).length;
  const inProgress = applicable.filter((i) => i.status === 'In Progress').length;
  const needsReview = applicable.filter((i) => i.status === 'Needs Review').length;
  const blocked = applicable.filter((i) => i.status === 'Blocked').length;
  const notStarted = applicable.filter((i) => i.status === 'Not Started').length;

  return {
    total,
    inapplicableCount,
    completed,
    studied,
    quizCompleted,
    reviewed,
    inProgress,
    needsReview,
    blocked,
    notStarted,
    strictPct: Math.round((completed / total) * 100),
    studiedPct: Math.round((studied / total) * 100)
  };
}

function parseModuleNumFromId(id = '') {
  const m = String(id).match(/(?:module-0?|m|sec-|ext-|hivebox-phase-)(\d+)/i);
  return m ? Number(m[1]) : null;
}

function aggregateItemsStatus(items = []) {
  const applicable = items.filter((i) => i && i.applicable !== false);
  if (applicable.length === 0) {
    const anyInapplicable = items.length > 0;
    return {
      applicable: !anyInapplicable,
      status: 'Not Started',
      statusMeta: getCanonicalStatusMeta('Not Started'),
      completionRatio: 0,
      completedCount: 0,
      totalCount: 0
    };
  }

  const completedCount = applicable.filter((i) => isCanonicalItemCompleted(i)).length;
  const totalCount = applicable.length;
  const completionRatio = completedCount / totalCount;

  let status = 'Not Started';
  if (completedCount === totalCount) {
    status = 'Completed';
  } else if (applicable.some((i) => i.status === 'Blocked')) {
    status = 'Blocked';
  } else if (applicable.some((i) => i.status === 'Needs Review')) {
    status = 'Needs Review';
  } else if (applicable.some((i) => i.status === 'In Progress') || completedCount > 0) {
    status = 'In Progress';
  } else if (applicable.some((i) => i.status === 'Quiz Completed')) {
    status = 'Quiz Completed';
  } else if (applicable.some((i) => i.status === 'Studied')) {
    status = 'Studied';
  }

  return {
    applicable: true,
    status,
    statusMeta: getCanonicalStatusMeta(status),
    completionRatio,
    completedCount,
    totalCount
  };
}

function extractCanonicalPayload(rawInput) {
  if (!isPlainObject(rawInput)) {
    return {
      envelope: {
        ok: false,
        status: 'unavailable',
        source: null,
        cached: false,
        stale: false,
        fetchedAt: null,
        error: 'Canonical progress payload missing'
      },
      doc: null
    };
  }

  // Wrapper from GET /api/canonical-progress
  if ('ok' in rawInput && 'data' in rawInput) {
    return {
      envelope: {
        ok: Boolean(rawInput.ok),
        status: rawInput.status || (rawInput.ok ? 'ok' : 'unavailable'),
        source: rawInput.source || null,
        upstreamUrl: rawInput.upstreamUrl || null,
        cached: Boolean(rawInput.cached),
        stale: Boolean(rawInput.stale),
        cacheAgeSec: rawInput.cacheAgeSec ?? null,
        fetchedAt: rawInput.fetchedAt || null,
        error: rawInput.error || null,
        errors: Array.isArray(rawInput.errors) ? rawInput.errors : []
      },
      doc: isPlainObject(rawInput.data) ? rawInput.data : null
    };
  }

  // Direct progress.json document
  return {
    envelope: {
      ok: Array.isArray(rawInput.items),
      status: Array.isArray(rawInput.items) ? 'ok' : 'unavailable',
      source: 'direct',
      upstreamUrl: null,
      cached: false,
      stale: false,
      cacheAgeSec: null,
      fetchedAt: rawInput.last_updated || null,
      error: Array.isArray(rawInput.items) ? null : 'Invalid progress.json format',
      errors: []
    },
    doc: rawInput
  };
}

function buildModuleBreakdown(moduleNum, itemsById, allItems, manifestModules) {
  const canonicalId = `module-0${moduleNum}`;
  const uiId = `module-${moduleNum}`;
  const moduleItem = itemsById.get(canonicalId) || itemsById.get(uiId) || null;
  const spec = manifestModules?.[canonicalId] || manifestModules?.[uiId] || null;

  const sections = spec?.official_sections
    ? spec.official_sections.map((id) => itemsById.get(id)).filter(Boolean)
    : allItems.filter(
        (i) => i.category === 'section' && i.id.startsWith(`sec-${moduleNum}-`)
      );

  const extensionSections = spec?.extension_sections
    ? spec.extension_sections.map((id) => itemsById.get(id)).filter(Boolean)
    : allItems.filter(
        (i) => i.category === 'extension_section' && i.id.startsWith(`ext-${moduleNum}-`)
      );

  const quizItem = spec?.module_quiz
    ? itemsById.get(spec.module_quiz) || null
    : moduleNum <= 6
    ? itemsById.get(`quiz-m${moduleNum}`) || null
    : null;

  const interviewItem = spec?.module_interview
    ? itemsById.get(spec.module_interview) || null
    : itemsById.get(`interview-m${moduleNum}`) || null;

  const officialPracticalLabs = Array.isArray(spec?.official_practical_labs)
    ? spec.official_practical_labs.map((id) => itemsById.get(id)).filter(Boolean)
    : Array.isArray(spec?.practical_labs)
    ? spec.practical_labs
        .map((id) => itemsById.get(id))
        .filter((it) => Boolean(it) && it.track === 'Track A: Original Roadmap')
    : [];

  const extensionLabs = Array.isArray(spec?.extension_labs)
    ? spec.extension_labs.map((id) => itemsById.get(id)).filter(Boolean)
    : Array.isArray(spec?.practical_labs)
    ? spec.practical_labs
        .map((id) => itemsById.get(id))
        .filter((it) => Boolean(it) && it.track !== 'Track A: Original Roadmap')
    : allItems.filter(
        (i) =>
          (i.category === 'lab' || i.category === 'supporting') &&
          i.track !== 'Track A: Original Roadmap' &&
          (i.id === `lab-m${moduleNum}` || i.id.startsWith(`m${moduleNum}-`))
      );

  const hiveboxItem = spec?.hivebox_phase
    ? itemsById.get(spec.hivebox_phase) || null
    : itemsById.get(`hivebox-phase-${moduleNum}`) || null;

  const sectionSummary = summarizeCanonicalGroup(sections);
  const extensionSummary = summarizeCanonicalGroup(extensionSections);

  const subtopicTotals = sections.reduce(
    (acc, sec) => {
      if (sec.applicable !== false && sec.subtopic_coverage) {
        acc.checked += sec.subtopic_coverage.checked;
        acc.total += sec.subtopic_coverage.total;
      }
      return acc;
    },
    { checked: 0, total: 0 }
  );

  const subtopicCoverage = {
    checked: subtopicTotals.checked,
    total: subtopicTotals.total,
    pct:
      subtopicTotals.total > 0
        ? Math.round((subtopicTotals.checked / subtopicTotals.total) * 100)
        : 0
  };

  const sectionsDone =
    sections.length > 0 && sections.every((s) => !s.applicable || isCanonicalItemCompleted(s));
  const quizDone = !quizItem || !quizItem.applicable || isCanonicalItemCompleted(quizItem);
  const interviewDone =
    !interviewItem || !interviewItem.applicable || isCanonicalItemCompleted(interviewItem);
  const labsDone = officialPracticalLabs.every((l) => !l.applicable || isCanonicalItemCompleted(l));
  const hiveboxDone =
    !hiveboxItem || !hiveboxItem.applicable || isCanonicalItemCompleted(hiveboxItem);

  const status = moduleItem?.status || (sectionsDone && quizDone && interviewDone && hiveboxDone ? 'Completed' : 'Not Started');

  return {
    moduleNum,
    canonicalId,
    uiId,
    route: `/roadmap?module=${uiId}`,
    moduleItem,
    status,
    statusMeta: getCanonicalStatusMeta(status),
    sections,
    sectionSummary,
    subtopicCoverage,
    extensionSections,
    extensionSummary,
    quizItem,
    interviewItem,
    officialPracticalLabs,
    extensionLabs,
    practicalLabs: officialPracticalLabs,
    hiveboxItem,
    governanceNote: hiveboxItem?.governance_note || moduleItem?.governance_note || null,
    allGatesCompleted: sectionsDone && quizDone && interviewDone && labsDone && hiveboxDone
  };
}

export function adaptCanonicalProgress(rawInput) {
  const { envelope, doc } = extractCanonicalPayload(rawInput);

  if (!doc || !Array.isArray(doc.items)) {
    return {
      available: false,
      readOnly: true,
      syncMeta: envelope,
      schemaVersion: null,
      project: 'sre-dev-roadmap',
      lastUpdated: null,
      privacyPolicy: null,
      experienceSummary: null,
      items: [],
      itemsById: {},
      byCategory: {},
      overall: summarizeCanonicalGroup([]),
      sections: {},
      sectionsList: [],
      modules: [],
      modulesById: {},
      hivebox: {
        phases: [],
        phasesById: {},
        capstone: null,
        summary: summarizeCanonicalGroup([])
      },
      quizzes: { items: [], byModuleId: {}, summary: summarizeCanonicalGroup([]) },
      interviews: { items: [], byModuleId: {}, summary: summarizeCanonicalGroup([]) },
      supporting: { items: [], summary: summarizeCanonicalGroup([]) },
      extensions: { items: [], summary: summarizeCanonicalGroup([]) },
      gates: { items: [], summary: summarizeCanonicalGroup([]) },
      topicStatusMap: {},
      history: [],
      currentFocus: {
        currentModuleId: null,
        currentTopicId: null,
        learningStage: null,
        practicalImplementation: null,
        activeItems: []
      }
    };
  }

  const normalizedItems = doc.items.map(normalizeCanonicalItem);
  const itemsByIdMap = new Map();
  const itemsById = {};
  const byCategory = {};

  for (const item of normalizedItems) {
    if (!item.id) continue;
    itemsByIdMap.set(item.id, item);
    itemsById[item.id] = item;
    if (!byCategory[item.category]) byCategory[item.category] = [];
    byCategory[item.category].push(item);
  }

  const manifestModules = doc.completion_manifest?.modules || {};
  const modules = [1, 2, 3, 4, 5, 6, 7].map((num) =>
    buildModuleBreakdown(num, itemsByIdMap, normalizedItems, manifestModules)
  );
  const modulesById = {};
  for (const mod of modules) {
    modulesById[mod.canonicalId] = mod;
    modulesById[mod.uiId] = mod;
  }

  const allOfficialSections = normalizedItems.filter((i) => i.category === 'section');
  const computedOverall = summarizeCanonicalGroup(allOfficialSections);
  const overall = isPlainObject(doc.overall)
    ? { ...computedOverall, ...doc.overall }
    : computedOverall;

  const sectionsList = allOfficialSections.map((sec) => ({
    ...sec,
    moduleNum: parseModuleNumFromId(sec.id)
  }));
  const sectionsById = Object.fromEntries(sectionsList.map((s) => [s.id, s]));
  const sections = isPlainObject(doc.sections)
    ? { ...sectionsById, ...doc.sections }
    : sectionsById;

  const hiveboxItems = normalizedItems.filter((i) => i.category === 'hivebox');
  const hiveboxPhases = [1, 2, 3, 4, 5, 6, 7]
    .map((num) => {
      const item = itemsByIdMap.get(`hivebox-phase-${num}`);
      if (!item) return null;
      return {
        ...item,
        uiId: `hb-${num}`,
        phase: num,
        kanbanColumn: canonicalStatusToKanbanColumn(item.status)
      };
    })
    .filter(Boolean);
  const hiveboxPhasesById = {};
  for (const p of hiveboxPhases) {
    hiveboxPhasesById[p.id] = p;
    hiveboxPhasesById[p.uiId] = p;
  }
  const capstoneItem = itemsByIdMap.get('capstone-module-7') || null;

  const quizItems = normalizedItems.filter((i) => i.category === 'quiz');
  const quizzesByModuleId = {};
  for (const q of quizItems) {
    const num = parseModuleNumFromId(q.id);
    if (num) quizzesByModuleId[`module-${num}`] = q;
  }

  const interviewItems = normalizedItems.filter((i) => i.category === 'interview');
  const interviewsByModuleId = {};
  for (const iv of interviewItems) {
    const num = parseModuleNumFromId(iv.id);
    if (num) interviewsByModuleId[`module-${num}`] = iv;
  }

  const supportingItems = normalizedItems.filter(
    (i) => i.category === 'supporting' || i.category === 'lab'
  );
  const extensionItems = normalizedItems.filter((i) => i.category === 'extension_section');
  const gateItems = normalizedItems.filter((i) => i.category === 'gate');

  const topicStatusMap = {};
  for (const [topicId, canonicalIds] of Object.entries(UI_TOPIC_TO_CANONICAL_IDS)) {
    const mapped = canonicalIds.map((cid) => itemsByIdMap.get(cid)).filter(Boolean);
    const agg = aggregateItemsStatus(mapped);
    const governanceNote = mapped.find((m) => m.governance_note)?.governance_note || null;
    const assessmentMetadata = mapped.find((m) => m.assessment_metadata)?.assessment_metadata || null;
    const subtopicTotals = mapped.reduce(
      (acc, m) => {
        if (m.subtopic_coverage) {
          acc.checked += m.subtopic_coverage.checked;
          acc.total += m.subtopic_coverage.total;
        }
        return acc;
      },
      { checked: 0, total: 0 }
    );
    topicStatusMap[topicId] = {
      topicId,
      canonicalIds,
      canonicalItems: mapped,
      applicable: agg.applicable,
      status: agg.status,
      statusMeta: agg.statusMeta,
      completionRatio: agg.completionRatio,
      completedCount: agg.completedCount,
      totalCount: agg.totalCount,
      governanceNote,
      assessmentMetadata,
      subtopicCoverage:
        subtopicTotals.total > 0
          ? {
              checked: subtopicTotals.checked,
              total: subtopicTotals.total,
              pct: Math.round((subtopicTotals.checked / subtopicTotals.total) * 100)
            }
          : null
    };
  }

  // Derive current module & topic dynamically from canonical items (no hardcoded defaults)
  const activeMod =
    modules.find((m) =>
      ['In Progress', 'Needs Review', 'Studied', 'Quiz Completed', 'Blocked'].includes(m.status)
    ) ||
    modules.find((m) => !isCanonicalItemCompleted(m.moduleItem || { status: m.status })) ||
    modules[0] ||
    null;

  const activeItems = normalizedItems.filter(
    (i) =>
      i.applicable !== false &&
      i.category !== 'module' &&
      ['In Progress', 'Needs Review', 'Blocked'].includes(i.status)
  );

  const activeTopicEntry =
    Object.values(topicStatusMap).find(
      (entry) =>
        entry.applicable &&
        ['In Progress', 'Needs Review', 'Blocked'].includes(entry.status) &&
        (!activeMod || entry.topicId.startsWith(`m${activeMod.moduleNum}-`))
    ) ||
    Object.values(topicStatusMap).find(
      (entry) => entry.applicable && !entry.statusMeta.isComplete
    ) ||
    null;

  return {
    available: true,
    readOnly: true,
    syncMeta: envelope,
    schemaVersion: doc.schema_version || null,
    project: doc.project || 'sre-dev-roadmap',
    lastUpdated: doc.last_updated || null,
    privacyPolicy: isPlainObject(doc.privacy_policy) ? { ...doc.privacy_policy } : null,
    experienceSummary: isPlainObject(doc.experience_summary) ? { ...doc.experience_summary } : null,
    items: normalizedItems,
    itemsById,
    byCategory,
    overall,
    sections,
    sectionsList,
    modules,
    modulesById,
    hivebox: {
      phases: hiveboxPhases,
      phasesById: hiveboxPhasesById,
      capstone: capstoneItem,
      summary: summarizeCanonicalGroup(hiveboxItems)
    },
    quizzes: {
      items: quizItems,
      byModuleId: quizzesByModuleId,
      summary: summarizeCanonicalGroup(quizItems)
    },
    interviews: {
      items: interviewItems,
      byModuleId: interviewsByModuleId,
      summary: summarizeCanonicalGroup(interviewItems)
    },
    supporting: {
      items: supportingItems,
      summary: summarizeCanonicalGroup(supportingItems)
    },
    extensions: {
      items: extensionItems,
      summary: summarizeCanonicalGroup(extensionItems)
    },
    gates: {
      items: gateItems,
      summary: summarizeCanonicalGroup(gateItems)
    },
    topicStatusMap,
    history: Array.isArray(doc.history) ? doc.history : [],
    currentFocus: {
      currentModuleId: activeMod ? activeMod.uiId : null,
      currentModuleNum: activeMod ? activeMod.moduleNum : null,
      currentTopicId: activeTopicEntry ? activeTopicEntry.topicId : null,
      learningStage: doc.experience_summary?.learning_stage || null,
      practicalImplementation: doc.experience_summary?.practical_implementation || null,
      activeItems
    }
  };
}
