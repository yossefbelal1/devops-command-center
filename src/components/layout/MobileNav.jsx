import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Map,
  FolderGit2,
  HelpCircle,
  BarChart3,
  BookOpen,
  Briefcase,
  Bookmark,
  MoreHorizontal,
  Languages,
  X
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const PRIMARY_MOBILE_ROUTES = [
  { to: '/', labelKey: 'nav.dashboard', Icon: LayoutDashboard, end: true },
  { to: '/roadmap', labelKey: 'nav.roadmap', Icon: Map },
  { to: '/hivebox', labelKey: 'nav.hivebox', Icon: FolderGit2 },
  { to: '/quiz', labelKey: 'nav.quiz', Icon: HelpCircle },
  { to: '/analytics', labelKey: 'nav.analytics', Icon: BarChart3 }
];

const MORE_MOBILE_ROUTES = [
  {
    to: '/playbook',
    labelKey: 'nav.playbook',
    descKey: 'nav.playbookDesc',
    Icon: BookOpen
  },
  {
    to: '/career',
    labelKey: 'nav.career',
    descKey: 'nav.careerDesc',
    Icon: Briefcase
  },
  {
    to: '/resources',
    labelKey: 'nav.resources',
    descKey: 'nav.resourcesDesc',
    Icon: Bookmark
  }
];

export function MobileNav() {
  const location = useLocation();
  const [moreOpen, setMoreOpen] = useState(false);
  const { isArabic, toggleLanguage, t } = useLanguage();

  // Close sheet on route change or Escape
  useEffect(() => {
    setMoreOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!moreOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [moreOpen]);

  const isMoreRouteActive = MORE_MOBILE_ROUTES.some((r) =>
    location.pathname.startsWith(r.to)
  );

  return (
    <>
      {/* Upward Bottom Sheet for secondary routes */}
      {moreOpen && (
        <div
          onClick={() => setMoreOpen(false)}
          className="md:hidden fixed inset-0 z-40 bg-slate-950/80 flex items-end"
          role="dialog"
          aria-modal="true"
          aria-label={t('nav.morePages')}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full bg-white rounded-t-3xl border-t border-slate-200 shadow-xl p-5 pb-24 space-y-3 max-h-[82vh] overflow-y-auto overscroll-contain"
          >
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
              <span className="text-sm font-extrabold text-slate-900">{t('nav.morePages')}</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleLanguage}
                  aria-label={isArabic ? t('nav.langSwitchToEn') : t('nav.langSwitchToAr')}
                  className="min-h-[44px] inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-extrabold"
                >
                  <Languages className="w-3.5 h-3.5 text-blue-600" />
                  <span className={isArabic ? 'text-blue-700' : 'text-slate-500'}>عربي</span>
                  <span className="text-slate-300">/</span>
                  <span className={!isArabic ? 'text-blue-700 font-mono' : 'text-slate-500 font-mono'}>
                    EN
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setMoreOpen(false)}
                  aria-label={t('nav.closeMenu')}
                  className="min-h-[44px] min-w-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors duration-150"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              {MORE_MOBILE_ROUTES.map(({ to, labelKey, descKey, Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setMoreOpen(false)}
                  className={({ isActive }) =>
                    `min-h-[48px] w-full px-4 py-3 rounded-2xl border flex items-center gap-3 transition-colors duration-150 ${
                      isActive
                        ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-blue-50'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-white text-blue-600 border border-slate-200'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 text-start">
                        <div className="text-xs font-extrabold">{t(labelKey)}</div>
                        <div
                          className={`text-[11px] truncate ${
                            isActive ? 'text-blue-100' : 'text-slate-500'
                          }`}
                        >
                          {t(descKey)}
                        </div>
                      </div>
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Fixed Bottom App Bar: 5 primary routes + Language Pill + More */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-50">
        <nav
          aria-label={t('nav.ariaMobile')}
          className="bg-white border-t border-slate-200 px-1 pt-1.5 pb-safe grid grid-cols-7 gap-0.5"
        >
          {PRIMARY_MOBILE_ROUTES.map(({ to, labelKey, Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `min-h-[44px] min-w-[44px] flex flex-col items-center justify-center gap-0.5 px-1 py-1 rounded-xl text-[10px] font-bold whitespace-nowrap transition-colors duration-150 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" strokeWidth={2} />
              <span className="truncate max-w-full">{t(labelKey)}</span>
            </NavLink>
          ))}

          <button
            type="button"
            onClick={toggleLanguage}
            data-testid="mobile-lang-toggle"
            aria-label={isArabic ? t('nav.langSwitchToEn') : t('nav.langSwitchToAr')}
            className="min-h-[44px] min-w-[44px] flex flex-col items-center justify-center gap-0.5 px-1 py-1 rounded-xl text-[10px] font-extrabold text-blue-700 bg-blue-50/80 border border-blue-200/80 hover:bg-blue-100 whitespace-nowrap transition-colors duration-150"
          >
            <Languages className="w-4 h-4 shrink-0" strokeWidth={2} />
            <span className="font-mono">{isArabic ? 'EN' : 'عربي'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMoreOpen((prev) => !prev)}
            aria-expanded={moreOpen}
            aria-label={t('nav.more')}
            className={`min-h-[44px] min-w-[44px] flex flex-col items-center justify-center gap-0.5 px-1 py-1 rounded-xl text-[10px] font-bold whitespace-nowrap transition-colors duration-150 ${
              moreOpen || isMoreRouteActive
                ? 'bg-blue-50 text-blue-700 border border-blue-200'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <MoreHorizontal className="w-4 h-4 shrink-0" strokeWidth={2} />
            <span>{t('nav.more')}</span>
          </button>
        </nav>
      </div>
    </>
  );
}
