import React, { useState, useEffect, useRef } from 'react';
import { X, Clock, CheckCircle2, AlertTriangle, Link as LinkIcon, Star } from 'lucide-react';
import {
  STUDY_CATEGORIES,
  STUDY_DIFFICULTIES,
  normalizeCategory,
  normalizeDifficulty,
  formatDuration
} from './timerUtils';
import { useLanguage } from '../../context/LanguageContext';

const EMPTY_DATA = {};

export function SessionLogModal({
  isOpen,
  mode = 'complete', // 'complete' | 'manual'
  onClose,
  onSubmit,
  topics = [],
  initialData = EMPTY_DATA
}) {
  const { language, t } = useLanguage();
  const [topicId, setTopicId] = useState('');
  const [topicTitle, setTopicTitle] = useState('');
  const [category, setCategory] = useState('lab');
  const [difficulty, setDifficulty] = useState('intermediate');
  const [estimatedMinutes, setEstimatedMinutes] = useState(60);
  const [actualActiveMinutes, setActualActiveMinutes] = useState(30);
  const [pausedMinutes, setPausedMinutes] = useState(0);
  const [confidence, setConfidence] = useState(4);
  const [interrupted, setInterrupted] = useState(false);
  const [note, setNote] = useState('');
  const [evidenceUrl, setEvidenceUrl] = useState('');
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!isOpen) {
      wasOpenRef.current = false;
      return;
    }
    if (wasOpenRef.current) return;
    wasOpenRef.current = true;

    const defaultTopicId = initialData.topicId ?? topics[0]?.id ?? '';
    const matchedTopic = topics.find((tItem) => tItem.id === defaultTopicId);

    setTopicId(defaultTopicId);
    setTopicTitle(initialData.topicTitle || matchedTopic?.title || '');
    setCategory(normalizeCategory(initialData.category || matchedTopic?.category));
    setDifficulty(normalizeDifficulty(initialData.difficulty || matchedTopic?.difficulty));
    setEstimatedMinutes(
      Number(initialData.estimatedMinutes || matchedTopic?.estimatedMinutes || (matchedTopic?.hours || 1) * 60)
    );

    const activeMinsFromSecs =
      initialData.activeSeconds !== undefined
        ? Math.max(1, Math.round(initialData.activeSeconds / 60))
        : Number(initialData.actualActiveMinutes || 30);
    const pausedMinsFromSecs =
      initialData.pausedSeconds !== undefined
        ? Math.max(0, Math.round(initialData.pausedSeconds / 60))
        : Number(initialData.pausedMinutes || 0);

    setActualActiveMinutes(activeMinsFromSecs);
    setPausedMinutes(pausedMinsFromSecs);
    setConfidence(Number(initialData.confidence || 4));
    setInterrupted(Boolean(initialData.interrupted));
    setNote(initialData.note || '');
    setEvidenceUrl(initialData.evidenceUrl || '');
  }, [isOpen, initialData, topics]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose?.();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleTopicSelect = (nextId) => {
    setTopicId(nextId);
    const found = topics.find((tItem) => tItem.id === nextId);
    if (found) {
      setTopicTitle(found.title);
      setCategory(normalizeCategory(found.category));
      setDifficulty(normalizeDifficulty(found.difficulty));
      setEstimatedMinutes(Number(found.estimatedMinutes || (found.hours || 1) * 60));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const activeMins = Math.max(1, Number(actualActiveMinutes) || 1);
    const pausedMins = Math.max(0, Number(pausedMinutes) || 0);
    const estMins = Math.max(5, Number(estimatedMinutes) || 60);

    onSubmit({
      topicId: topicId || null,
      topicTitle: topicTitle.trim() || t('جلسة مذاكرة DevOps', 'DevOps Study Session'),
      category,
      difficulty,
      estimatedMinutes: estMins,
      actualActiveMinutes: activeMins,
      pausedMinutes: pausedMins,
      activeSeconds:
        initialData.activeSeconds !== undefined && mode === 'complete'
          ? initialData.activeSeconds
          : activeMins * 60,
      pausedSeconds:
        initialData.pausedSeconds !== undefined && mode === 'complete'
          ? initialData.pausedSeconds
          : pausedMins * 60,
      confidence,
      interrupted,
      note: note.trim(),
      evidenceUrl: evidenceUrl.trim(),
      completedAt: new Date().toISOString(),
      source: mode === 'manual' ? 'manual' : 'timer'
    });
  };

  const modalTitle =
    mode === 'complete'
      ? t('إنهاء وحفظ جلسة المذاكرة', 'Finish & Save Study Session')
      : t('تسجيل ساعات مذاكرة إضافية', 'Log Additional Study Hours');

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={modalTitle}
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-slate-950/80"
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-2xl overflow-hidden bg-white shadow-xl border border-slate-200"
      >
        {/* Sticky Header */}
        <div className="shrink-0 px-4 sm:px-6 py-4 bg-white border-b border-slate-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-extrabold text-slate-900 truncate">{modalTitle}</h3>
              <p className="text-[11px] text-slate-500 truncate">
                {t(
                  'الوقت الفعلي يُحسب بدقة لتحديث سرعة التعلّم والتوقعات',
                  'Actual active time updates your learning velocity and adaptive ETA'
                )}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            className="min-h-[44px] min-w-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors duration-150 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 space-y-6">
          {mode === 'complete' && (
            <div className="grid grid-cols-2 gap-3 p-3 rounded-2xl bg-blue-50 border border-blue-100">
              <div>
                <div className="text-[11px] font-bold text-slate-500">
                  {t('الوقت النشط الفعلي', 'Actual Active Time')}
                </div>
                <div className="text-base font-black font-mono text-blue-700">
                  {formatDuration(initialData.activeSeconds || 0)}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-bold text-slate-500">
                  {t('وقت التوقف (مستبعد)', 'Paused Time (Excluded)')}
                </div>
                <div className="text-base font-black font-mono text-amber-700">
                  {formatDuration(initialData.pausedSeconds || 0)}
                </div>
              </div>
            </div>
          )}

          {topics.length > 0 && (
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">
                {t('الموضوع المرتبط', 'Linked Topic')}
              </label>
              <select
                value={topicId}
                onChange={(e) => handleTopicSelect(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500"
              >
                {topics.map((tItem) => (
                  <option key={tItem.id} value={tItem.id}>
                    {tItem.code ? `${tItem.code} — ` : ''}
                    {tItem.title}
                  </option>
                ))}
                <option value="">{t('موضوع مخصص / آخر', 'Custom / Other Topic')}</option>
              </select>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 block">
              {t('عنوان الجلسة', 'Session Title')}
            </label>
            <input
              type="text"
              value={topicTitle}
              onChange={(e) => setTopicTitle(e.target.value)}
              placeholder={t(
                'مثال: Python DevOps Libraries — Requests & JSON',
                'Example: Python DevOps Libraries — Requests & JSON'
              )}
              required
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">
                {t('التصنيف (Category)', 'Category')}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500"
              >
                {STUDY_CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {language === 'en' ? c.labelEn : c.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">
                {t('الصعوبة (Difficulty)', 'Difficulty')}
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500"
              >
                {STUDY_DIFFICULTIES.map((d) => (
                  <option key={d.value} value={d.value}>
                    {language === 'en' ? d.labelEn : d.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-700 block">
                {t('المدة النشطة (دقيقة)', 'Active Minutes')}
              </label>
              <input
                type="number"
                min="1"
                max="720"
                value={actualActiveMinutes}
                onChange={(e) => setActualActiveMinutes(e.target.value)}
                required
                dir="ltr"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-700 block">
                {t('مدة التوقف (دقيقة)', 'Paused Minutes')}
              </label>
              <input
                type="number"
                min="0"
                max="720"
                value={pausedMinutes}
                onChange={(e) => setPausedMinutes(e.target.value)}
                dir="ltr"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-mono text-slate-700 focus:outline-none focus:bg-white focus:border-blue-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-700 block">
                {t('المقدّر (دقيقة)', 'Estimated Minutes')}
              </label>
              <input
                type="number"
                min="5"
                max="2400"
                value={estimatedMinutes}
                onChange={(e) => setEstimatedMinutes(e.target.value)}
                required
                dir="ltr"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-mono text-slate-700 focus:outline-none focus:bg-white focus:border-blue-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 block">
              {t('مستوى الثقة والاستيعاب (1 – 5)', 'Confidence Level (1 – 5)')}
            </label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((lvl) => {
                const active = confidence >= lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setConfidence(lvl)}
                    className={`min-h-[44px] flex-1 py-2 rounded-xl border text-xs font-mono font-bold flex items-center justify-center gap-1 transition-colors duration-150 ${
                      confidence === lvl
                        ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                        : active
                        ? 'bg-blue-50 border-blue-200 text-blue-700'
                        : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    <Star className={`w-3.5 h-3.5 ${active ? 'fill-current' : ''}`} />
                    <span>{lvl}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <label className="flex items-start gap-2.5 p-3 rounded-2xl bg-amber-50 border border-amber-200 cursor-pointer">
            <input
              type="checkbox"
              checked={interrupted}
              onChange={(e) => setInterrupted(e.target.checked)}
              className="mt-0.5 rounded border-amber-400 text-amber-600 focus:ring-amber-500"
            />
            <div className="text-xs">
              <div className="font-bold text-amber-900 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                <span>{t('جلسة متقطعة (Interrupted)', 'Interrupted Session')}</span>
              </div>
              <p className="text-[11px] text-amber-800/80 mt-0.5">
                {t(
                  'عند التفعيل سيتم استبعادها من حساب التوقع التكيفي حتى لا تشوّه سرعتك الحقيقية.',
                  'When enabled, this session is excluded from velocity calculations so it does not skew your ETA.'
                )}
              </p>
            </div>
          </label>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <LinkIcon className="w-3.5 h-3.5 text-slate-400" />
              <span>{t('رابط إثبات / PR / GitHub (اختياري)', 'Evidence / PR / GitHub URL (optional)')}</span>
            </label>
            <input
              type="url"
              dir="ltr"
              value={evidenceUrl}
              onChange={(e) => setEvidenceUrl(e.target.value)}
              placeholder="https://github.com/yossefbelal1/Hivebox/pull/..."
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-mono text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 block">
              {t('ملاحظة / ما تم إنجازه', 'Notes / What was accomplished')}
            </label>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t(
                'ما العقبات التي واجهتك أو الخطوة القادمة؟',
                'Any blockers encountered or next step?'
              )}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500"
            />
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="shrink-0 px-4 sm:px-6 py-3.5 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold transition-colors duration-150"
          >
            {t('common.cancel')}
          </button>
          <button
            type="submit"
            className="min-h-[44px] px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors duration-150"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{t('حفظ الجلسة', 'Save Session')}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
