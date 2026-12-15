import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Edit3,
  ExternalLink,
  Gauge,
  PlusCircle,
  Star,
  Trash2,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';
import {
  FORECAST_CATEGORIES,
  FORECAST_DIFFICULTIES,
  getCategoryLabel,
  getDifficultyLabel
} from '../services/adaptiveForecast';
import { useLanguage } from '../context/LanguageContext';
import { localizeRoadmapModule } from '../i18n/localizeData';
import { ProgressBar } from '../components/ui/ProgressBar';
import { StatusBadge } from '../components/ui/StatusBadge';
import { EmptyState } from '../components/ui/EmptyState';
import { ForecastTrendChart } from '../components/charts/ForecastTrendChart';
import { SessionLogModal } from '../components/timer/SessionLogModal';

const CONFIDENCE_CLASS = {
  High: 'bg-emerald-500/10 text-emerald-800 border-emerald-500/30',
  Medium: 'bg-blue-50 text-blue-800 border-blue-200',
  Low: 'bg-slate-100 text-slate-600 border-slate-200'
};

export function AnalyticsPage({
  appState,
  canonical,
  metrics,
  forecast,
  allTopics = [],
  actions
}) {
  const { language, isArabic, t, enContent } = useLanguage();
  const ForwardArrow = isArabic ? ArrowLeft : ArrowRight;
  const [editingSession, setEditingSession] = useState(null);
  const [manualModalOpen, setManualModalOpen] = useState(false);

  const sessions = appState.studySessions || [];
  const expectedRangeLabel =
    (isArabic ? forecast.expectedMonthRangeLabel : forecast.expectedMonthRangeLabelEn) ||
    forecast.expectedMonthRangeLabel ||
    forecast.expectedDateMax;

  const totals = useMemo(() => {
    let activeMins = 0;
    let pausedMins = 0;
    let validCount = 0;
    let interruptedCount = 0;

    for (const s of sessions) {
      activeMins += Number(s.actualActiveMinutes) || Math.round((Number(s.hours) || 0) * 60);
      pausedMins += Number(s.pausedMinutes) || 0;
      if (s.interrupted) interruptedCount++;
      else validCount++;
    }

    return {
      totalActiveHours: (activeMins / 60).toFixed(1),
      totalPausedMins: pausedMins,
      validCount,
      interruptedCount
    };
  }, [sessions]);

  // Build full matrix of active or observed (category, difficulty) velocity buckets
  const velocityRows = useMemo(() => {
    const map = forecast?.bucketVelocities || {};
    const keys = new Set(Object.keys(map));
    const rows = [];

    for (const cat of FORECAST_CATEGORIES) {
      for (const diff of FORECAST_DIFFICULTIES) {
        const key = `${cat}::${diff}`;
        if (keys.has(key)) {
          rows.push(map[key]);
        }
      }
    }

    // Include any extra keys if present
    for (const [key, val] of Object.entries(map)) {
      if (!rows.some((r) => r.key === key)) {
        rows.push(val);
      }
    }

    return rows.sort((a, b) => (b.n || 0) - (a.n || 0));
  }, [forecast]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-blue-600 font-bold">
            ADAPTIVE FORECAST VELOCITY &amp; TELEMETRY
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            {t('التحليلات وتاريخ جلسات المذاكرة', 'Analytics & Study Session History')}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setManualModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-colors duration-150"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{t('تسجيل ساعات مذاكرة إضافية', 'Log Extra Study Hours')}</span>
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-v5 rounded-2xl p-4 space-y-1">
          <div className="text-[11px] font-bold text-slate-500">
            {t('إجمالي الساعات النشطة', 'Total Active Hours')}
          </div>
          <div className="text-2xl font-black font-mono text-blue-700">
            {totals.totalActiveHours}h
          </div>
          <div className="text-[11px] text-slate-500">
            {t('مستبعد التوقف:', 'Paused excluded:')}{' '}
            <span className="font-mono">{totals.totalPausedMins}</span> {t('دقيقة', 'min')}
          </div>
        </div>

        <div className="glass-v5 rounded-2xl p-4 space-y-1">
          <div className="text-[11px] font-bold text-slate-500">
            {t('الساعات المتبقية', 'Remaining Hours')}
          </div>
          <div className="text-2xl font-black text-slate-900">
            <span className="font-mono">{Math.max(0, forecast.adaptiveExpectedHours)}</span>{' '}
            {t('ساعة', 'hrs')}
          </div>
          <div className="text-[11px] text-slate-500">
            {t('النطاق:', 'Range:')}{' '}
            <span className="font-mono">
              {Math.max(0, forecast.adaptiveMinHours)}–{Math.max(0, forecast.adaptiveMaxHours)}
            </span>{' '}
            {t('ساعة', 'hrs')} ({t('الأساس:', 'Base:')}{' '}
            <span className="font-mono">{Math.max(0, forecast.baselineRemainingHours)}h</span>)
          </div>
        </div>

        <div className="glass-v5 rounded-2xl p-4 space-y-1">
          <div className="text-[11px] font-bold text-slate-500">
            {t('المدة المتبقية بالشهور', 'Remaining Months')}
          </div>
          <div className="text-2xl font-black text-emerald-700">
            {isArabic ? (
              <>
                حوالي <span className="font-mono">{Math.max(0, forecast.remainingMonths)}</span> شهر
              </>
            ) : (
              <>
                ~<span className="font-mono">{Math.max(0, forecast.remainingMonths)}</span> months
              </>
            )}
          </div>
          <div className="text-[11px] text-slate-600">{expectedRangeLabel}</div>
        </div>

        <div className="glass-v5 rounded-2xl p-4 space-y-1">
          <div className="text-[11px] font-bold text-slate-500">
            {t('المعدل الأسبوعي والجلسات', 'Weekly Pace & Sessions')}
          </div>
          <div className="text-2xl font-black font-mono text-indigo-700">
            {forecast.rollingWeeklyHours}h/w
          </div>
          <div className="text-[11px] text-slate-500">
            <span className="font-mono">{totals.validCount}</span> {t('صالحة', 'valid')} •{' '}
            <span className="font-mono">{totals.interruptedCount}</span>{' '}
            {t('متقطعة', 'interrupted')}
          </div>
        </div>
      </div>

      {/* Forecast Trend Chart */}
      <ForecastTrendChart forecast={forecast} sessions={sessions} />

      {/* Concise Visual Progress Rows across Modules (NO walls of text, NO strikethrough) */}
      <section className="glass-v5 rounded-3xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              {t(
                'صفوف التقدّم المختصرة للموديولات (Canonical)',
                'Canonical Module Progress Summary'
              )}
            </h2>
            <p className="text-xs text-slate-500">
              {t(
                'الإنجاز الرسمي المعتمد مقابل نسبة الدراسة عبر الموديولات السبعة',
                'Official verified completion vs. studied percentage across all 7 modules'
              )}{' '}
              (
              {canonical?.available
                ? t('قراءة فقط من progress.json', 'Read-only from progress.json')
                : t('في انتظار المزامنة', 'Waiting for sync')}
              )
            </p>
          </div>
          <Link
            to="/roadmap"
            className="text-xs font-bold text-blue-600 hover:underline inline-flex items-center gap-1"
          >
            <span>{t('عرض المسار', 'View Roadmap')}</span>
            <ForwardArrow className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="space-y-2.5">
          {(metrics.moduleStats || []).map((rawMod) => {
            const mod = {
              ...rawMod,
              title: localizeRoadmapModule(rawMod, language, enContent).title
            };
            const isComplete = mod.canonicalStatus === 'Completed' || mod.masteryPct >= 100;
            const modForecast = forecast.moduleBreakdown?.find((m) => m.id === mod.id);

            return (
              <div
                key={mod.id}
                className={`rounded-2xl p-4 transition-all ${
                  isComplete
                    ? 'bg-emerald-500/10 border-s-4 border-emerald-500 text-slate-900'
                    : 'bg-white border border-slate-200/80'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 font-mono text-xs font-bold shrink-0">
                      M{mod.number}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-extrabold text-slate-900 truncate">
                        {mod.title}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        <span className="font-mono">
                          {mod.doneSubtasks}/{mod.totalSubtasks}
                        </span>{' '}
                        {t('قسم معتمد', 'verified')} •{' '}
                        <span className="font-mono">Studied {mod.studiedPct || 0}%</span>
                        {modForecast && modForecast.adaptiveExpectedHours > 0
                          ? isArabic
                            ? ` • متبقي ${Math.max(0, modForecast.remainingHours ?? modForecast.adaptiveExpectedHours)} ساعة (حوالي ${Math.max(0, modForecast.remainingMonths ?? 0)} شهر)`
                            : ` • ${Math.max(0, modForecast.remainingHours ?? modForecast.adaptiveExpectedHours)}h remaining (~${Math.max(0, modForecast.remainingMonths ?? 0)} mo)`
                          : ''}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 md:w-72 shrink-0">
                    <ProgressBar value={mod.masteryPct} size="sm" className="flex-1" />
                    <StatusBadge
                      status={mod.canonicalStatus || 'Not Started'}
                      type="canonical"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Adaptive Forecast Velocity Table by (category, difficulty) */}
      <section className="glass-v5 rounded-3xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Gauge className="w-5 h-5 text-blue-600" />
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                {t(
                  'جدول معاملات السرعة المستقلة (Category × Difficulty)',
                  'Independent Velocity Multipliers (Category × Difficulty)'
                )}
              </h2>
              <p className="text-xs text-slate-500">
                {t(
                  'كل خانة مستقلة تماماً — سرعة الفيديوهات لا تؤثر أبداً على اللابات أو البرمجة أو المشاريع.',
                  'Every bucket is completely isolated — video pacing never skews labs, coding, or project estimates.'
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-start border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] font-bold text-slate-500">
                <th className="py-2.5 px-3">{t('التصنيف (Category)', 'Category')}</th>
                <th className="py-2.5 px-3">{t('الصعوبة (Difficulty)', 'Difficulty')}</th>
                <th className="py-2.5 px-3">{t('العينات (N)', 'Samples (N)')}</th>
                <th className="py-2.5 px-3">{t('السرعة الفعلية', 'Effective Velocity')}</th>
                <th className="py-2.5 px-3">{t('السرعة الخام', 'Raw Velocity')}</th>
                <th className="py-2.5 px-3">{t('الثقة', 'Confidence')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {velocityRows.map((row) => (
                <tr key={row.key} className="hover:bg-slate-50/70 transition">
                  <td className="py-3 px-3 font-bold text-slate-900">
                    {getCategoryLabel(row.category, language)}
                    <span className="font-mono text-[10px] text-slate-400 ms-1.5">
                      ({row.category})
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-700 font-semibold">
                    {getDifficultyLabel(row.difficulty, language)}
                  </td>
                  <td className="py-3 px-3 font-bold text-slate-800">
                    <span className="font-mono">{row.n}</span>
                    {row.interruptedCount > 0 && (
                      <span className="text-[10px] text-amber-600 ms-1">
                        (+{row.interruptedCount} {t('متقطعة', 'interrupted')})
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3 font-mono font-black text-blue-700">
                    {Number(row.effectiveVelocity).toFixed(2)}x
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-500">
                    {Number(row.rawVelocity).toFixed(2)}x
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${
                        CONFIDENCE_CLASS[row.confidence] || CONFIDENCE_CLASS.Low
                      }`}
                    >
                      {row.confidence}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Study Session History with Edit, Mark Interrupted, and Delete */}
      <section className="glass-v5 rounded-3xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              {t(`سجل جلسات المذاكرة (${sessions.length})`, `Study Session History (${sessions.length})`)}
            </h2>
            <p className="text-xs text-slate-500">
              {t(
                'يمكنك تعديل أي جلسة، تعليمها كمتقطعة (Interrupted)، أو حذفها — ويُعاد بناء نموذج التوقع تلقائياً.',
                'Edit any session, mark it as interrupted, or delete it — the adaptive forecast recalculates automatically.'
              )}
            </p>
          </div>
        </div>

        {sessions.length === 0 ? (
          <EmptyState
            icon={Activity}
            title={t('لا توجد جلسات مذاكرة مسجلة بعد', 'No study sessions logged yet')}
            description={t(
              'ابدأ مؤقت المذاكرة من الرئيسية أو أضف جلسة يدوية ليتعلّم نموذج التوقع سرعتك الحقيقية.',
              'Start the study timer from the bar or log a manual session so the adaptive model can learn your real pace.'
            )}
            actionLabel={t('تسجيل أول جلسة يدوية', 'Log First Manual Session')}
            onAction={() => setManualModalOpen(true)}
          />
        ) : (
          <div className="space-y-3">
            {sessions.map((sess) => {
              const activeMins =
                Number(sess.actualActiveMinutes) || Math.round((Number(sess.hours) || 0) * 60);
              const pausedMins = Number(sess.pausedMinutes) || 0;
              const estMins = Number(sess.estimatedMinutes) || 0;
              const isInterrupted = Boolean(sess.interrupted);

              return (
                <div
                  key={sess.id}
                  className={`rounded-2xl p-4 border transition ${
                    isInterrupted
                      ? 'bg-amber-50/50 border-amber-200'
                      : 'bg-white border-slate-200/80'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] text-slate-500">
                          {sess.date || String(sess.completedAt || '').slice(0, 10)}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[10px] font-bold">
                          {getCategoryLabel(sess.category, language)}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-bold">
                          {getDifficultyLabel(sess.difficulty, language)}
                        </span>
                        {isInterrupted ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[10px] font-bold">
                            <AlertTriangle className="w-3 h-3" />
                            <span>{t('متقطعة (مستبعدة)', 'Interrupted (Excluded)')}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-800 text-[10px] font-bold">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            <span>{t('جلسة صالحة', 'Valid Session')}</span>
                          </span>
                        )}
                      </div>

                      <div className="text-sm font-extrabold text-slate-900 truncate">
                        {sess.topicTitle || sess.topic || t('جلسة مذاكرة', 'Study Session')}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-600">
                        <span className="inline-flex items-center gap-1 text-blue-700 font-bold">
                          <Clock className="w-3 h-3" />
                          <span>{t('نشط:', 'Active:')}</span>
                          <span className="font-mono">{activeMins}m</span>
                        </span>
                        {pausedMins > 0 && (
                          <span className="text-amber-700">
                            {t('توقف:', 'Paused:')} <span className="font-mono">{pausedMins}m</span>
                          </span>
                        )}
                        {estMins > 0 && (
                          <span>
                            {t('مقدّر:', 'Est:')} <span className="font-mono">{estMins}m</span>
                          </span>
                        )}
                        <span className="inline-flex items-center gap-0.5 text-amber-600">
                          <Star className="w-3 h-3 fill-current" />
                          <span>{t('ثقة:', 'Confidence:')}</span>
                          <span className="font-mono">{sess.confidence || 3}/5</span>
                        </span>
                        {sess.evidenceUrl && (
                          <a
                            href={sess.evidenceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-blue-600 hover:underline font-sans font-bold"
                          >
                            <span>{t('رابط الإثبات', 'Evidence Link')}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>

                      {(sess.note || sess.notes) && (
                        <p className="text-xs text-slate-600 pt-1">
                          {sess.note || sess.notes}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setEditingSession(sess)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>{t('تعديل', 'Edit')}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => actions.toggleSessionInterrupted(sess.id)}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                          isInterrupted
                            ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200'
                        }`}
                      >
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>
                          {isInterrupted
                            ? t('اعتماد كصالحة', 'Mark Valid')
                            : t('تعليم كمتقطعة', 'Mark Interrupted')}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => actions.deleteSession(sess.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{t('حذف', 'Delete')}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Edit Session Modal */}
      <SessionLogModal
        isOpen={Boolean(editingSession)}
        mode="manual"
        onClose={() => setEditingSession(null)}
        topics={allTopics}
        initialData={editingSession || {}}
        onSubmit={(payload) => {
          if (editingSession) {
            actions.updateSession(editingSession.id, payload);
            setEditingSession(null);
          }
        }}
      />

      {/* Add Manual Session Modal */}
      <SessionLogModal
        isOpen={manualModalOpen}
        mode="manual"
        onClose={() => setManualModalOpen(false)}
        topics={allTopics}
        onSubmit={(payload) => {
          actions.logManualSession(payload);
          setManualModalOpen(false);
        }}
      />
    </div>
  );
}
