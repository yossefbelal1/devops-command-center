import React from 'react';
import {
  AlertTriangle,
  ExternalLink,
  Lock,
  RefreshCw,
  ShieldCheck
} from 'lucide-react';
import {
  CANONICAL_PIPELINE_URL,
  CANONICAL_PROGRESS_DOCS_URL
} from '../../services/canonicalProgressAdapter';
import { useLanguage } from '../../context/LanguageContext';

export function CanonicalSyncBanner({
  canonical,
  loading = false,
  onRefresh,
  compact = false
}) {
  const { t } = useLanguage();
  const syncMeta = canonical?.syncMeta || {};
  const available = Boolean(canonical?.available);
  const stale = Boolean(syncMeta.stale);
  const sourceLabel =
    syncMeta.source === 'github_pages'
      ? 'GitHub Pages (Canonical)'
      : syncMeta.source === 'github_raw'
      ? 'Raw GitHub Fallback'
      : syncMeta.source || 'Canonical Feed';

  if (loading && !available) {
    return (
      <div
        data-testid="canonical-sync-banner"
        className="rounded-2xl border border-blue-200 bg-blue-50/70 px-4 py-3 flex items-center justify-between gap-3 text-xs text-blue-900"
      >
        <div className="flex items-center gap-2 font-bold">
          <RefreshCw className="w-4 h-4 animate-spin text-blue-600 shrink-0" />
          <span>
            {t(
              'جارٍ تحميل حالة التقدّم المعتمدة (Canonical progress.json)...',
              'Loading canonical progress (progress.json)...'
            )}
          </span>
        </div>
      </div>
    );
  }

  if (!available) {
    return (
      <div
        data-testid="canonical-sync-banner"
        className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-rose-900"
      >
        <div className="flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <div className="font-extrabold">
              {t(
                'تعذّر تحميل التقدّم الرسمي المعتمد (Canonical Unavailable)',
                'Canonical Progress Unavailable'
              )}
            </div>
            <p className="text-[11px] text-rose-800">
              {syncMeta.error ||
                t(
                  'لا يمكن الوصول إلى مصدر progress.json المعتمد حالياً — الجلسات والملاحظات المحلية محفوظة بأمان ولن يتم تزييف الإكمال الرسمي.',
                  'Unable to reach the canonical progress.json feed right now — local study sessions and notes remain safely stored without faking official completion.'
                )}
            </p>
          </div>
        </div>
        {onRefresh && (
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white text-xs font-bold transition"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>{t('إعادة المحاولة', 'Retry')}</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      data-testid="canonical-sync-banner"
      className={`rounded-2xl border px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs ${
        stale
          ? 'border-amber-200 bg-amber-50 text-amber-950'
          : 'border-emerald-200 bg-emerald-50/70 text-slate-800'
      }`}
    >
      <div className="flex items-start gap-2.5 min-w-0">
        {stale ? (
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        ) : (
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
        )}
        <div className="space-y-0.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2 font-extrabold text-slate-900">
            <span className="inline-flex items-center gap-1">
              <Lock className="w-3 h-3 text-slate-600" />
              <span>
                {t(
                  'مرجع التقدّم الرسمي للقراءة فقط (Canonical Read-Only)',
                  'Canonical Progress Source (Read-Only)'
                )}
              </span>
            </span>
            <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 font-mono text-[10px] font-bold text-slate-700">
              {sourceLabel}
            </span>
            {syncMeta.cached && (
              <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 font-mono text-[10px] text-slate-600">
                {stale ? 'Stale Cache' : 'Cached'}
              </span>
            )}
            {canonical.lastUpdated && (
              <span className="font-mono text-[10px] text-slate-600">
                Updated: {canonical.lastUpdated}
              </span>
            )}
          </div>
          {!compact && (
            <p className="text-[11px] text-slate-600 leading-relaxed">
              {stale && syncMeta.error ? `${syncMeta.error} — ` : ''}
              {t(
                'الحالة الرسمية للمسار، الأقسام، HiveBox، والكويزات تُحدّث حصرياً عبر ',
                'Official completion for Roadmap, Sections, HiveBox, and Quizzes is updated exclusively via the '
              )}
              <a
                href={CANONICAL_PIPELINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-blue-700 hover:underline inline-flex items-center gap-0.5"
              >
                <span>
                  {t(
                    'خط أنابيب sre-dev-roadmap المعتمد',
                    'sre-dev-roadmap canonical pipeline'
                  )}
                </span>
                <ExternalLink className="w-3 h-3" />
              </a>{' '}
              {t(
                '(الجلسات، المؤقت، الملاحظات، والهدف الأسبوعي تبقى محلية).',
                '(study sessions, timer, notes, and weekly pace remain local).'
              )}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <a
          href={CANONICAL_PROGRESS_DOCS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-blue-300 text-slate-700 text-[11px] font-bold transition"
        >
          <span>{t('سجل الأدلة', 'Evidence Log')}</span>
          <ExternalLink className="w-3 h-3" />
        </a>
        {onRefresh && (
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-blue-700 disabled:opacity-50 text-white text-[11px] font-bold transition"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>{t('تحديث المرجع', 'Refresh Feed')}</span>
          </button>
        )}
      </div>
    </div>
  );
}
