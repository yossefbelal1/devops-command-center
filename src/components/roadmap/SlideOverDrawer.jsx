import React, { useState, useEffect } from 'react';
import {
  X,
  Clock,
  Target,
  Award,
  ExternalLink,
  Star,
  RefreshCw,
  FileText,
  Save,
  BookOpen,
  Layers,
  Wrench,
  Terminal,
  ListChecks
} from 'lucide-react';
import { StatusBadge } from '../ui/StatusBadge';
import { ProgressBar } from '../ui/ProgressBar';
import {
  normalizeExecutionStatus,
  needsReview,
  getDaysSinceReview
} from '../../services/storage';
import { useLanguage } from '../../context/LanguageContext';
import { localizeRoadmapTopic } from '../../i18n/localizeData';

export function SlideOverDrawer({
  isOpen,
  onClose,
  topic: rawTopic,
  module,
  appState = {},
  actions = {}
}) {
  const { language, t, enContent } = useLanguage();
  const topic = rawTopic ? localizeRoadmapTopic(rawTopic, language, enContent) : null;
  const [noteDraft, setNoteDraft] = useState('');
  const [noteSavedFeedback, setNoteSavedFeedback] = useState(false);

  const rec = topic ? appState.topicProgress?.[topic.id] : null;
  const savedNote = topic ? rec?.note ?? appState.topicNotes?.[topic.id] ?? '' : '';

  useEffect(() => {
    setNoteDraft(savedNote);
    setNoteSavedFeedback(false);
  }, [topic?.id, savedNote]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose?.();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !topic) return null;

  const execStatus = normalizeExecutionStatus(
    rec?.executionStatus ?? appState.topicStatus?.[topic.id] ?? topic.defaultStatus
  );
  const masteryStatus =
    rec?.masteryStatus || (execStatus === 'completed' ? 'practiced' : 'unverified');
  const confidence = Number(rec?.confidence || 0);
  const reviewDue = needsReview(rec);
  const daysSince = getDaysSinceReview(rec);

  const subtasks = topic.subtasks || [];
  const doneSubCount = subtasks.filter((s) =>
    appState.subtasks?.[s.id] !== undefined ? appState.subtasks[s.id] : s.done
  ).length;
  const subPct = subtasks.length > 0 ? Math.round((doneSubCount / subtasks.length) * 100) : 0;

  const estMinutes = Number(topic.estimatedMinutes || (topic.hours || 1) * 60);
  const requiredTools =
    topic.requiredTools && topic.requiredTools.length > 0
      ? topic.requiredTools
      : topic.tags || [];
  const bestPracticesList = Array.isArray(topic.bestPractices)
    ? topic.bestPractices
    : topic.bestPractices
    ? [topic.bestPractices]
    : [];

  const handleSaveNote = () => {
    actions.saveTopicNote?.(topic.id, noteDraft);
    setNoteSavedFeedback(true);
    setTimeout(() => setNoteSavedFeedback(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6 bg-slate-950/80"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-topic-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-2xl overflow-hidden bg-white shadow-xl border border-slate-200"
      >
        {/* Sticky Header */}
        <div className="shrink-0 bg-white border-b border-slate-200 px-4 sm:px-6 py-4 flex items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {module && (
                <span className="px-2.5 py-0.5 rounded-md bg-slate-900 text-white font-mono text-[11px] font-bold">
                  Module {module.number}
                </span>
              )}
              <span className="px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200 font-mono text-xs font-bold">
                {topic.code}
              </span>
              <StatusBadge status={execStatus} type="execution" needsReview={reviewDue} />
              <StatusBadge status={masteryStatus} type="mastery" />
            </div>

            <h2
              id="drawer-topic-title"
              className="text-base sm:text-lg font-black text-slate-900 leading-snug"
            >
              {topic.title}
            </h2>

            <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 font-semibold">
              <span className="inline-flex items-center gap-1 font-mono">
                <Clock className="w-3.5 h-3.5 text-blue-600" />
                {topic.hours}h ({estMinutes}m)
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                {topic.category}
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                {topic.difficulty}
              </span>
              {daysSince !== null && (
                <span className="text-slate-500">
                  {t('آخر مراجعة: منذ', 'Last reviewed:')} <span className="font-mono">{daysSince}</span>{' '}
                  {t('يوم', 'd ago')}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t('إغلاق النافذة', 'Close drawer')}
            className="min-h-[44px] min-w-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors duration-150 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body — Strict 5-Section Vertical Sequence */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 space-y-6 bg-[#F6F6F2]/60">
          {reviewDue && (
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-amber-900 font-bold">
                {t(
                  'مضى أكثر من 30 يوماً منذ آخر مراجعة لهذا الموضوع — يوصى بمراجعة سريعة لتثبيت الإتقان.',
                  'Over 30 days since this topic was last reviewed — a quick review is recommended to reinforce mastery.'
                )}
              </div>
              <button
                type="button"
                onClick={() => actions.markTopicReviewed?.(topic.id)}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-colors duration-150"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{t('تمت المراجعة', 'Mark Reviewed')}</span>
              </button>
            </div>
          )}

          {/* SECTION 1 — Concepts & Best Practices */}
          <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-extrabold text-blue-700">
              <span className="w-6 h-6 rounded-lg bg-blue-600 text-white font-mono text-[11px] flex items-center justify-center shrink-0">
                1
              </span>
              <Target className="w-4 h-4 shrink-0" />
              <span>{t('الشرح والمفاهيم والـ Best Practices', 'Concepts & Best Practices')}</span>
            </div>

            {topic.objectives?.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-extrabold text-slate-700">
                  {t('الأهداف التعليمية:', 'Learning Objectives:')}
                </div>
                <ul className="space-y-1 text-xs text-slate-700 ps-5 list-disc">
                  {topic.objectives.map((obj, idx) => (
                    <li key={idx}>{obj}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {topic.whatYouDo && (
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="text-[11px] font-extrabold text-blue-700 flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5" />
                    <span>{t('المطلوب تنفيذه', 'What You Do')}</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">{topic.whatYouDo}</p>
                </div>
              )}

              {topic.masteryCriteria && (
                <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 space-y-1">
                  <div className="text-[11px] font-extrabold text-blue-900 flex items-center gap-1">
                    <Award className="w-3.5 h-3.5" />
                    <span>{t('معيار الإتقان', 'Mastery Criteria')}</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">{topic.masteryCriteria}</p>
                </div>
              )}
            </div>

            {bestPracticesList.length > 0 && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1.5">
                <div className="text-[11px] font-extrabold text-emerald-900">
                  {t('أفضل الممارسات الهندسية (Best Practices):', 'Engineering Best Practices:')}
                </div>
                <ul className="space-y-1 text-xs text-emerald-950 ps-4 list-disc">
                  {bestPracticesList.map((bp, i) => (
                    <li key={i}>{bp}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* SECTION 2 — Required Tools */}
          <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900">
              <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white font-mono text-[11px] flex items-center justify-center shrink-0">
                2
              </span>
              <Wrench className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>{t('الأدوات المطلوبة', 'Required Tools')}</span>
            </div>

            {requiredTools.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {requiredTools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 font-mono text-xs font-semibold"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500">
                {t('لا توجد أدوات خاصة مطلوبة لهذا الدرس.', 'No specific tools required for this lesson.')}
              </p>
            )}
          </section>

          {/* SECTION 3 — Execution Steps (Connected Vertical Timeline) */}
          <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900">
                <span className="w-6 h-6 rounded-lg bg-emerald-600 text-white font-mono text-[11px] flex items-center justify-center shrink-0">
                  3
                </span>
                <ListChecks className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{t('خطوات التنفيذ التفصيلية', 'Detailed Execution Steps')}</span>
              </div>
              <span className="text-xs font-mono font-bold text-slate-600">
                {doneSubCount}/{subtasks.length}
              </span>
            </div>

            <ProgressBar value={subPct} size="sm" showPercentage={false} />

            <div className="relative space-y-3 ps-2">
              {subtasks.map((sub, idx) => {
                const isSubDone =
                  appState.subtasks?.[sub.id] !== undefined ? appState.subtasks[sub.id] : sub.done;
                const isLast = idx === subtasks.length - 1;

                return (
                  <div key={sub.id} className="relative flex items-stretch gap-3">
                    {/* Vertical timeline connector + numbered node */}
                    <div className="flex flex-col items-center shrink-0">
                      <span
                        className={`w-7 h-7 rounded-full font-mono text-xs font-black flex items-center justify-center border-2 transition-colors duration-150 ${
                          isSubDone
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'bg-white border-blue-500 text-blue-700'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      {!isLast && (
                        <span
                          className={`w-0.5 flex-1 my-1 ${
                            isSubDone ? 'bg-emerald-400' : 'bg-slate-200'
                          }`}
                        />
                      )}
                    </div>

                    {/* Step Card (Read-only canonical reference) */}
                    <div
                      className={`flex-1 p-3 rounded-xl border transition-colors duration-150 ${
                        isSubDone
                          ? 'bg-emerald-500/10 border-emerald-200 border-s-4 border-s-emerald-500 text-slate-900'
                          : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2.5 min-w-0">
                          <div className="min-w-0 space-y-1">
                            <div className="text-xs sm:text-sm font-bold text-slate-900">
                              {sub.text}
                            </div>
                            {sub.details && (
                              <p className="text-[11px] text-slate-600 leading-relaxed">
                                {sub.details}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {sub.estimatedHours && (
                            <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 font-mono text-[10px] font-bold text-slate-600">
                              {sub.estimatedHours}h
                            </span>
                          )}
                          {isSubDone && (
                            <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-900 text-[10px] font-bold whitespace-nowrap">
                              {t('common.completed')}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* SECTION 4 — Practical Examples, Verification & Notes */}
          <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-4">
            <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900">
              <span className="w-6 h-6 rounded-lg bg-slate-900 text-white font-mono text-[11px] flex items-center justify-center shrink-0">
                4
              </span>
              <Terminal className="w-4 h-4 text-slate-700 shrink-0" />
              <span>
                {t('أمثلة عملية وأوامر التحقق والتقييم', 'Practical Examples, Verification & Evaluation')}
              </span>
            </div>

            {topic.deliverable && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950">
                <span className="font-extrabold">{t('المخرج العملي: ', 'Deliverable: ')}</span>
                <span>{topic.deliverable}</span>
              </div>
            )}

            {topic.exampleCode && (
              <pre
                dir="ltr"
                className="p-3.5 rounded-xl bg-slate-950 text-emerald-300 font-mono text-[11px] overflow-x-auto leading-relaxed"
              >
                {topic.exampleCode}
              </pre>
            )}

            {/* Read-only notice for Execution & Mastery */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600">
              {t(
                'حالة الإتمام الرسمية للقراءة فقط وتُحدّث عبر خط أنابيب ',
                'Official completion status is read-only and updated via the '
              )}
              <span className="font-mono font-bold">sre-dev-roadmap</span>
              {t('.', ' pipeline.')}
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-slate-800">
                  {t('مستوى الثقة (1 – 5)', 'Confidence Level (1 – 5)')}
                </div>
                <div className="text-[11px] text-slate-500">
                  {t(
                    'تقييم ثقتك في التطبيق العملي وأسئلة المقابلة',
                    'Rate your confidence in practical execution and interview questions'
                  )}
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((lvl) => {
                  const filled = confidence >= lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => actions.setTopicConfidence?.(topic.id, lvl)}
                      aria-label={t(`مستوى الثقة ${lvl} من 5`, `Confidence level ${lvl} of 5`)}
                      className={`min-h-[44px] min-w-[44px] px-2.5 rounded-xl border text-xs font-mono font-bold flex items-center justify-center gap-0.5 transition-colors duration-150 ${
                        confidence === lvl
                          ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                          : filled
                          ? 'bg-blue-50 border-blue-200 text-blue-700'
                          : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                      }`}
                    >
                      <Star className={`w-3 h-3 ${filled ? 'fill-current' : ''}`} />
                      <span>{lvl}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Personal Notes */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <label className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-blue-600" />
                  <span>{t('ملاحظاتك الشخصية لهذا الموضوع', 'Personal Notes for This Topic')}</span>
                </label>
                {noteSavedFeedback && (
                  <span className="text-[11px] font-bold text-emerald-700">
                    {t('common.saved')}
                  </span>
                )}
              </div>
              <textarea
                rows={3}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                onBlur={() => actions.saveTopicNote?.(topic.id, noteDraft)}
                placeholder={t(
                  'دوّن الأوامر المهمة، نقاط القوة، أو ما واجهته في اللاب...',
                  'Jot down key commands, strengths, or lab blockers...'
                )}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500"
              />
            </div>
          </section>

          {/* SECTION 5 — Linked Resources & Videos */}
          <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900">
              <span className="w-6 h-6 rounded-lg bg-amber-500 text-white font-mono text-[11px] flex items-center justify-center shrink-0">
                5
              </span>
              <BookOpen className="w-4 h-4 text-amber-600 shrink-0" />
              <span>
                {t('المصادر والفيديوهات المرتبطة', 'Linked Resources & Videos')} ({topic.resources?.length || 0})
              </span>
            </div>

            {topic.resources?.length > 0 ? (
              <div className="space-y-2">
                {topic.resources.map((res, idx) => (
                  <a
                    key={`${res.url}-${idx}`}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 transition-colors duration-150 group"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] font-mono font-bold text-blue-700 shrink-0">
                        {res.type || 'Resource'}
                      </span>
                      <span className="text-xs font-bold text-slate-800 group-hover:text-blue-700 truncate">
                        {res.label}
                      </span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 shrink-0" />
                  </a>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500">
                {t('لا توجد روابط مسجلة لهذا الموضوع.', 'No links registered for this topic.')}
              </p>
            )}
          </section>
        </div>

        {/* Sticky Footer */}
        <div className="shrink-0 px-4 sm:px-6 py-3.5 border-t border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSaveNote}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors duration-150"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{t('common.save')}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors duration-150"
          >
            {t('common.close')}
          </button>
        </div>
      </div>
    </div>
  );
}
