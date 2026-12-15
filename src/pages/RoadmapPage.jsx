import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Code2,
  ExternalLink,
  FileText,
  Layers,
  Lock,
  Play,
  Save,
  ShieldAlert,
  Target,
  Wrench
} from 'lucide-react';
import {
  ROADMAP_MODULES,
  POST_ROADMAP_BONUS_TRACK
} from '../data/roadmapData';
import { useLanguage } from '../context/LanguageContext';
import { localizeBonusTrack, localizeRoadmapModule } from '../i18n/localizeData';
import { computeAdaptiveForecast } from '../services/adaptiveForecast';
import { ProgressBar } from '../components/ui/ProgressBar';
import { StatusBadge } from '../components/ui/StatusBadge';
import { CanonicalSyncBanner } from '../components/ui/CanonicalSyncBanner';
import { TimelineStepList } from '../components/ui/TimelineStepList';

export function RoadmapPage({
  appState,
  canonical,
  canonicalLoading = false,
  forecast: forecastProp,
  actions
}) {
  const { language, isArabic, t, enContent } = useLanguage();
  const BackArrow = isArabic ? ArrowRight : ArrowLeft;
  const [searchParams, setSearchParams] = useSearchParams();
  const initialModule = searchParams.get('module');
  const initialTopic = searchParams.get('topic');

  const [selectedModuleId, setSelectedModuleId] = useState(initialModule);
  const [openTopics, setOpenTopics] = useState(() => ({
    ...(initialTopic ? { [initialTopic]: true } : {})
  }));
  const [filter, setFilter] = useState('all');
  const [noteDrafts, setNoteDrafts] = useState({});
  const [noteSavedId, setNoteSavedId] = useState(null);

  const localizedModules = useMemo(
    () => ROADMAP_MODULES.map((mod) => localizeRoadmapModule(mod, language, enContent)),
    [language, enContent]
  );

  const localizedBonus = useMemo(
    () => localizeBonusTrack(POST_ROADMAP_BONUS_TRACK, language, enContent),
    [language, enContent]
  );

  const forecast = useMemo(
    () =>
      forecastProp ||
      computeAdaptiveForecast({
        modules: ROADMAP_MODULES,
        progress: appState,
        canonical,
        targetWeeklyHours: appState.targetWeeklyHours || appState.weeklyStudyHours || 7.5,
        studySessions: appState.studySessions
      }),
    [forecastProp, appState, canonical]
  );

  const expectedRangeLabel =
    (isArabic ? forecast.expectedMonthRangeLabel : forecast.expectedMonthRangeLabelEn) ||
    forecast.expectedMonthRangeLabel ||
    forecast.expectedDateMax;

  useEffect(() => {
    const modParam = searchParams.get('module');
    const topicParam = searchParams.get('topic');
    if (modParam !== null) setSelectedModuleId(modParam);
    if (topicParam) {
      setOpenTopics((prev) => ({ ...prev, [topicParam]: true }));
      if (!modParam) {
        const owner = ROADMAP_MODULES.find((m) =>
          (m.topics || []).some((t) => t.id === topicParam)
        );
        if (owner) setSelectedModuleId(owner.id);
      }
      setTimeout(() => {
        const el = document.getElementById(`roadmap-topic-${topicParam}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [searchParams]);

  const getModuleSummary = useMemo(
    () => (mod) => {
      const modCanon = canonical?.available ? canonical.modulesById?.[mod.id] : null;
      const secSum = modCanon?.sectionSummary;
      const totalSubs = secSum ? secSum.total : 0;
      const doneSubs = secSum ? secSum.completed : 0;
      const studiedSubs = secSum ? secSum.studied : 0;
      const pct = secSum ? secSum.strictPct : 0;
      const studiedPct = secSum ? secSum.studiedPct : 0;
      const modForecast = forecast.moduleBreakdown?.find((m) => m.id === mod.id);
      const canonicalStatus = modCanon?.status || 'Not Started';

      return {
        modCanon,
        canonicalStatus,
        totalSubs,
        doneSubs,
        studiedSubs,
        doneTopics: (mod.topics || []).filter(
          (t) => canonical?.topicStatusMap?.[t.id]?.statusMeta?.isComplete
        ).length,
        totalTopics: mod.topics?.length || 0,
        pct,
        studiedPct,
        subtopicCoverage: modCanon?.subtopicCoverage || { checked: 0, total: 0, pct: 0 },
        remainingHours: Math.max(0, modForecast?.remainingHours ?? 0),
        remainingMonths: Math.max(0, modForecast?.remainingMonths ?? 0),
        isComplete: canonicalStatus === 'Completed' || (totalSubs > 0 && doneSubs === totalSubs),
        isCurrent: mod.id === canonical?.currentFocus?.currentModuleId
      };
    },
    [canonical, forecast]
  );

  const selectModule = (modId, focusTopicId = null) => {
    setSelectedModuleId(modId);
    if (modId && focusTopicId) {
      setOpenTopics((prev) => ({ ...prev, [focusTopicId]: true }));
      setSearchParams({ module: modId, topic: focusTopicId });
    } else if (modId) {
      setSearchParams({ module: modId });
    } else {
      setSearchParams({});
    }
    window.scrollTo(0, 0);
  };

  const toggleTopicAccordion = (topicId) => {
    setOpenTopics((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
  };

  const handleSaveNote = (topicId, value) => {
    actions.saveTopicNote?.(topicId, value);
    setNoteSavedId(topicId);
    setTimeout(() => setNoteSavedId((cur) => (cur === topicId ? null : cur)), 1800);
  };

  const activeModuleIdx = useMemo(
    () =>
      selectedModuleId
        ? localizedModules.findIndex((m) => m.id === selectedModuleId)
        : -1,
    [selectedModuleId, localizedModules]
  );

  const activeModule =
    activeModuleIdx >= 0 ? localizedModules[activeModuleIdx] : null;
  const prevModule =
    activeModuleIdx > 0 ? localizedModules[activeModuleIdx - 1] : null;
  const nextModule =
    activeModuleIdx >= 0 && activeModuleIdx < localizedModules.length - 1
      ? localizedModules[activeModuleIdx + 1]
      : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <CanonicalSyncBanner
        canonical={canonical}
        loading={canonicalLoading}
        onRefresh={actions?.refreshCanonicalProgress}
      />

      {activeModule ? (
        (() => {
          const modStats = getModuleSummary(activeModule);
          const modCanon = modStats.modCanon;
          return (
            <div className="space-y-6">
              {/* Module Header with Prev/Next & M1..M7 Quick Switcher */}
              <div
                className={`rtl:bg-gradient-to-l ltr:bg-gradient-to-r ${activeModule.cardTheme} text-white rounded-3xl p-6 sm:p-8 shadow-lg space-y-5`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => selectModule(null)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition-colors duration-150"
                  >
                    <BackArrow className="w-4 h-4" />
                    <span>{t('العودة لجميع الموديولات', 'Back to All Modules')}</span>
                  </button>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={!prevModule}
                      onClick={() => prevModule && selectModule(prevModule.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 disabled:opacity-40 text-white text-xs font-bold transition-colors duration-150"
                    >
                      <span>{t('→ الموديول السابق', '← Previous Module')}</span>
                    </button>

                    <button
                      type="button"
                      disabled={!nextModule}
                      onClick={() => nextModule && selectModule(nextModule.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white text-slate-900 hover:bg-blue-50 disabled:opacity-40 text-xs font-bold transition-colors duration-150"
                    >
                      <span>{t('الموديول التالي ←', 'Next Module →')}</span>
                    </button>
                  </div>
                </div>

                {/* Quick M1..M7 Switcher Tabs */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {localizedModules.map((m) => {
                    const active = m.id === activeModule.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => selectModule(m.id)}
                        className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold transition-colors duration-150 ${
                          active
                            ? 'bg-white text-slate-900 shadow-sm'
                            : 'bg-white/10 hover:bg-white/20 text-blue-100'
                        }`}
                      >
                        M{m.number}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="text-xs font-mono text-blue-200 font-bold">
                      MODULE {activeModule.number} • {activeModule.monthRange} •{' '}
                      {activeModule.estimatedHours}h
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-black">{activeModule.title}</h1>
                    <p className="text-xs sm:text-sm text-blue-100/90 max-w-2xl">
                      {activeModule.subtitle}
                    </p>
                  </div>

                  <div className="bg-slate-900/50 rounded-2xl p-4 min-w-[260px] space-y-2 border border-white/20">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span>{t('الإنجاز الرسمي (Canonical)', 'Canonical Progress')}</span>
                      <span className="font-mono">{modStats.pct}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/20 overflow-hidden">
                      <div
                        className="h-full bg-emerald-400 rounded-full transition-all duration-300"
                        style={{ width: `${modStats.pct}%` }}
                      />
                    </div>
                    <div className="text-[11px] text-blue-100">
                      <span className="font-mono">
                        {modStats.doneSubs}/{modStats.totalSubs}
                      </span>{' '}
                      {t('قسم معتمد', 'verified')} •{' '}
                      <span className="font-mono">Studied {modStats.studiedPct}%</span> •{' '}
                      {isArabic ? (
                        <>
                          متبقي <span className="font-mono">{modStats.remainingHours}</span> ساعة
                        </>
                      ) : (
                        <>
                          <span className="font-mono">{modStats.remainingHours}h</span> remaining
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Canonical Read-Only Module Ledger Breakdown */}
              {modCanon && (
                <section
                  data-testid="canonical-module-breakdown"
                  className="glass-v5 rounded-3xl p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-mono font-bold text-blue-700">
                        CANONICAL LEDGER BREAKDOWN • READ-ONLY
                      </div>
                      <h2 className="text-base font-extrabold text-slate-900">
                        {t(
                          `السجل الرسمي للأقسام وبوابات التقييم (Module ${activeModule.number})`,
                          `Official Sections & Assessment Gates (Module ${activeModule.number})`
                        )}
                      </h2>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusBadge status={modCanon.status} type="canonical" showEnglish />
                      {modCanon.subtopicCoverage.total > 0 && (
                        <span className="px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-200 font-mono text-[11px] font-bold text-blue-800">
                          Subtopics: {modCanon.subtopicCoverage.checked}/{modCanon.subtopicCoverage.total} ({modCanon.subtopicCoverage.pct}%)
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Independent Governance Note if any */}
                  {modCanon.governanceNote && (
                    <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-xs text-amber-950">
                      <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <div className="font-extrabold">
                          {t('ملاحظة حوكمة مستقلة', 'Independent Governance Note')} (
                          {modCanon.governanceNote.status})
                        </div>
                        <p className="text-[11px]">{modCanon.governanceNote.note}</p>
                      </div>
                    </div>
                  )}

                  {/* Official Sections Grid */}
                  {modCanon.sections.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-xs font-extrabold text-slate-700">
                        {isArabic
                          ? `الأقسام الرسمية (Track A Official Sections — ${modCanon.sectionSummary.completed}/${modCanon.sectionSummary.total} مكتمل • ${modCanon.sectionSummary.studied}/${modCanon.sectionSummary.total} تمت دراسته)`
                          : `Track A Official Sections — ${modCanon.sectionSummary.completed}/${modCanon.sectionSummary.total} completed • ${modCanon.sectionSummary.studied}/${modCanon.sectionSummary.total} studied`}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {modCanon.sections.map((sec) => (
                          <div
                            key={sec.id}
                            className={`p-3 rounded-2xl border text-xs space-y-1.5 ${
                              !sec.applicable
                                ? 'bg-slate-50 border-slate-200 opacity-75'
                                : sec.statusMeta.isComplete
                                ? 'bg-emerald-500/10 border-emerald-200'
                                : 'bg-white border-slate-200'
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-extrabold text-slate-900">{sec.title}</span>
                              <div className="flex items-center gap-1.5">
                                {!sec.applicable && (
                                  <span className="px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-mono text-[10px] font-bold">
                                    N/A
                                  </span>
                                )}
                                <StatusBadge status={sec.status} type="canonical" />
                              </div>
                            </div>

                            {sec.study_stages && (
                              <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
                                <span
                                  className={`px-2 py-0.5 rounded border ${
                                    sec.study_stages.studied
                                      ? 'bg-sky-50 border-sky-200 text-sky-800 font-bold'
                                      : 'bg-slate-50 border-slate-200 text-slate-400'
                                  }`}
                                >
                                  Studied: {sec.study_stages.studied ? '✓' : '—'}
                                </span>
                                <span
                                  className={`px-2 py-0.5 rounded border ${
                                    sec.study_stages.quiz_completed
                                      ? 'bg-indigo-50 border-indigo-200 text-indigo-800 font-bold'
                                      : 'bg-slate-50 border-slate-200 text-slate-400'
                                  }`}
                                >
                                  Quiz: {sec.study_stages.quiz_completed ? '✓' : '—'}
                                </span>
                                <span
                                  className={`px-2 py-0.5 rounded border ${
                                    sec.study_stages.reviewed
                                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800 font-bold'
                                      : 'bg-slate-50 border-slate-200 text-slate-400'
                                  }`}
                                >
                                  Reviewed: {sec.study_stages.reviewed ? '✓' : '—'}
                                </span>
                                {sec.subtopic_coverage && (
                                  <span className="px-2 py-0.5 rounded bg-blue-50 border border-blue-200 text-blue-800 font-bold">
                                    Subtopics: {sec.subtopic_coverage.checked}/{sec.subtopic_coverage.total}
                                  </span>
                                )}
                              </div>
                            )}

                            {sec.assessment_metadata && (
                              <div className="text-[10.5px] font-mono text-indigo-800 bg-indigo-50/60 border border-indigo-100 rounded-lg px-2 py-1">
                                Score: {sec.assessment_metadata.score ?? '—'}/{sec.assessment_metadata.question_count}
                                {sec.assessment_metadata.critical_gaps?.length > 0
                                  ? ` • Gaps: ${sec.assessment_metadata.critical_gaps.join(', ')}`
                                  : ''}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Track B Extensions, Supporting/Labs, Quiz, Interview, HiveBox */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                    {(modCanon.extensionSections.length > 0 || (modCanon.extensionLabs || []).length > 0) && (
                      <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                        <div className="text-xs font-extrabold text-slate-900">
                          Track B: SRE Dev Extension ({modCanon.extensionSummary.completed}/{modCanon.extensionSummary.total})
                        </div>
                        <div className="space-y-1.5">
                          {modCanon.extensionSections.map((ext) => (
                            <div
                              key={ext.id}
                              className="flex items-center justify-between gap-2 text-[11px] bg-white px-2.5 py-1.5 rounded-xl border border-slate-200"
                            >
                              <span className="font-bold text-slate-800 truncate">{ext.title}</span>
                              <StatusBadge status={ext.status} type="canonical" />
                            </div>
                          ))}
                          {(modCanon.extensionLabs || []).map((lab) => (
                            <div
                              key={lab.id}
                              className="flex items-center justify-between gap-2 text-[11px] bg-white px-2.5 py-1.5 rounded-xl border border-dashed border-slate-300"
                            >
                              <span className="font-semibold text-slate-700 truncate">{lab.title}</span>
                              <StatusBadge status={lab.status} type="canonical" />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                      <div className="text-xs font-extrabold text-slate-900">
                        {t(
                          'بوابات الإغلاق الرسمية والمشاريع (Quiz / Interview / HiveBox)',
                          'Official Completion Gates & Projects (Quiz / Interview / HiveBox)'
                        )}
                      </div>
                      <div className="space-y-1.5">
                        {[
                          modCanon.quizItem,
                          modCanon.interviewItem,
                          ...(modCanon.officialPracticalLabs || []),
                          modCanon.hiveboxItem
                        ]
                          .filter(Boolean)
                          .map((gateItem) => (
                            <div
                              key={gateItem.id}
                              className="flex items-center justify-between gap-2 text-[11px] bg-white px-2.5 py-1.5 rounded-xl border border-slate-200"
                            >
                              <span className="font-bold text-slate-800 truncate">
                                {gateItem.title}
                              </span>
                              <StatusBadge status={gateItem.status} type="canonical" />
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* Inline Accordion Study Guide Topic Cards (Read-Only Official Status + Local Notes) */}
              <div className="space-y-4">
                {(activeModule.topics || []).map((topic) => {
                  const isOpen = Boolean(openTopics[topic.id]);
                  const canonTopic = canonical?.available ? canonical.topicStatusMap?.[topic.id] : null;
                  const canonicalStatus = canonTopic?.status || 'Not Started';
                  const isTopicDone = Boolean(canonTopic?.statusMeta?.isComplete);
                  const isNeedsReview = canonicalStatus === 'Needs Review' || Boolean(canonTopic?.governanceNote);

                  const subtasks = topic.subtasks || [];
                  const subDone = canonTopic
                    ? Math.round(subtasks.length * canonTopic.completionRatio)
                    : 0;
                  const requiredTools =
                    topic.requiredTools && topic.requiredTools.length > 0
                      ? topic.requiredTools
                      : topic.tags || [];
                  const bestPracticesList = Array.isArray(topic.bestPractices)
                    ? topic.bestPractices
                    : topic.bestPractices
                    ? [topic.bestPractices]
                    : [];
                  const commonFailures = Array.isArray(topic.commonFailures)
                    ? topic.commonFailures
                    : [];

                  const savedNote = appState.topicNotes?.[topic.id] ?? appState.topicProgress?.[topic.id]?.note ?? '';
                  const noteVal =
                    noteDrafts[topic.id] !== undefined ? noteDrafts[topic.id] : savedNote;

                  return (
                    <div
                      id={`roadmap-topic-${topic.id}`}
                      key={topic.id}
                      className={`rounded-3xl border shadow-sm overflow-hidden transition-colors duration-150 ${
                        isTopicDone
                          ? 'bg-emerald-500/10 border-s-4 border-emerald-500 border-emerald-200 text-slate-900'
                          : 'bg-white border-slate-200'
                      }`}
                    >
                      {/* Topic Header Toggle */}
                      <div
                        role="button"
                        tabIndex={0}
                        aria-expanded={isOpen}
                        onClick={() => toggleTopicAccordion(topic.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            toggleTopicAccordion(topic.id);
                          }
                        }}
                        className="p-5 cursor-pointer hover:bg-slate-50/70 transition-colors duration-150 flex flex-col md:flex-row md:items-center justify-between gap-4 select-none"
                      >
                        <div className="space-y-2 min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 font-mono text-xs font-bold">
                              {topic.code}
                            </span>
                            <StatusBadge status={canonicalStatus} type="canonical" />
                            {canonTopic?.subtopicCoverage && (
                              <span className="px-2 py-0.5 rounded-md bg-sky-50 border border-sky-200 text-sky-800 text-[11px] font-mono font-bold">
                                {canonTopic.subtopicCoverage.checked}/{canonTopic.subtopicCoverage.total} subtopics
                              </span>
                            )}
                            {canonTopic?.governanceNote && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-bold">
                                <ShieldAlert className="w-3 h-3 text-amber-600" />
                                <span>
                                  {t('حوكمة:', 'Governance:')} {canonTopic.governanceNote.status}
                                </span>
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500">
                              <Clock className="w-3 h-3" />
                              {topic.hours}h
                            </span>
                          </div>

                          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                            {topic.title}
                          </h2>
                          <p className="text-xs text-slate-600 leading-relaxed">{topic.whatYouDo}</p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 shrink-0">
                          <div className="w-32">
                            <ProgressBar
                              value={subDone}
                              max={subtasks.length || 1}
                              sublabel={`${subDone}/${subtasks.length}`}
                              size="sm"
                            />
                          </div>

                          <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold shadow-sm">
                            <span>
                              {isOpen
                                ? t('إغلاق ▲', 'Hide ▲')
                                : t('عرض التفاصيل ▼', 'Show Details ▼')}
                            </span>
                          </span>
                        </div>
                      </div>

                      {/* Smooth Inline Accordion Body */}
                      <div className={`accordion-content ${isOpen ? 'open' : ''}`}>
                        <div className="accordion-inner">
                          {isOpen && (
                            <div className="p-5 sm:p-6 pt-4 border-t border-slate-200 bg-white space-y-6 text-xs">
                              {isNeedsReview && (
                                <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-3">
                                  <span className="font-bold text-amber-900">
                                    {canonTopic?.governanceNote
                                      ? `${t('ملاحظة حوكمة مستقلة', 'Independent Governance Note')} (${canonTopic.governanceNote.status}): ${canonTopic.governanceNote.note}`
                                      : t(
                                          'هذا العنصر في حالة Needs Review في السجل الرسمي المعتمد — أكمل المراجعة عبر خط أنابيب sre-dev-roadmap.',
                                          'This item is marked Needs Review in the canonical progress ledger — complete review via the sre-dev-roadmap pipeline.'
                                        )}
                                  </span>
                                </div>
                              )}

                              {/* Section 1: الشرح والمفاهيم والـ Best Practices */}
                              <section className="space-y-3">
                                <div className="flex items-center gap-2 text-xs font-black text-blue-700">
                                  <span className="w-6 h-6 rounded-lg bg-blue-600 text-white font-mono text-[11px] flex items-center justify-center">
                                    1
                                  </span>
                                  <Target className="w-4 h-4" />
                                  <span>
                                    {t(
                                      'الشرح والمفاهيم والـ Best Practices',
                                      'Concepts & Engineering Best Practices'
                                    )}
                                  </span>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                  {topic.objectives?.length > 0 && (
                                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                                      <div className="font-extrabold text-slate-900 flex items-center gap-1.5">
                                        <Layers className="w-3.5 h-3.5 text-blue-600" />
                                        <span>{t('الأهداف التعليمية', 'Learning Objectives')}</span>
                                      </div>
                                      <ul className="list-disc list-inside text-slate-700 space-y-1 leading-relaxed">
                                        {topic.objectives.map((obj, i) => (
                                          <li key={i}>{obj}</li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}

                                  <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200/70 space-y-2">
                                    <div className="font-extrabold text-blue-900">
                                      {t('أفضل الممارسات ومعيار الإتقان', 'Best Practices & Mastery Criteria')}
                                    </div>
                                    {bestPracticesList.length > 0 && (
                                      <ul className="list-disc list-inside text-slate-800 space-y-1 leading-relaxed">
                                        {bestPracticesList.map((bp, i) => (
                                          <li key={i}>{bp}</li>
                                        ))}
                                      </ul>
                                    )}
                                    {topic.masteryCriteria && (
                                      <p className="text-slate-800 pt-1 border-t border-blue-200/70">
                                        <strong>{t('معيار الإتقان: ', 'Mastery Criteria: ')}</strong>
                                        {topic.masteryCriteria}
                                      </p>
                                    )}
                                  </div>
                                </div>
                              </section>

                              {/* Section 2: الأدوات المطلوبة */}
                              <section className="space-y-2">
                                <div className="flex items-center gap-2 text-xs font-black text-indigo-700">
                                  <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white font-mono text-[11px] flex items-center justify-center">
                                    2
                                  </span>
                                  <Wrench className="w-4 h-4" />
                                  <span>{t('الأدوات المطلوبة (Required Tools)', 'Required Tools')}</span>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                  {requiredTools.map((tool) => (
                                    <span
                                      key={tool}
                                      className="px-3 py-1 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 font-mono text-[11px] font-bold"
                                    >
                                      {tool}
                                    </span>
                                  ))}
                                </div>
                              </section>

                              {/* Section 3: Effort Breakdown + Numbered Vertical Timeline with per-step Hints */}
                              <section className="space-y-3">
                                <div className="flex items-center gap-2 text-xs font-black text-emerald-700">
                                  <span className="w-6 h-6 rounded-lg bg-emerald-600 text-white font-mono text-[11px] flex items-center justify-center">
                                    3
                                  </span>
                                  <span>
                                    {t(
                                      'خطوات التنفيذ التفصيلية (Timeline + Hints)',
                                      'Step-by-Step Execution Timeline & Hints'
                                    )}
                                  </span>
                                </div>

                                <TimelineStepList
                                  steps={subtasks}
                                  readOnly
                                  isStepChecked={() => isTopicDone}
                                  effortBreakdown={topic.effortBreakdown}
                                  codePrefix={`${topic.code}.`}
                                />
                              </section>

                              {/* Section 4: أمثلة عملية وأوامر التحقق والتقييم */}
                              <section className="space-y-3">
                                <div className="flex items-center gap-2 text-xs font-black text-slate-900">
                                  <span className="w-6 h-6 rounded-lg bg-slate-900 text-white font-mono text-[11px] flex items-center justify-center">
                                    4
                                  </span>
                                  <Code2 className="w-4 h-4" />
                                  <span>
                                    {t(
                                      'أمثلة عملية، أخطاء شائعة، وتقييم الإتقان',
                                      'Practical Examples, Common Failures & Assessment'
                                    )}
                                  </span>
                                </div>

                                {topic.exampleCode && (
                                  <div className="p-4 rounded-2xl bg-[#0B192C] text-slate-100 space-y-1.5" dir="ltr">
                                    <div className="text-[11px] font-mono font-bold text-blue-300">
                                      CLI / Code Verification Example
                                    </div>
                                    <pre
                                      dir="ltr"
                                      className="text-[11px] font-mono leading-relaxed overflow-x-auto text-emerald-300 whitespace-pre-wrap text-start"
                                    >
                                      {topic.exampleCode}
                                    </pre>
                                  </div>
                                )}

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                  {topic.deliverable && (
                                    <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-950">
                                      <strong className="block mb-1">
                                        {t('المخرج العملي (Deliverable):', 'Deliverable:')}
                                      </strong>
                                      <span>{topic.deliverable}</span>
                                    </div>
                                  )}

                                  {commonFailures.length > 0 && (
                                    <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 space-y-1">
                                      <div className="font-extrabold text-amber-900 flex items-center gap-1.5">
                                        <AlertTriangle className="w-3.5 h-3.5" />
                                        <span>{t('أخطاء شائعة (Common Failures)', 'Common Failures')}</span>
                                      </div>
                                      <ul className="list-disc list-inside text-slate-800 space-y-0.5">
                                        {commonFailures.map((cf) => (
                                          <li key={cf}>{cf}</li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                                </div>

                                {/* Read-Only Canonical Status + Local Personal Notes */}
                                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                                  <div className="flex flex-wrap items-center justify-between gap-3">
                                    <div className="flex flex-wrap items-center gap-2">
                                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-600">
                                        <Lock className="w-3.5 h-3.5 text-slate-500" />
                                        <span>
                                          {t('الحالة المعتمدة (للقراءة فقط):', 'Canonical Status (Read-Only):')}
                                        </span>
                                      </span>
                                      <StatusBadge status={canonicalStatus} type="canonical" showEnglish />
                                    </div>
                                    <span className="text-[11px] text-slate-500">
                                      {t('التحديث الرسمي يتم عبر خط أنابيب', 'Official sync via pipeline')}{' '}
                                      <span className="font-mono font-bold">sre-dev-roadmap</span>
                                    </span>
                                  </div>

                                  <div className="flex flex-col sm:flex-row gap-2">
                                    <div className="relative flex-1">
                                      <FileText className="w-3.5 h-3.5 text-slate-400 absolute start-3 top-2.5" />
                                      <input
                                        type="text"
                                        value={noteVal}
                                        onChange={(e) =>
                                          setNoteDrafts((prev) => ({
                                            ...prev,
                                            [topic.id]: e.target.value
                                          }))
                                        }
                                        placeholder={t(
                                          'ملاحظاتك الشخصية لهذا الموضوع...',
                                          'Your personal notes for this topic...'
                                        )}
                                        className="w-full ps-8 pe-3 py-2 rounded-xl border border-slate-200 bg-white text-xs focus:outline-none focus:border-blue-500"
                                      />
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => handleSaveNote(topic.id, noteVal)}
                                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-blue-700 text-white text-xs font-bold transition-colors duration-150 shrink-0"
                                    >
                                      <Save className="w-3.5 h-3.5" />
                                      <span>
                                        {noteSavedId === topic.id
                                          ? t('تم الحفظ ✓', 'Saved ✓')
                                          : t('حفظ الملاحظة', 'Save Note')}
                                      </span>
                                    </button>
                                  </div>
                                </div>
                              </section>

                              {/* Section 5: المصادر والفيديوهات المرتبطة */}
                              {topic.resources?.length > 0 && (
                                <section className="space-y-2.5">
                                  <div className="flex items-center gap-2 text-xs font-black text-violet-700">
                                    <span className="w-6 h-6 rounded-lg bg-violet-600 text-white font-mono text-[11px] flex items-center justify-center">
                                      5
                                    </span>
                                    <BookOpen className="w-4 h-4" />
                                    <span>
                                      {t(
                                        `المصادر والفيديوهات المرتبطة (${topic.resources.length})`,
                                        `Linked Courses & Resources (${topic.resources.length})`
                                      )}
                                    </span>
                                  </div>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                                    {topic.resources.map((res, rIdx) => (
                                      <a
                                        key={`${res.url}-${rIdx}`}
                                        href={res.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 transition-colors duration-150"
                                      >
                                        <div className="min-w-0">
                                          <span className="inline-block px-2 py-0.5 rounded bg-white border border-slate-200 font-mono text-[10px] font-bold text-blue-700 mb-1">
                                            {res.type || 'Resource'}
                                          </span>
                                          <div className="text-xs font-bold text-slate-900 truncate">
                                            {res.label}
                                          </div>
                                        </div>
                                        <ExternalLink className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                      </a>
                                    ))}
                                  </div>
                                </section>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()
      ) : (
        <>
          <div className="glass-v5-blue rounded-3xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-widest text-blue-600 font-bold">
                DYNAMIC DEVOPS ROADMAP • 7 MODULES
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
                {t('خارطة طريق DevOps التفاعلية', 'Interactive DevOps Roadmap')}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600">
                {isArabic ? (
                  <>
                    متبقي إجمالاً{' '}
                    <strong className="font-mono text-blue-700">
                      {Math.max(0, forecast.adaptiveExpectedHours)} ساعة
                    </strong>{' '}
                    (حوالي{' '}
                    <strong className="font-mono text-emerald-700">
                      {Math.max(0, forecast.remainingMonths)} شهر
                    </strong>{' '}
                    • {expectedRangeLabel})
                  </>
                ) : (
                  <>
                    Remaining total:{' '}
                    <strong className="font-mono text-blue-700">
                      {Math.max(0, forecast.adaptiveExpectedHours)}h
                    </strong>{' '}
                    (~
                    <strong className="font-mono text-emerald-700">
                      {Math.max(0, forecast.remainingMonths)} months
                    </strong>{' '}
                    • {expectedRangeLabel})
                  </>
                )}
              </p>
            </div>

            <div className="inline-flex bg-white p-1 rounded-2xl border border-slate-200 self-start">
              {[
                { id: 'all', label: t('الكل', 'All') },
                { id: 'active', label: t('قيد الدراسة', 'In Progress') },
                { id: 'done', label: t('المكتمل', 'Completed') }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors duration-150 ${
                    filter === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {localizedModules.filter((mod) => {
              const s = getModuleSummary(mod);
              if (filter === 'done') return s.isComplete;
              if (filter === 'active') return !s.isComplete;
              return true;
            }).map((mod) => {
              const stats = getModuleSummary(mod);
              return (
                <div
                  key={mod.id}
                  className={`rounded-3xl p-6 transition-colors duration-150 hover:shadow-lg flex flex-col justify-between gap-4 ${
                    stats.isComplete
                      ? 'bg-emerald-500/10 border-s-4 border-emerald-500 text-slate-900'
                      : stats.isCurrent
                      ? 'glass-v5-blue ring-2 ring-blue-500/30'
                      : 'glass-v5'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-white font-mono text-xs font-bold">
                        Module {mod.number}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {stats.isCurrent && !stats.isComplete && (
                          <span className="px-2 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-bold">
                            {t('التركيز الحالي', 'Current Focus')}
                          </span>
                        )}
                        <StatusBadge status={stats.canonicalStatus} type="canonical" />
                      </div>
                    </div>

                    <div>
                      <h2 className="text-base font-extrabold text-slate-900">{mod.title}</h2>
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mt-1">
                        {mod.subtitle}
                      </p>
                    </div>

                    {/* Quick Topic Chips opening module & inline topic (Canonical Status) */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {(mod.topics || []).map((topicItem) => {
                        const tCanon = canonical?.available ? canonical.topicStatusMap?.[topicItem.id] : null;
                        const exec = tCanon?.statusMeta?.executionStatus || 'not_started';
                        const done = Boolean(tCanon?.statusMeta?.isComplete);
                        return (
                          <button
                            key={topicItem.id}
                            type="button"
                            onClick={() => selectModule(mod.id, topicItem.id)}
                            className={`px-2 py-1 rounded-lg text-[10.5px] font-mono font-bold border transition-colors duration-150 ${
                              done
                                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-900'
                                : exec === 'in_progress'
                                ? 'bg-blue-50 border-blue-200 text-blue-800 hover:bg-blue-100'
                                : 'bg-white border-slate-200 text-slate-700 hover:border-blue-300'
                            }`}
                            title={`${topicItem.title} (${tCanon?.status || 'Not Started'})`}
                          >
                            {topicItem.code} {done ? '✅' : ''}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <ProgressBar
                      value={stats.pct}
                      size="sm"
                      label={
                        isArabic
                          ? `${stats.doneSubs}/${stats.totalSubs} قسم معتمد (Studied ${stats.studiedPct}%)`
                          : `${stats.doneSubs}/${stats.totalSubs} verified (Studied ${stats.studiedPct}%)`
                      }
                      sublabel={
                        stats.isComplete
                          ? isArabic
                            ? `${mod.estimatedHours}h مكتملة`
                            : `${mod.estimatedHours}h completed`
                          : isArabic
                          ? `متبقي ${stats.remainingHours} ساعة (حوالي ${stats.remainingMonths} شهر)`
                          : `${stats.remainingHours}h remaining (~${stats.remainingMonths} mo)`
                      }
                    />

                    <button
                      type="button"
                      onClick={() => selectModule(mod.id)}
                      className="w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors duration-150"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>
                        {t(
                          `فتح مواضيع الموديول (${mod.topics?.length || 0})`,
                          `Open Module Topics (${mod.topics?.length || 0})`
                        )}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Locked Bonus Track */}
      <section className="rounded-3xl bg-slate-900 text-slate-200 p-6 space-y-3">
        <div className="flex items-center gap-2 text-amber-400 text-xs font-bold">
          <Lock className="w-4 h-4" />
          <span>{localizedBonus.title}</span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          {localizedBonus.description}
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          {localizedBonus.courses.map((c) => (
            <span
              key={c.title}
              className="px-2.5 py-1 rounded-lg bg-white/10 text-[11px] font-mono text-slate-200"
            >
              {c.title}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
