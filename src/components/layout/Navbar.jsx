import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Map,
  FolderGit2,
  BookOpen,
  HelpCircle,
  BarChart3,
  Briefcase,
  Bookmark,
  Search,
  CheckCircle2,
  Cloud,
  CloudOff,
  RefreshCw,
  Infinity as InfinityIcon,
  Languages
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const NAV_ROUTES = [
  { to: '/', labelKey: 'nav.dashboard', label: 'الرئيسية', labelEn: 'Dashboard', Icon: LayoutDashboard, end: true },
  { to: '/roadmap', labelKey: 'nav.roadmap', label: 'المسار', labelEn: 'Roadmap', Icon: Map },
  { to: '/hivebox', labelKey: 'nav.hivebox', label: 'HiveBox', labelEn: 'HiveBox', Icon: FolderGit2 },
  { to: '/playbook', labelKey: 'nav.playbook', label: 'القرارات', labelEn: 'Playbook', Icon: BookOpen },
  { to: '/quiz', labelKey: 'nav.quiz', label: 'الكويزات', labelEn: 'Quizzes', Icon: HelpCircle },
  { to: '/analytics', labelKey: 'nav.analytics', label: 'التحليلات', labelEn: 'Analytics', Icon: BarChart3 },
  { to: '/career', labelKey: 'nav.career', label: 'المسيرة', labelEn: 'Career', Icon: Briefcase },
  { to: '/resources', labelKey: 'nav.resources', label: 'المصادر', labelEn: 'Resources', Icon: Bookmark }
];

const SYNC_STATUS_META = {
  synced: {
    labelKey: 'sync.synced',
    titleKey: 'sync.syncedTitle',
    classes: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    Icon: Cloud
  },
  syncing: {
    labelKey: 'sync.syncing',
    titleKey: 'sync.syncingTitle',
    classes: 'bg-blue-50 border-blue-200 text-blue-700',
    Icon: RefreshCw,
    spin: true
  },
  offline: {
    labelKey: 'sync.offline',
    titleKey: 'sync.offlineTitle',
    classes: 'bg-slate-100 border-slate-200 text-slate-600',
    Icon: CloudOff
  }
};

export function Navbar({
  metrics = { overallPct: 0 },
  forecast = null,
  syncStatus = 'synced',
  onOpenSearch
}) {
  const { language, isArabic, toggleLanguage, t } = useLanguage();

  const overallPct = metrics?.overallPct ?? 0;
  const rawRemainingHours =
    forecast?.adaptiveExpectedHours ??
    forecast?.expectedHours ??
    forecast?.baselineRemainingHours ??
    Math.max(0, (metrics?.totalHours || 320) - (metrics?.doneHours || 0));
  const remainingHours = Math.max(0, Number(rawRemainingHours) || 0);
  const weeklyTarget = Math.max(1, Number(forecast?.targetWeeklyHours) || 7.5);
  const rawRemainingMonths =
    forecast?.remainingMonths ??
    Number((remainingHours / (weeklyTarget * 4.33)).toFixed(1));
  const remainingMonths = Math.max(0, Number(rawRemainingMonths) || 0);

  const syncMeta = SYNC_STATUS_META[syncStatus] || SYNC_STATUS_META.synced;
  const SyncIcon = syncMeta.Icon;

  const forecastTitle =
    language === 'en'
      ? metrics?.masteryPct !== undefined
        ? `Execution ${overallPct}% • Mastery ${metrics.masteryPct}% • ${remainingHours}h remaining (~${remainingMonths} mo)`
        : `Execution ${overallPct}% • ${remainingHours}h remaining (~${remainingMonths} mo)`
      : metrics?.masteryPct !== undefined
      ? `التنفيذ ${overallPct}% • الإتقان ${metrics.masteryPct}% • متبقي ${remainingHours} ساعة (حوالي ${remainingMonths} شهر)`
      : `التنفيذ ${overallPct}% • متبقي ${remainingHours} ساعة (حوالي ${remainingMonths} شهر)`;

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 transition-colors duration-150">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-3">
        {/* Brand */}
        <NavLink
          to="/"
          className="flex items-center gap-2 group text-start shrink-0 min-h-[44px]"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex items-center justify-center shadow-sm">
            <InfinityIcon className="w-5 h-5" strokeWidth={2.2} />
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-extrabold text-slate-900 tracking-tight leading-none" dir="ltr">
              Youssef<span className="text-blue-600">.DevOps</span>
            </div>
            <div className="text-[10px] font-medium text-slate-500 mt-1">
              {t('app.brandSubtitle')}
            </div>
          </div>
        </NavLink>

        {/* Desktop 8-route NavLink bar */}
        <nav
          aria-label={t('nav.ariaMain')}
          className="hidden md:flex items-center gap-1 overflow-x-auto no-scrollbar py-1"
        >
          {NAV_ROUTES.map(({ to, labelKey, Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-2.5 lg:px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors duration-150 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`
              }
            >
              <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
              <span>{t(labelKey)}</span>
            </NavLink>
          ))}
        </nav>

        {/* End Controls: Language Toggle + Sync Pill + Search + Dynamic Forecast Badge */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Language Switcher Pill (one-click on both mobile & desktop) */}
          <button
            type="button"
            onClick={toggleLanguage}
            data-testid="navbar-lang-toggle"
            aria-label={isArabic ? t('nav.langSwitchToEn') : t('nav.langSwitchToAr')}
            title={isArabic ? t('nav.langSwitchToEn') : t('nav.langSwitchToAr')}
            className="inline-flex items-center gap-0.5 sm:gap-1 p-0.5 sm:p-1 rounded-full bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-[10px] sm:text-[11px] font-extrabold transition-colors duration-150"
          >
            <Languages className="hidden sm:block w-3.5 h-3.5 text-blue-600 ms-1 shrink-0" />
            <span
              className={`px-1.5 sm:px-2 py-0.5 rounded-full transition-colors duration-150 ${
                isArabic
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600'
              }`}
            >
              عربي
            </span>
            <span
              className={`px-1.5 sm:px-2 py-0.5 rounded-full font-mono transition-colors duration-150 ${
                !isArabic
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600'
              }`}
            >
              EN
            </span>
          </button>

          <div
            title={t(syncMeta.titleKey)}
            data-sync-status={syncStatus}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-full border text-[10px] font-bold transition-colors duration-150 ${syncMeta.classes}`}
          >
            <SyncIcon
              className={`w-3 h-3 shrink-0 ${syncMeta.spin ? 'animate-spin' : ''}`}
            />
            <span className="hidden sm:inline">{t(syncMeta.labelKey)}</span>
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            title={t('nav.searchTitle')}
            aria-label={t('nav.searchAria')}
            className="min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold transition-colors duration-150"
          >
            <Search className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
            <kbd
              dir="ltr"
              className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-white border border-slate-200 rounded-md text-slate-500"
            >
              Ctrl+K
            </kbd>
          </button>

          <div
            data-testid="navbar-forecast-badge"
            title={forecastTitle}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-900 text-[11px] sm:text-xs font-bold whitespace-nowrap"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>
              <span className="font-mono">{overallPct}%</span>
              <span className="mx-1 text-emerald-700/60">|</span>
              {language === 'en' ? (
                <span>
                  <span className="font-mono">{remainingHours}h</span> left (~
                  <span className="font-mono">{remainingMonths}</span> mo)
                </span>
              ) : (
                <span>
                  متبقي <span className="font-mono">{remainingHours}</span> ساعة (حوالي{' '}
                  <span className="font-mono">{remainingMonths}</span> شهر)
                </span>
              )}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
