import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown, Code2, Lightbulb, AlertCircle } from 'lucide-react';
import { PLAYBOOK_DECISIONS } from '../data/playbookData';
import { useLanguage } from '../context/LanguageContext';
import { localizePlaybookDecisions } from '../i18n/localizeData';

export function PlaybookPage() {
  const { language, t, enContent } = useLanguage();
  const [searchParams] = useSearchParams();
  const stepParam = searchParams.get('step');
  const [openSteps, setOpenSteps] = useState({
    '01': true,
    ...(stepParam ? { [stepParam]: true } : {})
  });

  const decisions = useMemo(
    () => localizePlaybookDecisions(PLAYBOOK_DECISIONS, language, enContent),
    [language, enContent]
  );

  useEffect(() => {
    if (stepParam) {
      setOpenSteps((prev) => ({ ...prev, [stepParam]: true }));
    }
  }, [stepParam]);

  const toggleStep = (step) => {
    setOpenSteps((prev) => ({ ...prev, [step]: !prev[step] }));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-blue-600 font-bold">
            ENGINEERING PLAYBOOK • 12 CHRONOLOGICAL DECISIONS
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            {t(
              'امتى تستخدم كل أداة؟ (دليل القرارات الهندسية)',
              'When to Use Each Tool? (Engineering Playbook)'
            )}
          </h1>
        </div>

        <div className="flex items-center gap-2 self-start">
          <button
            type="button"
            onClick={() => {
              const all = {};
              decisions.forEach((d) => {
                all[d.step] = true;
              });
              setOpenSteps(all);
            }}
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50"
          >
            {t('فتح الكل', 'Expand All')}
          </button>
          <button
            type="button"
            onClick={() => setOpenSteps({})}
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50"
          >
            {t('طي الكل', 'Collapse All')}
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {decisions.map((item) => {
          const isOpen = !!openSteps[item.step];
          return (
            <div
              key={item.step}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden"
            >
              <div
                onClick={() => toggleStep(item.step)}
                className="p-5 cursor-pointer hover:bg-slate-50/70 transition flex items-center justify-between gap-4 select-none"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-lg bg-blue-600 text-white font-mono text-xs font-bold">
                      #{item.step}
                    </span>
                    <span className="text-[11px] font-bold text-blue-700">{item.stage}</span>
                    {item.hiveboxStage && (
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-mono text-[10px] font-bold">
                        {item.hiveboxStage}
                      </span>
                    )}
                  </div>
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                    {item.title}
                  </h2>
                </div>

                <ChevronDown
                  className={`w-5 h-5 text-slate-400 transition-transform duration-300 shrink-0 ${
                    isOpen ? 'rotate-180 text-blue-600' : ''
                  }`}
                />
              </div>

              <div className={`accordion-content ${isOpen ? 'open' : ''}`}>
                <div className="accordion-inner">
                  <div className="p-5 pt-2 border-t border-slate-100 space-y-4 text-xs sm:text-sm">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
                        <strong className="text-slate-900 block mb-1">
                          {t('المشكلة التي تحلها:', 'Problem Solved:')}
                        </strong>
                        <p className="text-slate-700 leading-relaxed">{item.whatProblem}</p>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
                        <strong className="text-slate-900 block mb-1">
                          {t('كيف تعمل داخلياً؟', 'How It Works Internally:')}
                        </strong>
                        <p className="text-slate-700 leading-relaxed">{item.howItWorks}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 space-y-1">
                        <strong className="text-emerald-900 block">
                          {t('متى تستخدمها؟', 'When to Use It:')}
                        </strong>
                        <p className="text-slate-800 leading-relaxed">{item.whenToUse}</p>
                      </div>

                      <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-1">
                        <strong className="text-amber-900 flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{t('متى لا تستخدمها؟', 'When NOT to Use It:')}</span>
                        </strong>
                        <p className="text-slate-800 leading-relaxed">{item.whenNotToUse}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200/70 space-y-1">
                        <strong className="text-blue-900 flex items-center gap-1.5">
                          <Code2 className="w-3.5 h-3.5" />
                          <span>{t('مثال عملي في مشاريعك:', 'Practical Example in Your Projects:')}</span>
                        </strong>
                        <p className="text-slate-800 leading-relaxed">{item.practicalExample}</p>
                      </div>

                      <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200/70 space-y-1">
                        <strong className="text-indigo-900 flex items-center gap-1.5">
                          <Lightbulb className="w-3.5 h-3.5" />
                          <span>{t('سيناريو القرار:', 'Decision Scenario:')}</span>
                        </strong>
                        <p className="text-slate-800 leading-relaxed">{item.decisionScenario}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1">
                        <strong className="text-slate-900 block">
                          {t('المفاضلات (Trade-offs):', 'Trade-offs:')}
                        </strong>
                        <p className="text-slate-700 leading-relaxed">{item.tradeOffs}</p>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1">
                        <strong className="text-slate-900 block">
                          {t('البدائل (Alternatives):', 'Alternatives:')}
                        </strong>
                        <p className="text-xs text-slate-700 leading-relaxed">
                          {item.alternatives}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
