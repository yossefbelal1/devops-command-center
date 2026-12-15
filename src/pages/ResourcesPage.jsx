import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  Database,
  Download,
  ExternalLink,
  FileJson,
  FolderGit2,
  Globe,
  RotateCcw,
  Save,
  Search,
  ShieldCheck,
  Upload
} from 'lucide-react';
import { ROADMAP_META } from '../data/roadmapData';
import { RESOURCES_CATALOG, RESOURCE_CATEGORIES } from '../data/resourcesData';
import { useLanguage } from '../context/LanguageContext';
import { localizeResources, localizeRoadmapMeta } from '../i18n/localizeData';
import { EmptyState } from '../components/ui/EmptyState';

export function ResourcesPage({ appState, actions }) {
  const { language, isArabic, t, enContent } = useLanguage();
  const [searchParams] = useSearchParams();
  const [weeklyTarget, setWeeklyTarget] = useState(
    String(appState.targetWeeklyHours || appState.weeklyStudyHours || 7.5)
  );
  const [targetSavedMsg, setTargetSavedMsg] = useState('');
  const [backupPreview, setBackupPreview] = useState(null);
  const [backupStatus, setBackupStatus] = useState(null);
  const [resourceQuery, setResourceQuery] = useState(searchParams.get('q') || '');
  const [providerFilter, setProviderFilter] = useState('all');
  const [moduleFilter, setModuleFilter] = useState('all');

  useEffect(() => {
    const qParam = searchParams.get('q');
    if (qParam !== null) setResourceQuery(qParam);
  }, [searchParams]);

  const roadmapMeta = useMemo(
    () => localizeRoadmapMeta(ROADMAP_META, language, enContent),
    [language, enContent]
  );

  const localizedCatalog = useMemo(
    () => localizeResources(RESOURCES_CATALOG, language, enContent),
    [language, enContent]
  );

  const moduleNumbers = ['01', '02', '03', '04', '05', '06', '07'];

  const filteredResources = useMemo(() => {
    const q = resourceQuery.trim().toLowerCase();
    return localizedCatalog.filter((r) => {
      if (providerFilter !== 'all' && r.provider !== providerFilter) return false;
      if (moduleFilter !== 'all' && r.moduleNumber !== moduleFilter) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.provider.toLowerCase().includes(q) ||
        (r.instructor || '').toLowerCase().includes(q) ||
        (r.description || '').toLowerCase().includes(q) ||
        (r.tags || []).some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [localizedCatalog, resourceQuery, providerFilter, moduleFilter]);

  const formatResourceLang = (langLabel) => {
    if (isArabic) return langLabel;
    if (!langLabel) return 'English';
    if (langLabel === 'عربي') return 'Arabic';
    if (langLabel === 'إنجليزي') return 'English';
    if (langLabel.includes('عربي') && langLabel.includes('إنجليزي')) return 'Arabic / English';
    return langLabel;
  };

  const handleSaveWeeklyTarget = (e) => {
    e.preventDefault();
    actions.setTargetWeeklyHours(weeklyTarget);
    setTargetSavedMsg(t('تم حفظ الهدف الأسبوعي بنجاح.', 'Weekly study target saved successfully.'));
    setTimeout(() => setTargetSavedMsg(''), 3000);
  };

  const handleFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBackupStatus(null);
    const preview = await actions.previewBackup(file);
    setBackupPreview({ ...preview, fileName: file.name });
    e.target.value = '';
  };

  const handleConfirmRestore = async () => {
    if (!backupPreview || !backupPreview.valid) return;
    const res = await actions.restoreBackup(backupPreview);
    if (res.ok) {
      setBackupStatus({
        ok: true,
        message: isArabic
          ? `تمت الاستعادة بنجاح (${res.counts?.totalRecords || 0} سجل) وتم تحديث كل المخازن في IndexedDB.`
          : `Restore succeeded (${res.counts?.totalRecords || 0} records) and all IndexedDB stores were updated.`
      });
      setBackupPreview(null);
    } else {
      setBackupStatus({
        ok: false,
        message:
          res.errors?.join(' ') ||
          t('فشلت عملية الاستعادة وتم التراجع بأمان.', 'Restore failed and rolled back safely.')
      });
    }
  };

  const handleReset = async () => {
    if (
      window.confirm(
        t(
          'هل أنت متأكد من إعادة ضبط كل البيانات والجلسات في IndexedDB إلى الوضع الافتراضي؟',
          'Are you sure you want to reset all data and sessions in IndexedDB to defaults?'
        )
      )
    ) {
      await actions.resetAll();
      setBackupPreview(null);
      setBackupStatus({
        ok: true,
        message: t(
          'تمت إعادة ضبط قاعدة البيانات إلى الحالة الافتراضية.',
          'Database reset to default state.'
        )
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <span className="text-[11px] font-mono uppercase tracking-widest text-blue-600 font-bold">
          CURATED RESOURCES CATALOG, SETTINGS &amp; JSON BACKUP/RESTORE
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
          {t(
            'مكتبة المصادر والإعدادات والنسخ الاحتياطي',
            'Resources Library, Settings & Backup'
          )}
        </h1>
      </div>

      {/* Curated Resources Catalog with Module & Provider Filters */}
      <section className="glass-v5 rounded-3xl p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Bookmark className="w-5 h-5 text-blue-600" />
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                {isArabic
                  ? `دليل المصادر والكورسات المعتمدة (${filteredResources.length} من ${RESOURCES_CATALOG.length})`
                  : `Curated Courses & Resources Directory (${filteredResources.length} of ${RESOURCES_CATALOG.length})`}
              </h2>
              <p className="text-xs text-slate-500">
                {t(
                  'مجمّعة بدقة حسب الموديولات السبعة ومزوّدي المحتوى المعتمدين في الخطة',
                  'Organized across all 7 roadmap modules and verified content providers'
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={resourceQuery}
                onChange={(e) => setResourceQuery(e.target.value)}
                placeholder={t(
                  'ابحث بالاسم، المدرب، أو الوسم...',
                  'Search by title, instructor, or tag...'
                )}
                className="ps-8 pe-3 py-2 rounded-xl border border-slate-200 bg-white text-xs w-56 focus:outline-none focus:border-blue-500"
              />
            </div>

            <select
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value)}
              aria-label={t('تصفية حسب الموديول', 'Filter by module')}
              className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700"
            >
              <option value="all">{t('كل الموديولات (01–07)', 'All Modules (01–07)')}</option>
              {moduleNumbers.map((num) => (
                <option key={num} value={num}>
                  Module {num}
                </option>
              ))}
            </select>

            <select
              value={providerFilter}
              onChange={(e) => setProviderFilter(e.target.value)}
              aria-label={t('تصفية حسب المزود', 'Filter by provider')}
              className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700"
            >
              <option value="all">{t('كل المزودين', 'All Providers')}</option>
              {RESOURCE_CATEGORIES.map((prov) => (
                <option key={prov} value={prov}>
                  {prov}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Provider Quick Pills */}
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setProviderFilter('all')}
            className={`px-3 py-1 rounded-full text-xs font-bold border transition ${
              providerFilter === 'all'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {t('الكل', 'All')} ({RESOURCES_CATALOG.length})
          </button>
          {RESOURCE_CATEGORIES.map((prov) => (
            <button
              key={prov}
              type="button"
              onClick={() => setProviderFilter(prov)}
              className={`px-3 py-1 rounded-full text-xs font-bold border transition ${
                providerFilter === prov
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {prov}
            </button>
          ))}
        </div>

        {filteredResources.length === 0 ? (
          <EmptyState
            icon={Bookmark}
            title={t('لا توجد مصادر مطابقة للفلتر الحالي', 'No resources match the current filters')}
            description={t(
              'جرّب تغيير الموديول أو مسح كلمة البحث.',
              'Try changing the module filter or clearing your search query.'
            )}
            actionLabel={t('إعادة ضبط الفلاتر', 'Reset Filters')}
            onAction={() => {
              setResourceQuery('');
              setProviderFilter('all');
              setModuleFilter('all');
            }}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredResources.map((res) => (
              <a
                key={res.id}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-blue-300 hover:shadow-sm transition flex flex-col justify-between gap-3 group"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[10px] font-mono font-bold">
                      {res.provider}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold">
                        <Globe className="w-2.5 h-2.5" />
                        {formatResourceLang(res.language)}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-slate-500">
                        M{res.moduleNumber} • {res.topicCode}
                      </span>
                    </div>
                  </div>

                  <div className="text-xs sm:text-sm font-extrabold text-slate-900 group-hover:text-blue-700 transition">
                    {res.title}
                  </div>
                  {res.instructor && (
                    <div className="text-[11px] font-semibold text-indigo-700">
                      {res.instructor}
                    </div>
                  )}
                  {res.description && (
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      {res.description}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                  <div className="flex flex-wrap gap-1">
                    {(res.tags || []).slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-1.5 py-0.5 rounded bg-slate-50 text-[10px] font-mono text-slate-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 shrink-0">
                    <span>{t('فتح', 'Open')}</span>
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>

      {/* Portfolio Repositories */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {roadmapMeta.portfolioRepos.map((repo) => (
          <a
            key={repo.name}
            href={repo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-v5 rounded-2xl p-5 hover:border-blue-300 transition flex items-start justify-between gap-3"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                <FolderGit2 className="w-4 h-4 text-blue-600" />
                <span>{repo.name}</span>
              </div>
              <p className="text-xs text-slate-600">{repo.desc}</p>
            </div>
            <ExternalLink className="w-4 h-4 text-blue-600 shrink-0 mt-1" />
          </a>
        ))}
      </section>

      {/* Settings & JSON Backup/Restore Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-5 glass-v5 rounded-3xl p-6 space-y-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                {t('إعدادات الخطة والتخزين', 'Study Plan & Storage Settings')}
              </h2>
              <p className="text-[11px] text-slate-500">
                IndexedDB (
                {appState.migratedFrom
                  ? `${t('مُرحّل من', 'migrated from')} ${appState.migratedFrom}`
                  : 'devops_command_center_db'}
                )
              </p>
            </div>
          </div>

          <form onSubmit={handleSaveWeeklyTarget} className="space-y-3">
            <label className="text-xs font-bold text-slate-700 block">
              {t(
                'الساعات الأسبوعية المستهدفة (7.5 ساعة/أسبوع — 1.5 ساعة × 5 أيام = حوالي 32.5 ساعة/شهر)',
                'Target Weekly Study Hours (7.5h/week — 1.5h × 5 days ≈ 32.5h/month)'
              )}
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                dir="ltr"
                min="1"
                max="80"
                step="0.5"
                value={weeklyTarget}
                onChange={(e) => setWeeklyTarget(e.target.value)}
                className="w-28 px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm font-mono font-bold text-slate-900 focus:outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{t('حفظ الوتيرة', 'Save Pace')}</span>
              </button>
            </div>
            {targetSavedMsg && (
              <p className="text-xs font-bold text-emerald-700">{targetSavedMsg}</p>
            )}
          </form>

          <div className="pt-3 border-t border-slate-200/80 space-y-2">
            <div className="text-xs font-bold text-slate-700">
              {t('ملخص السجلات الحالية', 'Current Local Records Summary')}
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70">
                {t('مواضيع متابعة:', 'Tracked topics:')}{' '}
                <span className="font-mono font-bold">
                  {Object.keys(appState.topicProgress || {}).length}
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70">
                {t('جلسات مذاكرة:', 'Study sessions:')}{' '}
                <span className="font-mono font-bold">
                  {(appState.studySessions || []).length}
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70">
                {t('سجل التدقيق:', 'Container audit:')}{' '}
                <span className="font-mono font-bold">{(appState.auditLog || []).length}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70">
                {t('نقاط HiveBox:', 'HiveBox checks:')}{' '}
                <span className="font-mono font-bold">
                  {Object.keys(appState.hivebox || {}).length}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200/80">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t('إعادة ضبط البيانات الافتراضية', 'Reset to Default Data')}</span>
            </button>
          </div>
        </section>

        <section className="lg:col-span-7 glass-v5-blue rounded-3xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm">
                <FileJson className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  {t(
                    'النسخ الاحتياطي والاستعادة (JSON Backup & Safe Rollback)',
                    'JSON Backup & Safe Rollback Restore'
                  )}
                </h2>
                <p className="text-[11px] text-slate-600">
                  {t(
                    'فحص ومعاينة أعداد السجلات قبل الكتابة في IndexedDB مع تراجع آمن عند أي خطأ.',
                    'Inspect and preview record counts before writing to IndexedDB, with automatic rollback on error.'
                  )}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                const res = actions.exportBackup();
                setBackupStatus({
                  ok: true,
                  message: isArabic
                    ? `تم تصدير النسخة ${res.filename} (${res.counts.studySessions} جلسة، ${res.counts.subtasks} مهمة فرعية).`
                    : `Exported backup ${res.filename} (${res.counts.studySessions} sessions, ${res.counts.subtasks} subtasks).`
                });
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-blue-700 text-white text-xs font-bold transition"
            >
              <Download className="w-4 h-4" />
              <span>{t('تصدير نسخة JSON', 'Export JSON Backup')}</span>
            </button>
          </div>

          <div className="bg-white/90 rounded-2xl border border-blue-100 p-4 space-y-3">
            <label className="text-xs font-bold text-slate-700 block">
              {t(
                'استيراد ملف نسخة احتياطية للمعاينة أولاً',
                'Import a backup JSON file to preview first'
              )}
            </label>
            <label className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-dashed border-blue-200 hover:border-blue-400 bg-blue-50/40 cursor-pointer text-xs font-bold text-blue-700 transition">
              <Upload className="w-4 h-4" />
              <span>{t('اختر ملف JSON للمعاينة والفحص', 'Choose JSON file to preview & validate')}</span>
              <input
                type="file"
                accept="application/json,.json"
                onChange={handleFileSelect}
                className="hidden"
              />
            </label>

            {backupPreview && (
              <div
                className={`rounded-2xl p-4 border space-y-3 ${
                  backupPreview.valid
                    ? 'bg-emerald-500/10 border-emerald-500/30'
                    : 'bg-rose-50 border-rose-200'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900">
                    {backupPreview.valid ? (
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-rose-600" />
                    )}
                    <span>
                      {t('معاينة:', 'Preview:')} {backupPreview.fileName} ({backupPreview.format})
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-600">
                    {t('إجمالي السجلات:', 'Total records:')}{' '}
                    <span className="font-mono font-bold">
                      {backupPreview.counts?.totalRecords || 0}
                    </span>
                  </span>
                </div>

                {backupPreview.valid ? (
                  <>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                      <div className="bg-white/90 rounded-lg p-2 border border-slate-200/70">
                        {t('المواضيع:', 'Topics:')}{' '}
                        <span className="font-mono font-bold">
                          {backupPreview.counts.taskProgress}
                        </span>
                      </div>
                      <div className="bg-white/90 rounded-lg p-2 border border-slate-200/70">
                        {t('المهام:', 'Subtasks:')}{' '}
                        <span className="font-mono font-bold">{backupPreview.counts.subtasks}</span>
                      </div>
                      <div className="bg-white/90 rounded-lg p-2 border border-slate-200/70">
                        {t('الجلسات:', 'Sessions:')}{' '}
                        <span className="font-mono font-bold">
                          {backupPreview.counts.studySessions}
                        </span>
                      </div>
                      <div className="bg-white/90 rounded-lg p-2 border border-slate-200/70">
                        HiveBox:{' '}
                        <span className="font-mono font-bold">
                          {backupPreview.counts.hiveboxChecks}
                        </span>
                      </div>
                    </div>

                    {backupPreview.warnings?.length > 0 && (
                      <p className="text-[11px] text-amber-800 font-semibold">
                        {backupPreview.warnings.join(' ')}
                      </p>
                    )}

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={handleConfirmRestore}
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition"
                      >
                        {t('تأكيد الاستعادة الآن', 'Confirm Restore Now')}
                      </button>
                      <button
                        type="button"
                        onClick={() => setBackupPreview(null)}
                        className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold"
                      >
                        {t('إلغاء', 'Cancel')}
                      </button>
                    </div>
                  </>
                ) : (
                  <p className="text-xs text-rose-700 font-bold">
                    {backupPreview.errors?.join(' ')}
                  </p>
                )}
              </div>
            )}

            {backupStatus && (
              <div
                className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2 ${
                  backupStatus.ok
                    ? 'bg-emerald-500/10 text-emerald-900 border border-emerald-500/30'
                    : 'bg-rose-50 text-rose-800 border border-rose-200'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{backupStatus.message}</span>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
