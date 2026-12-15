import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  BookOpen,
  Box,
  CheckCircle2,
  Code2,
  ExternalLink,
  GitBranch,
  Kanban,
  ListChecks,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Target,
  Terminal,
  Wrench
} from 'lucide-react';
import {
  HIVEBOX_DATA,
  CAPSTONE_PROJECT_DATA,
  CONTAINER_AUDIT_DATA
} from '../data/hiveboxData';
import { useLanguage } from '../context/LanguageContext';
import {
  localizeCapstoneData,
  localizeContainerAudit,
  localizeHiveboxData
} from '../i18n/localizeData';
import { computeHiveboxRemainingForecast } from '../services/adaptiveForecast';
import { ProgressBar } from '../components/ui/ProgressBar';
import { CompletedItemCard, StatusBadge } from '../components/ui/StatusBadge';
import { CanonicalSyncBanner } from '../components/ui/CanonicalSyncBanner';
import { TimelineStepList } from '../components/ui/TimelineStepList';

function FiveSectionTimeline({
  purpose,
  bestPractices = [],
  dependencies = [],
  requiredTools = [],
  optionalEnhancements = [],
  deliverables = [],
  effortBreakdown,
  readOnly = true,
  isStepDone,
  exampleImplementation,
  verificationCommands = [],
  acceptanceCriteria = [],
  definitionOfDone,
  commonFailures = [],
  resources = []
}) {
  const { t } = useLanguage();

  return (
    <div className="p-5 pt-3 border-t border-slate-200 bg-white space-y-6 text-xs">
      {/* Section 1: الشرح والمفاهيم والـ Best Practices */}
      <section className="space-y-2.5">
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
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
            <div className="font-extrabold text-slate-900">
              {t('الهدف والوصف الهندسي', 'Engineering Purpose & Scope')}
            </div>
            <p className="text-slate-700 leading-relaxed">{purpose}</p>
            {dependencies.length > 0 && (
              <div className="pt-2 border-t border-slate-200/70">
                <span className="font-bold text-slate-900">
                  {t('المتطلبات السابقة: ', 'Prerequisites: ')}
                </span>
                <span className="text-slate-600">{dependencies.join(' • ')}</span>
              </div>
            )}
          </div>

          <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200/70 space-y-1.5">
            <div className="font-extrabold text-blue-900">
              {t('أفضل الممارسات (Best Practices)', 'Best Practices')}
            </div>
            {bestPractices.length > 0 ? (
              <ul className="list-disc list-inside text-slate-800 space-y-1 leading-relaxed">
                {bestPractices.map((bp, i) => (
                  <li key={i}>{bp}</li>
                ))}
              </ul>
            ) : (
              <p className="text-slate-600">
                {t(
                  'الالتزام بالتسليم التراكمي عبر Pull Requests واختبار كل مخرج قبل الدمج.',
                  'Deliver incrementally via Pull Requests and verify every deliverable before merging.'
                )}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Section 2: الأدوات المطلوبة */}
      <section className="space-y-2.5">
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

        {optionalEnhancements.length > 0 && (
          <div className="p-3.5 rounded-2xl bg-indigo-50 border border-indigo-200/70 space-y-1">
            <div className="font-extrabold text-indigo-900">
              {t('تحسينات اختيارية (Optional Enhancements)', 'Optional Enhancements')}
            </div>
            <ul className="list-disc list-inside text-slate-700 space-y-1">
              {optionalEnhancements.map((opt) => (
                <li key={opt}>{opt}</li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Section 3: خطوات التنفيذ التفصيلية عبر TimelineStepList مع Hints */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-black text-emerald-700">
          <span className="w-6 h-6 rounded-lg bg-emerald-600 text-white font-mono text-[11px] flex items-center justify-center">
            3
          </span>
          <ListChecks className="w-4 h-4" />
          <span>
            {t(
              'خطوات التنفيذ التفصيلية (Execution Timeline + Hints)',
              'Execution Timeline & Step Hints'
            )}
          </span>
        </div>

        <TimelineStepList
          steps={deliverables}
          readOnly={readOnly}
          isStepChecked={(del) => Boolean(isStepDone?.(del))}
          effortBreakdown={effortBreakdown}
          showEffortBreakdown={Boolean(effortBreakdown)}
        />
      </section>

      {/* Section 4: أمثلة عملية وأوامر التحقق */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-black text-slate-900">
          <span className="w-6 h-6 rounded-lg bg-slate-900 text-white font-mono text-[11px] flex items-center justify-center">
            4
          </span>
          <Terminal className="w-4 h-4" />
          <span>
            {t(
              'أمثلة عملية وأوامر التحقق (Examples, Verification & Criteria)',
              'Implementation Examples, CLI Verification & Criteria'
            )}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {exampleImplementation && (
            <div className="p-4 rounded-2xl bg-[#0B192C] text-slate-100 space-y-2" dir="ltr">
              <span className="text-[11px] font-mono font-bold text-blue-300 flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5" />
                Example Implementation
              </span>
              <pre
                dir="ltr"
                className="text-[11px] font-mono leading-relaxed overflow-x-auto text-emerald-300 whitespace-pre-wrap text-start"
              >
                {exampleImplementation}
              </pre>
            </div>
          )}

          {verificationCommands.length > 0 && (
            <div className="p-4 rounded-2xl bg-slate-900 text-slate-100 space-y-2" dir="ltr">
              <span className="text-[11px] font-mono font-bold text-amber-300 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5" />
                CLI Verification Commands
              </span>
              <div className="space-y-1.5 font-mono text-[11px] text-slate-200" dir="ltr">
                {verificationCommands.map((cmd) => (
                  <div key={cmd} className="px-2.5 py-1.5 rounded-lg bg-white/10 overflow-x-auto text-start">
                    $ {cmd}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {acceptanceCriteria.length > 0 && (
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 space-y-1.5">
              <div className="font-extrabold text-emerald-900">
                {t('معايير القبول (Acceptance Criteria)', 'Acceptance Criteria')}
              </div>
              <ul className="list-disc list-inside text-slate-800 space-y-1">
                {acceptanceCriteria.map((ac) => (
                  <li key={ac}>{ac}</li>
                ))}
              </ul>
            </div>
          )}

          {definitionOfDone && (
            <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200/70 space-y-1.5">
              <div className="font-extrabold text-blue-900">
                {t('تعريف الإنجاز (Definition of Done)', 'Definition of Done')}
              </div>
              <p className="text-slate-800 leading-relaxed">{definitionOfDone}</p>
            </div>
          )}

          {commonFailures.length > 0 && (
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/80 space-y-1.5">
              <div className="font-extrabold text-amber-900 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>{t('أخطاء شائعة (Common Failures)', 'Common Failures')}</span>
              </div>
              <ul className="list-disc list-inside text-slate-800 space-y-1">
                {commonFailures.map((cf) => (
                  <li key={cf}>{cf}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Section 5: المصادر والفيديوهات المرتبطة */}
      <section className="space-y-2.5">
        <div className="flex items-center gap-2 text-xs font-black text-violet-700">
          <span className="w-6 h-6 rounded-lg bg-violet-600 text-white font-mono text-[11px] flex items-center justify-center">
            5
          </span>
          <BookOpen className="w-4 h-4" />
          <span>
            {t(
              `المصادر والفيديوهات المرتبطة (${resources.length})`,
              `Linked Docs & Guides (${resources.length})`
            )}
          </span>
        </div>

        {resources.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {resources.map((res, idx) => (
              <a
                key={`${res.url}-${idx}`}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 transition-colors duration-150"
              >
                <div className="min-w-0">
                  <span className="inline-block px-2 py-0.5 rounded bg-white border border-slate-200 font-mono text-[10px] font-bold text-blue-700 mb-1">
                    {res.type || 'Docs'}
                  </span>
                  <div className="text-xs font-bold text-slate-900 truncate">{res.label}</div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              </a>
            ))}
          </div>
        ) : (
          <p className="text-slate-500">
            {t('لا توجد روابط إضافية لهذه المرحلة.', 'No additional links for this phase.')}
          </p>
        )}
      </section>
    </div>
  );
}

const PHASE_NAV_ITEMS = [
  ...HIVEBOX_DATA.phases.map((p) => ({ id: p.id, label: `Phase ${p.phase}`, tab: 'hivebox' })),
  { id: 'capstone', label: 'Phase 7: Capstone', tab: 'capstone' }
];

export function HiveBoxPage({
  appState,
  canonical,
  canonicalLoading = false,
  metrics,
  forecast,
  actions
}) {
  const { language, isArabic, t, enContent } = useLanguage();
  const [searchParams] = useSearchParams();
  const phaseParam = searchParams.get('phase');
  const [subTab, setSubTab] = useState('hivebox');
  const [activeNavId, setActiveNavId] = useState(phaseParam || 'hb-1');
  const [openPhases, setOpenPhases] = useState({
    'hb-1': true,
    'hb-2': true,
    ...(phaseParam ? { [phaseParam]: true } : {})
  });
  const [capstoneOpen, setCapstoneOpen] = useState(true);

  const hiveboxData = useMemo(
    () => localizeHiveboxData(HIVEBOX_DATA, language, enContent),
    [language, enContent]
  );
  const capstoneData = useMemo(
    () => localizeCapstoneData(CAPSTONE_PROJECT_DATA, language, enContent),
    [language, enContent]
  );
  const auditItems = useMemo(
    () => localizeContainerAudit(CONTAINER_AUDIT_DATA, language, enContent),
    [language, enContent]
  );

  useEffect(() => {
    if (phaseParam) {
      setSubTab('hivebox');
      setActiveNavId(phaseParam);
      setOpenPhases((prev) => ({ ...prev, [phaseParam]: true }));
    }
  }, [phaseParam]);

  const hbForecast = useMemo(
    () =>
      computeHiveboxRemainingForecast({
        phases: HIVEBOX_DATA.phases,
        hiveboxState: appState.hivebox,
        canonical,
        weeklyHours:
          forecast?.effectiveWeeklyHours ||
          appState.targetWeeklyHours ||
          appState.weeklyStudyHours ||
          7.5
      }),
    [appState.hivebox, appState.targetWeeklyHours, appState.weeklyStudyHours, canonical, forecast]
  );

  const auditPassed = CONTAINER_AUDIT_DATA.filter(
    (a) => appState.audit?.[a.id] !== false
  ).length;
  const auditPct = Math.round((auditPassed / CONTAINER_AUDIT_DATA.length) * 100);

  const getPhaseCanonical = (phase) =>
    canonical?.available
      ? canonical.hivebox?.phasesById?.[phase.id] ||
        canonical.hivebox?.phasesById?.[`hivebox-phase-${phase.phase}`] ||
        null
      : null;

  const getPhaseStats = (phase) => {
    const deliverables = phase.deliverables || [];
    const phaseCanon = getPhaseCanonical(phase);
    const canonicalStatus = phaseCanon?.status || 'Not Started';
    const isComplete = Boolean(phaseCanon?.statusMeta?.isComplete);
    const phaseTotalHours = deliverables.reduce(
      (sum, d) => sum + (Number(d.estimatedHours) || 2),
      0
    );

    return {
      phaseCanon,
      canonicalStatus,
      governanceNote: phaseCanon?.governance_note || null,
      evidenceUrls: phaseCanon?.evidence_urls || [],
      canonicalNotes: phaseCanon?.notes || '',
      completionDate: phaseCanon?.completion_date || null,
      doneCount: isComplete ? deliverables.length : 0,
      totalCount: deliverables.length,
      remainingHours: isComplete ? 0 : phaseTotalHours,
      isAllRequiredDone: isComplete
    };
  };

  const resolveKanbanColumn = (phase) => {
    const phaseCanon = getPhaseCanonical(phase);
    return phaseCanon?.kanbanColumn || 'todo';
  };

  const jumpToNavPhase = (targetId) => {
    setActiveNavId(targetId);
    if (targetId === 'capstone') {
      setSubTab('capstone');
      setCapstoneOpen(true);
      window.scrollTo(0, 0);
      return;
    }
    setSubTab('hivebox');
    setOpenPhases((prev) => ({ ...prev, [targetId]: true }));
    setTimeout(() => {
      const el = document.getElementById(`hivebox-phase-${targetId}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const navIndex = PHASE_NAV_ITEMS.findIndex((i) => i.id === activeNavId);
  const prevNavPhase = navIndex > 0 ? PHASE_NAV_ITEMS[navIndex - 1] : null;
  const nextNavPhase =
    navIndex >= 0 && navIndex < PHASE_NAV_ITEMS.length - 1
      ? PHASE_NAV_ITEMS[navIndex + 1]
      : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <CanonicalSyncBanner
        canonical={canonical}
        loading={canonicalLoading}
        onRefresh={actions?.refreshCanonicalProgress}
      />

      {/* Header & Sub-tab Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-blue-600 font-bold">
            HIVEBOX (PHASES 1–6 ITERATIVE MVP) • STANDALONE CAPSTONE • CONTAINER AUDIT
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            {t('مشروع HiveBox وتدقيق الحاويات', 'HiveBox Project & Container Audit')}
          </h1>
        </div>

        <div className="inline-flex flex-wrap bg-white p-1.5 rounded-2xl border border-slate-200 self-start gap-1">
          {[
            { id: 'hivebox', label: t('HiveBox (6 مراحل)', 'HiveBox (6 Phases)'), Icon: Box },
            { id: 'capstone', label: 'Phase 7: Capstone', Icon: Sparkles },
            {
              id: 'audit',
              label: `${t('تدقيق الحاويات', 'Container Audit')} (${auditPct}%)`,
              Icon: ShieldCheck
            }
          ].map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setSubTab(id);
                if (id === 'capstone') setActiveNavId('capstone');
                else if (id === 'hivebox' && activeNavId === 'capstone') setActiveNavId('hb-1');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors duration-150 ${
                subTab === id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Prominent Phase 1..6 + Capstone Quick Pills & Prev/Next Phase Navigation */}
      {subTab !== 'audit' && (
        <div className="glass-v5 rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {PHASE_NAV_ITEMS.map((item) => {
              const isSelected = activeNavId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpToNavPhase(item.id)}
                  className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border transition-colors duration-150 ${
                    isSelected
                      ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-blue-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={!prevNavPhase}
              onClick={() => prevNavPhase && jumpToNavPhase(prevNavPhase.id)}
              className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-40 text-xs font-bold text-slate-800 transition-colors duration-150"
            >
              {t('→ المرحلة السابقة', '← Previous Phase')}
            </button>
            <button
              type="button"
              disabled={!nextNavPhase}
              onClick={() => nextNavPhase && jumpToNavPhase(nextNavPhase.id)}
              className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-blue-700 disabled:opacity-40 text-xs font-bold text-white transition-colors duration-150"
            >
              {t('المرحلة التالية ←', 'Next Phase →')}
            </button>
          </div>
        </div>
      )}

      {subTab === 'hivebox' && (
        <div className="space-y-6">
          {/* Overview Banner with Dynamic Remaining Hours & Months */}
          <div className="glass-v5-blue rounded-3xl p-6 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-2 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={hiveboxData.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-white text-[11px] font-mono font-bold hover:bg-blue-700 transition-colors duration-150"
                  >
                    <GitBranch className="w-3 h-3" />
                    <span>yossefbelal1/Hivebox (Single Repo • PRs Only)</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={hiveboxData.officialSpecUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline"
                  >
                    <span>{t('المواصفة الرسمية', 'Official Spec')}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <h2 className="text-xl font-extrabold text-slate-900">{hiveboxData.title}</h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {hiveboxData.overview}
                </p>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-blue-100 min-w-[260px] space-y-2">
                <ProgressBar
                  value={metrics.hbPct}
                  label={t('إنجاز مراحل HiveBox (Canonical)', 'HiveBox Phases Progress (Canonical)')}
                  sublabel={
                    isArabic
                      ? `${metrics.hbDone}/${metrics.hbTotal} مرحلة مكتملة`
                      : `${metrics.hbDone}/${metrics.hbTotal} phases completed`
                  }
                  size="md"
                />
                <div className="text-[11px] text-slate-600 pt-1 border-t border-slate-100">
                  {isArabic ? (
                    <>
                      متبقي <span className="font-mono">{Math.max(0, hbForecast.remainingHours)}</span>{' '}
                      ساعة (حوالي{' '}
                      <span className="font-mono">{Math.max(0, hbForecast.remainingMonths)}</span>{' '}
                      شهر • {hbForecast.expectedMonthLabel})
                    </>
                  ) : (
                    <>
                      <span className="font-mono">{Math.max(0, hbForecast.remainingHours)}h</span>{' '}
                      remaining (~
                      <span className="font-mono">{Math.max(0, hbForecast.remainingMonths)}</span>{' '}
                      mo • {hbForecast.expectedMonthLabelEn || hbForecast.expectedMonthLabel})
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-blue-200/50 flex flex-wrap gap-1.5" dir="ltr">
              {(hiveboxData.architectureFlow || []).map((step) => (
                <span
                  key={step}
                  className="px-2.5 py-1 rounded-lg bg-white border border-blue-100 text-slate-700 font-mono text-[11px] font-semibold"
                >
                  {step}
                </span>
              ))}
            </div>
          </div>

          {/* Read-Only Canonical Kanban Board (Phases 1-6) */}
          <section className="glass-v5 rounded-3xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Kanban className="w-5 h-5 text-blue-600" />
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    {t(
                      'لوحة Kanban المعتمدة (Phases 1–6 • Read-Only)',
                      'Canonical Kanban Board (Phases 1–6 • Read-Only)'
                    )}
                  </h2>
                  <p className="text-[11px] text-slate-500">
                    {t(
                      'تُعرض الأعمدة تلقائياً من الحالة الرسمية في progress.json — اضغط على أي بطاقة لعرض تفاصيلها بالأسفل.',
                      'Columns are synced directly from progress.json — click any card to jump to its details below.'
                    )}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-[10px] font-bold text-slate-600">
                <Lock className="w-3 h-3" />
                <span>{t('للقراءة فقط', 'Read-Only')}</span>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(hiveboxData.kanbanBoard?.columns || []).map((col) => {
                const colPhases = hiveboxData.phases.filter(
                  (p) => resolveKanbanColumn(p) === col.id
                );

                return (
                  <div
                    key={col.id}
                    className={`rounded-2xl p-3.5 border space-y-3 ${
                      col.id === 'done'
                        ? 'bg-emerald-500/10 border-emerald-500/30'
                        : col.id === 'in_progress'
                        ? 'bg-blue-50 border-blue-200'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between px-1">
                      <div>
                        <div className="text-xs font-black text-slate-900">{col.title}</div>
                        <div className="text-[10px] text-slate-500">{col.subtitle}</div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-white border border-slate-200 font-mono text-[11px] font-bold text-slate-700">
                        {colPhases.length}
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {colPhases.map((phase) => {
                        const stats = getPhaseStats(phase);
                        return (
                          <div
                            key={phase.id}
                            className={`rounded-xl p-3 bg-white border shadow-xs space-y-2 ${
                              col.id === 'done'
                                ? 'border-s-4 border-emerald-500 border-emerald-200'
                                : 'border-slate-200'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => jumpToNavPhase(phase.id)}
                              className="text-start w-full space-y-1.5 group"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-mono text-[10px] font-bold">
                                  Phase {phase.phase}
                                </span>
                                <StatusBadge status={stats.canonicalStatus} type="canonical" />
                              </div>
                              <div className="text-xs font-extrabold text-slate-900 group-hover:text-blue-700 transition-colors duration-150">
                                {phase.title}
                              </div>
                            </button>

                            {stats.governanceNote && (
                              <div className="p-2 rounded-lg bg-amber-50 border border-amber-200 text-[10.5px] text-amber-900 flex items-start gap-1.5">
                                <ShieldAlert className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                                <span>
                                  <strong>
                                    {t('حوكمة', 'Governance')} ({stats.governanceNote.status}):
                                  </strong>{' '}
                                  {stats.governanceNote.note}
                                </span>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Expandable Phase Cards 1–6 with Inline Accordion & 5-Section Vertical Sequence */}
          <div className="space-y-4">
            {hiveboxData.phases.map((phase) => {
              const isOpen = !!openPhases[phase.id];
              const stats = getPhaseStats(phase);

              return (
                <div
                  id={`hivebox-phase-${phase.id}`}
                  key={phase.id}
                  className={`rounded-3xl border shadow-sm overflow-hidden transition-colors duration-150 ${
                    stats.isAllRequiredDone
                      ? 'bg-emerald-500/10 border-s-4 border-emerald-500 border-emerald-200'
                      : phase.phase <= 2
                      ? 'bg-white border-blue-300'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div
                    role="button"
                    tabIndex={0}
                    aria-expanded={isOpen}
                    onClick={() => {
                      setActiveNavId(phase.id);
                      setOpenPhases((prev) => ({ ...prev, [phase.id]: !prev[phase.id] }));
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveNavId(phase.id);
                        setOpenPhases((prev) => ({ ...prev, [phase.id]: !prev[phase.id] }));
                      }
                    }}
                    className="p-5 cursor-pointer hover:bg-slate-50 transition-colors duration-150 flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-lg bg-blue-50 text-blue-700 font-mono text-xs font-bold border border-blue-200/70">
                          Phase {phase.phase}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500">
                          {phase.moduleRef}
                        </span>
                        <StatusBadge status={stats.canonicalStatus} type="canonical" showEnglish />
                        {stats.governanceNote && (
                          <span
                            data-testid={`hivebox-governance-${phase.id}`}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-bold"
                          >
                            <ShieldAlert className="w-3 h-3 text-amber-600" />
                            <span>
                              {t('حوكمة:', 'Governance:')} {stats.governanceNote.status}
                            </span>
                          </span>
                        )}
                        {!stats.isAllRequiredDone && (
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-bold">
                            {t('مقدّر', 'Est.')}{' '}
                            <span className="font-mono">{stats.remainingHours}h</span>
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-extrabold text-slate-900">{phase.title}</h3>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {stats.completionDate && (
                        <span className="text-[11px] font-mono text-emerald-700 font-bold">
                          {stats.completionDate}
                        </span>
                      )}
                      <span className="inline-flex items-center px-3 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-bold">
                        {isOpen
                          ? t('إغلاق ▲', 'Hide ▲')
                          : t('عرض التفاصيل ▼', 'Show Details ▼')}
                      </span>
                    </div>
                  </div>

                  <div className={`accordion-content ${isOpen ? 'open' : ''}`}>
                    <div className="accordion-inner">
                      {isOpen && (
                        <>
                          {(stats.governanceNote || stats.canonicalNotes || stats.evidenceUrls.length > 0) && (
                            <div className="px-5 pt-4 pb-2 bg-slate-50/70 border-t border-slate-200 space-y-2 text-xs">
                              {stats.governanceNote && (
                                <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 flex items-start gap-2">
                                  <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                                  <div>
                                    <strong className="block">
                                      {t('ملاحظة حوكمة مستقلة', 'Independent Governance Note')} (
                                      {stats.governanceNote.status}):
                                    </strong>
                                    <span>{stats.governanceNote.note}</span>
                                  </div>
                                </div>
                              )}
                              {stats.canonicalNotes && (
                                <p className="text-[11px] text-slate-700 bg-white border border-slate-200 rounded-xl px-3 py-2">
                                  <strong>{t('سجل المرجع الرسمي: ', 'Canonical Ledger Note: ')}</strong>
                                  {stats.canonicalNotes}
                                </p>
                              )}
                              {stats.evidenceUrls.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                  {stats.evidenceUrls.map((url) => (
                                    <a
                                      key={url}
                                      href={url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-blue-200 text-[11px] font-mono font-bold text-blue-700 hover:bg-blue-50"
                                    >
                                      <span>Evidence</span>
                                      <ExternalLink className="w-3 h-3" />
                                    </a>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}

                          <FiveSectionTimeline
                            purpose={phase.purpose}
                            bestPractices={phase.bestPractices || []}
                            dependencies={phase.dependencies || []}
                            requiredTools={phase.requiredTools || []}
                            optionalEnhancements={phase.optionalEnhancements || []}
                            deliverables={phase.deliverables || []}
                            effortBreakdown={phase.effortBreakdown}
                            readOnly
                            isStepDone={() => stats.isAllRequiredDone}
                            exampleImplementation={phase.exampleImplementation}
                            verificationCommands={phase.verificationCommands || []}
                            acceptanceCriteria={phase.acceptanceCriteria || []}
                            definitionOfDone={phase.definitionOfDone}
                            commonFailures={phase.commonFailures || []}
                            resources={phase.resources || []}
                          />
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Separate Standalone Phase 7 Capstone Callout */}
          <section className="rounded-3xl bg-slate-900 text-white p-6 sm:p-8 border border-indigo-400/30 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/40 text-indigo-200 font-mono text-[11px] font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{capstoneData.badge} • NOT A HIVEBOX PHASE</span>
                </span>
                <h2 className="text-xl font-black">{capstoneData.title}</h2>
                <p className="text-xs text-slate-300">{capstoneData.repoHint}</p>
              </div>
              <button
                type="button"
                onClick={() => jumpToNavPhase('capstone')}
                className="px-4 py-2 rounded-xl bg-white text-slate-900 hover:bg-indigo-100 text-xs font-bold transition-colors duration-150"
              >
                {t('فتح لوحة Capstone المستقلة', 'Open Standalone Capstone Panel')}
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {capstoneData.whySeparate}
            </p>
          </section>
        </div>
      )}

      {subTab === 'capstone' && (
        <div className="glass-v5 rounded-3xl overflow-hidden border-2 border-indigo-200">
          <div
            role="button"
            tabIndex={0}
            aria-expanded={capstoneOpen}
            onClick={() => setCapstoneOpen((prev) => !prev)}
            className="p-6 sm:p-8 space-y-4 bg-white cursor-pointer hover:bg-slate-50/70 transition-colors duration-150"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-indigo-600 text-white text-[11px] font-mono font-bold">
                  {capstoneData.badge}
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold">
                  {t(
                    'مستقل تماماً عن HiveBox (Dedicated Separate Repo)',
                    'Completely Separate from HiveBox (Dedicated Separate Repo)'
                  )}
                </span>
              </div>

              <span className="inline-flex items-center px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold">
                {capstoneOpen ? t('إغلاق ▲', 'Hide ▲') : t('عرض التفاصيل ▼', 'Show Details ▼')}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              {capstoneData.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {capstoneData.subtitle}
            </p>
            <p className="text-xs text-blue-900 bg-blue-50 border border-blue-200 rounded-2xl p-4">
              {capstoneData.whySeparate}
            </p>

            <div
              onClick={(e) => e.stopPropagation()}
              className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <strong className="text-sm font-extrabold text-slate-900">
                  {capstoneData.autoteleBase.name}
                </strong>
                <a
                  href={capstoneData.autoteleBase.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-blue-600 hover:underline inline-flex items-center gap-1"
                >
                  <span>GitHub Repo</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <ul className="list-disc list-inside text-xs text-slate-700 space-y-1">
                {capstoneData.autoteleBase.upgrades.map((u) => (
                  <li key={u}>{u}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className={`accordion-content ${capstoneOpen ? 'open' : ''}`}>
            <div className="accordion-inner">
              {capstoneOpen && (
                <FiveSectionTimeline
                  purpose={capstoneData.purpose || capstoneData.subtitle}
                  bestPractices={capstoneData.bestPractices || []}
                  dependencies={capstoneData.dependencies || []}
                  requiredTools={
                    capstoneData.requiredTools ||
                    capstoneData.autoteleBase.stack
                  }
                  deliverables={capstoneData.deliverables || []}
                  effortBreakdown={capstoneData.effortBreakdown}
                  readOnly
                  isStepDone={() => Boolean(canonical?.hivebox?.capstone?.statusMeta?.isComplete)}
                  exampleImplementation={capstoneData.exampleImplementation}
                  verificationCommands={capstoneData.verificationCommands || []}
                  acceptanceCriteria={capstoneData.acceptanceCriteria || []}
                  definitionOfDone={capstoneData.definitionOfDone}
                  commonFailures={capstoneData.commonFailures || []}
                  resources={capstoneData.resources || []}
                />
              )}
            </div>
          </div>
        </div>
      )}

      {subTab === 'audit' && (
        <div className="space-y-3">
          {auditItems.map((item) => {
            const passed = appState.audit?.[item.id] !== false;
            return (
              <CompletedItemCard
                key={item.id}
                completed={passed}
                className="p-4 cursor-pointer"
                onClick={() => actions.toggleAudit(item.id)}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={passed}
                      onChange={() => actions.toggleAudit(item.id)}
                      onClick={(e) => e.stopPropagation()}
                      className="w-4 h-4 rounded text-blue-600"
                    />
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono text-[10px] font-bold">
                      {item.tool}
                    </span>
                    <span className="text-sm font-extrabold text-slate-900">{item.title}</span>
                  </div>
                  <p className="text-xs text-slate-600 ps-7">{item.whatYouDo}</p>
                </div>
              </CompletedItemCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
