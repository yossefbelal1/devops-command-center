import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clock,
  FolderGit2,
  Gauge,
  PlusCircle,
  ShieldAlert,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
  Minus,
  Award
} from 'lucide-react';
import { ROADMAP_META } from '../data/roadmapData';
import { HIVEBOX_DATA } from '../data/hiveboxData';
import { useLanguage } from '../context/LanguageContext';
import { localizeHiveboxData, localizeRoadmapMeta, localizeRoadmapModule } from '../i18n/localizeData';
import { ProgressBar } from '../components/ui/ProgressBar';
import { StatusBadge } from '../components/ui/StatusBadge';
import { CanonicalSyncBanner } from '../components/ui/CanonicalSyncBanner';
import { SkillRadarChart } from '../components/charts/SkillRadarChart';

const CONFIDENCE_BADGES = {
  High: {
    ar: 'ثقة عالية (High)',
    en: 'High Confidence',
    classes: 'bg-emerald-500/10 text-emerald-800 border-emerald-500/30'
  },
  Medium: {
    ar: 'ثقة متوسطة (Medium)',
    en: 'Medium Confidence',
    classes: 'bg-blue-50 text-blue-800 border-blue-200'
  },
  Low: {
    ar: 'ثقة مبدئية (Low)',
    en: 'Low Confidence',
    classes: 'bg-amber-50 text-amber-800 border-amber-200'
  }
};

export function DashboardPage({
  canonical,
  canonicalLoading = false,
  metrics,
  forecast,
  allTopics,
  topicsDueForReview = [],
  actions
}) {
  const { language, isArabic, t, enContent } = useLanguage();
  const ForwardArrow = isArabic ? ArrowLeft : ArrowRight;

  const roadmapMeta = useMemo(
    () => localizeRoadmapMeta(ROADMAP_META, language, enContent),
    [language, enContent]
  );
  const localizedHivebox = useMemo(
    () => localizeHiveboxData(HIVEBOX_DATA, language, enContent),
    [language, enContent]
  );

  const currentModuleId = canonical?.currentFocus?.currentModuleId || 'module-1';
  const nextTopic = useMemo(
    () =>
      (canonical?.currentFocus?.currentTopicId &&
        allTopics.find((tItem) => tItem.id === canonical.currentFocus.currentTopicId)) ||
      allTopics.find((tItem) => tItem.status === 'in_progress') ||
      allTopics.find((tItem) => tItem.status !== 'completed' && tItem.status !== 'done') ||
      allTopics[0],
    [allTopics, canonical]
  );

  const activeCanonicalItems = canonical?.currentFocus?.activeItems || [];
  const hb1 = canonical?.hivebox?.phasesById?.['hb-1'] || null;
  const nextHiveboxCanon = useMemo(() => {
    const phases = canonical?.hivebox?.phases || [];
    return (
      phases.find((p) => p.applicable !== false && !p.statusMeta?.isComplete) ||
      phases[phases.length - 1] ||
      null
    );
  }, [canonical]);

  const activeHiveboxMeta = useMemo(() => {
    const targetUiId = nextHiveboxCanon?.uiId || 'hb-1';
    return (
      localizedHivebox.phases.find((p) => p.id === targetUiId) || localizedHivebox.phases[0]
    );
  }, [nextHiveboxCanon, localizedHivebox]);

  const localizedModuleStats = useMemo(
    () =>
      (metrics.moduleStats || []).map((m) => {
        const loc = localizeRoadmapModule(m, language, enContent);
        return { ...m, title: loc.title };
      }),
    [metrics.moduleStats, language, enContent]
  );

  const radarData = useMemo(
    () =>
      localizedModuleStats.map((m) => ({
        label: `M${m.number}`,
        fullName: `Module ${m.number}: ${m.title}`,
        value: m.executionPct,
        masteryValue: m.masteryPct
      })),
    [localizedModuleStats]
  );

  const confidenceCfg = CONFIDENCE_BADGES[forecast.confidence] || CONFIDENCE_BADGES.Low;
  const confidenceLabel = isArabic ? confidenceCfg.ar : confidenceCfg.en;
  const TrendIcon =
    forecast.trend === 'Improving'
      ? TrendingUp
      : forecast.trend === 'Slower than expected'
      ? TrendingDown
      : Minus;
  const trendLabel =
    forecast.trend === 'Improving'
      ? t('في تحسن', 'Improving')
      : forecast.trend === 'Slower than expected'
      ? t('أبطأ من المتوقع', 'Slower than expected')
      : t('ثابت', 'Steady');

  const trendClasses =
    forecast.trend === 'Improving'
      ? 'bg-emerald-500/10 text-emerald-800 border-emerald-500/30'
      : forecast.trend === 'Slower than expected'
      ? 'bg-amber-50 text-amber-800 border-amber-200'
      : 'bg-slate-100 text-slate-700 border-slate-200';

  const deltaLabel =
    forecast.deltaHours === 0
      ? t('مطابق للخطة القياسية (0.0h)', 'On plan baseline (0.0h)')
      : forecast.deltaHours < 0
      ? t(
          `أسرع بـ ${Math.abs(forecast.deltaHours)}h عن الخطة`,
          `${Math.abs(forecast.deltaHours)}h ahead of plan`
        )
      : t(
          `أبطأ بـ ${forecast.deltaHours}h عن الخطة`,
          `${forecast.deltaHours}h behind plan`
        );

  const expectedRangeLabel =
    (isArabic ? forecast.expectedMonthRangeLabel : forecast.expectedMonthRangeLabelEn) ||
    forecast.expectedMonthRangeLabel ||
    forecast.expectedDateMax;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Canonical Read-Only Sync Banner */}
      <CanonicalSyncBanner
        canonical={canonical}
        loading={canonicalLoading}
        onRefresh={actions?.refreshCanonicalProgress}
      />

      {/* Executive Header */}
      <section className="glass-v5-blue rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-blue-200 text-blue-700 text-[11px] font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="font-mono">EXECUTIVE OVERVIEW • {roadmapMeta.targetRole}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            {t(
              `لوحة القيادة التنفيذية — ${roadmapMeta.studentName}`,
              `Executive Command Center — ${roadmapMeta.studentName}`
            )}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {isArabic
              ? canonical?.experienceSummary?.separation_note ||
                'تتبّع التقدّم الرسمي المعتمد (Official Roadmap % و Studied %) إلى جانب الساعات المحلية والتوقّع التكيفي للجاهزية.'
              : 'Track your verified official roadmap progress (Official Roadmap % and Studied %) alongside local logged study hours and adaptive readiness forecasts.'}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0">
          <div className="bg-white rounded-2xl p-3.5 border border-blue-100 min-w-[130px]">
            <div className="text-[11px] font-bold text-slate-500">
              {t('التقدّم الرسمي', 'Official Progress')}
            </div>
            <div className="text-2xl font-black font-mono text-blue-700 mt-0.5">
              {metrics.overallPct}%
            </div>
            <div className="text-[10px] text-slate-500">
              <span className="font-mono">
                {metrics.doneSubtasks}/{metrics.totalSubtasks}
              </span>{' '}
              {t('قسم', 'sections')} •{' '}
              <span className="font-mono">Studied {metrics.studiedPct || 0}%</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-3.5 border border-emerald-200/80 min-w-[130px]">
            <div className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-emerald-600" />
              <span>{t('Track B توسعة', 'Track B Extensions')}</span>
            </div>
            <div className="text-2xl font-black font-mono text-emerald-700 mt-0.5">
              {canonical?.extensions?.summary?.strictPct ?? 0}%
            </div>
            <div className="text-[10px] text-slate-500 font-mono">
              {canonical?.extensions?.summary?.completed ?? 0}/
              {canonical?.extensions?.summary?.total ?? 0} • Studied{' '}
              {canonical?.extensions?.summary?.studied ?? 0}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 min-w-[130px]">
            <div className="text-[11px] font-bold text-slate-500">
              {t('المدة المتبقية', 'Remaining Months')}
            </div>
            <div className="text-2xl font-black text-slate-900 mt-0.5">
              {isArabic ? (
                <>
                  حوالي <span className="font-mono">{Math.max(0, forecast.remainingMonths)}</span> شهر
                </>
              ) : (
                <>
                  ~<span className="font-mono">{Math.max(0, forecast.remainingMonths)}</span> mo
                </>
              )}
            </div>
            <div className="text-[10px] text-slate-500">
              {isArabic ? (
                <>
                  متبقي{' '}
                  <span className="font-mono">{Math.max(0, forecast.adaptiveExpectedHours)}</span>{' '}
                  ساعة
                </>
              ) : (
                <>
                  <span className="font-mono">{Math.max(0, forecast.adaptiveExpectedHours)}h</span>{' '}
                  remaining
                </>
              )}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-3.5 border border-indigo-200/80 min-w-[130px]">
            <div className="text-[11px] font-bold text-slate-500">
              {t('مشروع HiveBox', 'HiveBox Project')}
            </div>
            <div className="text-2xl font-black font-mono text-indigo-700 mt-0.5">
              {metrics.hbPct}%
            </div>
            <div className="text-[10px] text-slate-500">
              <span className="font-mono">
                {metrics.hbDone}/{metrics.hbTotal}
              </span>{' '}
              {t('مرحلة', 'phases')}
              {hb1?.governance_note
                ? ` • ${t('حوكمة P1', 'P1 Governance')}: ${hb1.governance_note.status}`
                : ''}
            </div>
          </div>
        </div>
      </section>

      {/* Top Grid: Immediate Next Action + Smart Dynamic ETA */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Immediate Next Action Card (Dynamically derived from Canonical State) */}
        <section className="lg:col-span-6 glass-v5 rounded-3xl p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600 text-white text-[11px] font-bold">
                <Target className="w-3.5 h-3.5" />
                <span>{t('التركيز الحالي من المرجع المعتمد', 'Current Canonical Focus')}</span>
              </span>
              {nextTopic && (
                <StatusBadge
                  status={nextTopic.canonicalStatus || nextTopic.status}
                  type={nextTopic.canonicalStatus ? 'canonical' : 'execution'}
                />
              )}
            </div>

            <div className="space-y-1">
              <h2 className="text-lg sm:text-xl font-black text-slate-900">
                {isArabic
                  ? canonical?.experienceSummary?.learning_stage ||
                    nextTopic?.title ||
                    'في انتظار المزامنة مع المرجع المعتمد'
                  : nextTopic?.title ||
                    canonical?.experienceSummary?.learning_stage ||
                    'Waiting for canonical progress sync'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {isArabic
                  ? canonical?.experienceSummary?.practical_implementation ||
                    nextTopic?.whatYouDo ||
                    'راجع الموديولات والملفات العملية المفتوحة في المسار الرسمي.'
                  : nextTopic?.whatYouDo ||
                    'Review the active modules and hands-on deliverables in the official roadmap.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                <div className="text-[11px] font-bold text-slate-500">
                  {t('الموضوع النشط', 'Active Topic')}
                </div>
                <div className="text-xs font-extrabold text-slate-900 truncate">
                  {nextTopic ? `${nextTopic.code} — ${nextTopic.title}` : t('غير محدد', 'Unassigned')}
                </div>
                <div className="text-[11px] text-blue-700">
                  {nextTopic ? (
                    <>
                      {t('المقدّر:', 'Estimated:')}{' '}
                      <span className="font-mono">
                        {nextTopic.hours}h ({nextTopic.estimatedMinutes}m)
                      </span>
                    </>
                  ) : (
                    '—'
                  )}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-200/70 space-y-1.5">
                <div className="text-[11px] font-bold text-blue-700 flex items-center gap-1">
                  <FolderGit2 className="w-3.5 h-3.5" />
                  <span>{t('مرحلة HiveBox التالية', 'Next HiveBox Phase')}</span>
                </div>
                <div className="text-xs font-extrabold text-slate-900 truncate">
                  {isArabic
                    ? nextHiveboxCanon?.title || activeHiveboxMeta?.title
                    : activeHiveboxMeta?.title || nextHiveboxCanon?.title}
                </div>
                <div className="text-[11px] text-slate-600 flex items-center gap-1.5 flex-wrap">
                  <span>{t('الحالة المعتمدة:', 'Canonical Status:')}</span>
                  <span className="font-mono font-bold">
                    {nextHiveboxCanon?.status || 'Not Started'}
                  </span>
                </div>
              </div>
            </div>

            {activeCanonicalItems.length > 0 && (
              <div className="pt-1 flex flex-wrap gap-1.5">
                {activeCanonicalItems.slice(0, 6).map((item) => (
                  <span
                    key={item.id}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white border border-slate-200 text-[11px] font-bold text-slate-700"
                  >
                    <span className="font-mono text-blue-700">{item.id}</span>
                    <StatusBadge status={item.status} type="canonical" />
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <Link
              to={`/roadmap?module=${encodeURIComponent(currentModuleId)}${
                nextTopic?.id ? `&topic=${encodeURIComponent(nextTopic.id)}` : ''
              }`}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors duration-150"
            >
              <span>
                {t('فتح تفاصيل', 'Open')} {nextTopic?.code || currentModuleId}
              </span>
              <ForwardArrow className="w-3.5 h-3.5" />
            </Link>

            <Link
              to={`/hivebox?phase=${encodeURIComponent(activeHiveboxMeta?.id || 'hb-1')}`}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold transition-colors duration-150"
            >
              <span>
                {t('فتح', 'Open')} HiveBox ({activeHiveboxMeta?.id?.toUpperCase() || 'HB'})
              </span>
              <ForwardArrow className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* Smart Dynamic ETA Card */}
        <section className="lg:col-span-6 glass-v5 rounded-3xl p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center">
                  <CalendarClock className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-extrabold text-slate-900">
                    {t('التوقّع الزمني الذكي (Smart Dynamic ETA)', 'Smart Dynamic ETA Forecast')}
                  </h2>
                  <p className="text-[11px] text-slate-500">
                    {t(
                      'يُخصم فوراً مع كل مهمة تنهيها ويُعاد حساب الشهور تلقائياً',
                      'Decrements automatically as you complete tasks and recalculates months dynamically'
                    )}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[11px] font-bold ${confidenceCfg.classes}`}
                >
                  <span>{confidenceLabel}</span>
                  <span className="font-mono">({forecast.observationCount})</span>
                </span>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[11px] font-bold ${trendClasses}`}
                >
                  <TrendIcon className="w-3.5 h-3.5" />
                  <span>{trendLabel}</span>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200/70">
                <div className="text-[11px] font-bold text-blue-700">
                  {t('الساعات المتبقية', 'Remaining Hours')}
                </div>
                <div className="text-xl font-black text-slate-900 mt-1">
                  <span className="font-mono">{Math.max(0, forecast.adaptiveExpectedHours)}</span>{' '}
                  {t('ساعة', 'hrs')}
                </div>
                <div className="text-[11px] text-slate-600 mt-0.5">
                  {t('النطاق:', 'Range:')}{' '}
                  <span className="font-mono">
                    {Math.max(0, forecast.adaptiveMinHours)}–{Math.max(0, forecast.adaptiveMaxHours)}
                  </span>{' '}
                  {t('ساعة', 'hrs')}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="text-[11px] font-bold text-slate-500">
                  {t('المدة المتبقية بالشهور', 'Remaining Months')}
                </div>
                <div className="text-xl font-black text-slate-900 mt-1">
                  {isArabic ? (
                    <>
                      حوالي <span className="font-mono">{Math.max(0, forecast.remainingMonths)}</span>{' '}
                      شهر
                    </>
                  ) : (
                    <>
                      ~<span className="font-mono">{Math.max(0, forecast.remainingMonths)}</span>{' '}
                      months
                    </>
                  )}
                </div>
                <div className="text-[11px] text-slate-600 mt-0.5">
                  (
                  <span className="font-mono">
                    {Math.max(0, forecast.remainingMonthsMin)}–
                    {Math.max(0, forecast.remainingMonthsMax)}
                  </span>{' '}
                  {t('شهر', 'mo')})
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30">
                <div className="text-[11px] font-bold text-emerald-800">
                  {t('الموعد المتوقع للجاهزية', 'Expected Readiness Date')}
                </div>
                <div className="text-sm font-black text-slate-900 mt-1.5">
                  {expectedRangeLabel}
                </div>
                <div className="text-[11px] font-mono text-emerald-800 mt-0.5">
                  {forecast.expectedDateMin} – {forecast.expectedDateMax}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <ProgressBar
              value={metrics.doneHours}
              max={metrics.totalHours || 1}
              label={t('تقدم الساعات المقدّرة', 'Estimated Hours Progress')}
              sublabel={
                isArabic
                  ? `${metrics.doneHours}h من ${metrics.totalHours}h • ${deltaLabel}`
                  : `${metrics.doneHours}h of ${metrics.totalHours}h • ${deltaLabel}`
              }
              size="md"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                {isArabic
                  ? `الوتيرة المعتمدة: ${forecast.effectiveWeeklyHours || forecast.targetWeeklyHours || 7.5} ساعة/أسبوع (1.5 ساعة × 5 أيام = حوالي 32.5 ساعة/شهر)`
                  : `Effective pace: ${forecast.effectiveWeeklyHours || forecast.targetWeeklyHours || 7.5}h/week (1.5h × 5 days ≈ 32.5h/month)`}
              </span>
              <Link to="/analytics" className="text-blue-600 font-bold hover:underline">
                {t('تفاصيل السرعة والساعات ←', 'Pace & Hours Details →')}
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* Canonical Needs Review / Governance Alert */}
      {topicsDueForReview.length > 0 && (
        <section className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0" />
            <div className="text-xs">
              <strong className="text-amber-900">
                {t(
                  'عناصر تحتاج مراجعة (Needs Review في المرجع المعتمد):',
                  'Items Needing Review (Canonical Needs Review):'
                )}
              </strong>{' '}
              <span className="text-amber-800">
                {topicsDueForReview.map((i) => i.title).slice(0, 3).join(' • ')}
                {topicsDueForReview.length > 3
                  ? isArabic
                    ? ` (+${topicsDueForReview.length - 3} أخرى)`
                    : ` (+${topicsDueForReview.length - 3} more)`
                  : ''}
              </span>
            </div>
          </div>
          <Link
            to="/roadmap"
            className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-colors duration-150"
          >
            {t('عرض التفاصيل', 'View Details')}
          </Link>
        </section>
      )}

      {/* Middle Grid: Crisp Smart Dynamic Forecast Action Card + Skill Radar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-6 glass-v5-blue rounded-3xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-sm">
                <Gauge className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  {t('بطاقة التوقع والتقدم الفوري', 'Dynamic Forecast & Pace Card')}
                </h2>
                <p className="text-[11px] text-slate-600">
                  {t(
                    'ملخص الساعات المتبقية، المدة بالشهور، وتاريخ الجاهزية لسوق العمل',
                    'Summary of remaining hours, months, and market readiness date'
                  )}
                </p>
              </div>
            </div>

            <Link
              to="/analytics"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-colors duration-150"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>{t('تسجيل ساعات مذاكرة إضافية', 'Log Extra Study Hours')}</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-white border border-blue-100 space-y-1">
              <div className="text-[11px] font-bold text-slate-500">
                {t('الساعات المتبقية', 'Remaining Hours')}
              </div>
              <div className="text-xl font-black text-blue-700">
                <span className="font-mono">
                  {Math.max(0, forecast.adaptiveMinHours)}–{Math.max(0, forecast.adaptiveMaxHours)}
                </span>{' '}
                {t('ساعة', 'hrs')}
              </div>
              <div className="text-[11px] text-slate-500">
                {t('المتوقع:', 'Expected:')}{' '}
                <strong className="text-slate-800">
                  <span className="font-mono">{Math.max(0, forecast.adaptiveExpectedHours)}</span>{' '}
                  {t('ساعة', 'hrs')}
                </strong>{' '}
                ({t('الأساس:', 'Baseline:')}{' '}
                <span className="font-mono">{Math.max(0, forecast.baselineRemainingHours)}</span>{' '}
                {t('ساعة', 'hrs')})
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-blue-100 space-y-1">
              <div className="text-[11px] font-bold text-slate-500">
                {t('المدة المتبقية بالشهور', 'Remaining Months')}
              </div>
              <div className="text-xl font-black text-emerald-700">
                {isArabic ? (
                  <>
                    حوالي <span className="font-mono">{Math.max(0, forecast.remainingMonths)}</span>{' '}
                    شهر
                  </>
                ) : (
                  <>
                    ~<span className="font-mono">{Math.max(0, forecast.remainingMonths)}</span>{' '}
                    months
                  </>
                )}
              </div>
              <div className="text-[11px] text-slate-600">
                {t('الموعد المتوقع للجاهزية:', 'Expected Date:')}{' '}
                <strong>{expectedRangeLabel}</strong>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="space-y-0.5">
              <div className="font-extrabold text-slate-900">
                {t('الساعات الأسبوعية المسجلة:', 'Logged Weekly Pace:')}{' '}
                <span className="font-mono">{forecast.rollingWeeklyHours}h</span>
                {t('/أسبوع', '/week')}
              </div>
              <div className="text-[11px] text-slate-500">
                {t('الهدف الأسبوعي المضبوط:', 'Configured weekly target:')}{' '}
                <span className="font-mono">{forecast.targetWeeklyHours}</span>{' '}
                {t('ساعة', 'hrs')} • {deltaLabel}
              </div>
            </div>
            <Link
              to="/resources"
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors duration-150"
            >
              {t('تعديل الوتيرة الأسبوعية', 'Adjust Weekly Pace')}
            </Link>
          </div>
        </section>

        <div className="lg:col-span-6">
          <SkillRadarChart
            data={radarData}
            title={t('رادار المهارات: التنفيذ مقابل الإتقان', 'Skill Radar: Execution vs. Mastery')}
            subtitle={t(
              'توزيع تقدمك وإتقانك عبر Modules 01–07',
              'Progress & mastery distribution across Modules 01–07'
            )}
          />
        </div>
      </div>

      {/* Quick Module Execution Snapshot */}
      <section className="glass-v5 rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-extrabold text-slate-900">
              {t('ملخص الموديولات السبعة', '7-Module Execution Snapshot')}
            </h3>
            <p className="text-[11px] text-slate-500">
              {t(
                'نظرة سريعة على الإنجاز والمتبقي بالساعات والشهور لكل موديول',
                'Quick overview of completion, remaining hours, and months per module'
              )}
            </p>
          </div>
          <Link
            to="/roadmap"
            className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
          >
            <span>{t('عرض الخارطة كاملة', 'View Full Roadmap')}</span>
            <ForwardArrow className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {localizedModuleStats.map((mod) => {
            const isDone = mod.canonicalStatus === 'Completed' || mod.masteryPct >= 100;
            const modForecast = forecast.moduleBreakdown?.find((m) => m.id === mod.id);

            return (
              <Link
                key={mod.id}
                to={`/roadmap?module=${encodeURIComponent(mod.id)}`}
                className={`rounded-2xl p-4 transition-colors duration-150 hover:shadow-md space-y-2.5 ${
                  isDone
                    ? 'bg-emerald-500/10 border-s-4 border-emerald-500 text-slate-900'
                    : 'bg-white border border-slate-200 hover:border-blue-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-blue-700">
                    Module {mod.number}
                  </span>
                  <StatusBadge status={mod.canonicalStatus || 'Not Started'} type="canonical" />
                </div>
                <div className="text-xs font-extrabold text-slate-900 line-clamp-1">
                  {mod.title}
                </div>
                <ProgressBar
                  value={mod.masteryPct}
                  size="sm"
                  showPercentage
                  sublabel={`${mod.doneSubtasks}/${mod.totalSubtasks} ${t('معتمد', 'verified')} • Studied ${mod.studiedPct || 0}%`}
                />
                {!isDone && modForecast && (
                  <div className="text-[10.5px] text-slate-500">
                    {isArabic ? (
                      <>
                        متبقي <span className="font-mono">{Math.max(0, modForecast.remainingHours)}</span>{' '}
                        ساعة (حوالي{' '}
                        <span className="font-mono">{Math.max(0, modForecast.remainingMonths)}</span>{' '}
                        شهر)
                      </>
                    ) : (
                      <>
                        <span className="font-mono">{Math.max(0, modForecast.remainingHours)}h</span>{' '}
                        remaining (~
                        <span className="font-mono">{Math.max(0, modForecast.remainingMonths)}</span>{' '}
                        mo)
                      </>
                    )}
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
