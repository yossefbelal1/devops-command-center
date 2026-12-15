import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { ROADMAP_META, ROADMAP_MODULES } from '../data/roadmapData';
import { HIVEBOX_DATA } from '../data/hiveboxData';
import { PLAYBOOK_DECISIONS } from '../data/playbookData';
import { QUIZ_MODULES } from '../data/quizData';
import { RESOURCES_CATALOG } from '../data/resourcesData';
import {
  DEFAULT_APP_STATE,
  LANGUAGE_LOCALSTORAGE_KEY,
  loadAppState,
  saveAppState,
  resetAppState,
  pushServerState,
  fetchCanonicalProgress,
  getLastSyncMeta,
  buildExportBackup,
  previewBackupFile,
  restoreFromBackup
} from '../services/storage';
import { LanguageProvider, useLanguage } from '../context/LanguageContext';
import {
  localizeRoadmapMeta,
  localizeRoadmapModule,
  localizeHiveboxData,
  localizePlaybookDecisions,
  localizeResources,
  localizeQuizModules
} from '../i18n/localizeData';
import { adaptCanonicalProgress } from '../services/canonicalProgressAdapter';
import {
  computeAdaptiveForecast,
  rebuildForecastModelFromSessions,
  normalizeCategory,
  normalizeDifficulty
} from '../services/adaptiveForecast';
import { Navbar } from '../components/layout/Navbar';
import { MobileNav } from '../components/layout/MobileNav';
import { SearchModal } from '../components/layout/SearchModal';
import { AppRoutes } from './router';

function makeAuditEntry(action, entityType, entityId = null, details = null) {
  return {
    id: `audit-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
    action,
    entityType,
    entityId,
    details
  };
}

function AppContent() {
  const { language, setLanguage, t, enContent } = useLanguage();
  const [appState, setAppState] = useState(DEFAULT_APP_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [syncStatus, setSyncStatus] = useState('offline');
  const [lastSyncedAt, setLastSyncedAt] = useState(null);
  const [canonicalEnvelope, setCanonicalEnvelope] = useState(null);
  const [canonicalLoading, setCanonicalLoading] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const isFirstSaveRef = useRef(true);
  const syncTimerRef = useRef(null);
  const latestPendingSyncRef = useRef(DEFAULT_APP_STATE);
  const hadStoredLangAtBootRef = useRef(
    (() => {
      try {
        if (typeof localStorage !== 'undefined') {
          const val = localStorage.getItem(LANGUAGE_LOCALSTORAGE_KEY);
          return val === 'ar' || val === 'en';
        }
      } catch {
        // ignore
      }
      return false;
    })()
  );
  const location = useLocation();

  // Scroll to top immediately on route change (native fast scroll)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Fetch read-only canonical progress from /api/canonical-progress
  const loadCanonical = useCallback(async ({ refresh = false } = {}) => {
    setCanonicalLoading(true);
    try {
      const envelope = await fetchCanonicalProgress({ refresh });
      setCanonicalEnvelope(envelope);
      return envelope;
    } finally {
      setCanonicalLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    setCanonicalLoading(true);
    fetchCanonicalProgress({ refresh: false })
      .then((envelope) => {
        if (!active) return;
        setCanonicalEnvelope(envelope);
        setCanonicalLoading(false);
      })
      .catch(() => {
        if (active) setCanonicalLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const canonical = useMemo(
    () => adaptCanonicalProgress(canonicalEnvelope),
    [canonicalEnvelope]
  );

  // Hydrate from IndexedDB + silent server reconciliation (/api/state)
  useEffect(() => {
    let active = true;
    loadAppState()
      .then((loaded) => {
        if (!active) return;
        const resolvedState =
          hadStoredLangAtBootRef.current && loaded.language !== language
            ? { ...loaded, language }
            : loaded;
        if (!hadStoredLangAtBootRef.current && loaded.language && loaded.language !== language) {
          setLanguage(loaded.language, { persistToAppState: false });
        }
        setAppState(resolvedState);
        const meta = getLastSyncMeta();
        setSyncStatus(meta.status || 'offline');
        setLastSyncedAt(meta.lastSyncedAt || null);
        setHydrated(true);
      })
      .catch((err) => {
        console.error('Failed to hydrate app state:', err);
        if (active) {
          setSyncStatus('offline');
          setHydrated(true);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  // Keep appState.language synced whenever user toggles language after hydration
  useEffect(() => {
    if (!hydrated) return;
    setAppState((prev) => {
      if (prev.language === language) return prev;
      return { ...prev, language };
    });
  }, [language, hydrated]);

  // Persist state to IndexedDB immediately + auto-sync to /api/state with 500ms debounce
  useEffect(() => {
    if (!hydrated) return;
    if (isFirstSaveRef.current) {
      isFirstSaveRef.current = false;
      return;
    }

    latestPendingSyncRef.current = appState;
    saveAppState(appState)
      .then((saved) => {
        latestPendingSyncRef.current = saved;
      })
      .catch((err) => {
        console.error('Failed to persist app state:', err);
      });

    setSyncStatus('syncing');
    if (syncTimerRef.current) {
      clearTimeout(syncTimerRef.current);
    }
    syncTimerRef.current = setTimeout(async () => {
      const res = await pushServerState(latestPendingSyncRef.current);
      if (res.ok) {
        setSyncStatus('synced');
        setLastSyncedAt(
          res.updatedAt ||
            latestPendingSyncRef.current?.updatedAt ||
            new Date().toISOString()
        );
      } else {
        setSyncStatus('offline');
      }
    }, 500);

    return () => {
      if (syncTimerRef.current) {
        clearTimeout(syncTimerRef.current);
      }
    };
  }, [appState, hydrated]);

  // Global keyboard shortcut for search (Ctrl/Cmd + K)
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const fireConfetti = useCallback(() => {
    try {
      confetti({
        particleCount: 60,
        spread: 55,
        origin: { y: 0.72 },
        colors: ['#2563EB', '#10B981', '#06B6D4', '#6366F1']
      });
    } catch {
      // Ignore in headless/non-canvas environments
    }
  }, []);

  const localizedModules = useMemo(
    () => ROADMAP_MODULES.map((mod) => localizeRoadmapModule(mod, language, enContent)),
    [language, enContent]
  );

  const localizedMeta = useMemo(
    () => localizeRoadmapMeta(ROADMAP_META, language, enContent),
    [language, enContent]
  );

  // Flattened topics list for timer, dashboard, and selectors (canonical read-only status)
  const allTopics = useMemo(
    () =>
      localizedModules.flatMap((mod) =>
        (mod.topics || []).map((t) => {
          const canonEntry = canonical.available ? canonical.topicStatusMap?.[t.id] : null;
          return {
            ...t,
            moduleId: mod.id,
            moduleNumber: mod.number,
            moduleTitle: mod.title,
            canonicalStatus: canonEntry?.status || 'Not Started',
            canonicalMeta: canonEntry || null,
            status: canonEntry?.statusMeta?.executionStatus || 'not_started'
          };
        })
      ),
    [localizedModules, canonical]
  );

  // Global metrics derived strictly from read-only canonical progress (zero hardcoded fake completions)
  const metrics = useMemo(() => {
    let totalHours = 0;
    let doneHours = 0;
    let totalTopics = 0;
    let completedTopics = 0;

    const moduleStats = localizedModules.map((mod) => {
      const modCanon = canonical.available ? canonical.modulesById?.[mod.id] : null;
      const modTopicCount = (mod.topics || []).length;

      (mod.topics || []).forEach((t) => {
        totalTopics++;
        const hrs = Number(t.hours) || 0;
        totalHours += hrs;
        const tCanon = canonical.available ? canonical.topicStatusMap?.[t.id] : null;
        if (tCanon) {
          if (tCanon.applicable === false || tCanon.statusMeta?.isComplete) {
            completedTopics++;
            doneHours += hrs;
          } else if (tCanon.completionRatio > 0) {
            doneHours += Math.round(hrs * tCanon.completionRatio);
          }
        }
      });

      const secSum = modCanon?.sectionSummary;
      const executionPct = secSum ? secSum.studiedPct : 0;
      const masteryPct = secSum ? secSum.strictPct : 0;

      return {
        id: mod.id,
        number: mod.number,
        title: mod.title,
        shortLabel: `M${mod.number}`,
        canonicalStatus: modCanon?.status || 'Not Started',
        executionPct,
        masteryPct,
        strictPct: masteryPct,
        studiedPct: executionPct,
        doneSubtasks: secSum ? secSum.completed : 0,
        totalSubtasks: secSum ? secSum.total : 0,
        studiedSections: secSum ? secSum.studied : 0,
        subtopicCoverage: modCanon?.subtopicCoverage || { checked: 0, total: 0, pct: 0 },
        modTopicCount
      };
    });

    const overallSec = canonical.available ? canonical.overall : null;
    const hbSum = canonical.available ? canonical.hivebox?.summary : null;

    return {
      totalSubtasks: overallSec ? overallSec.total : 51,
      doneSubtasks: overallSec ? overallSec.completed : 0,
      studiedSections: overallSec ? overallSec.studied : 0,
      overallPct: overallSec ? overallSec.strictPct : 0,
      studiedPct: overallSec ? overallSec.studiedPct : 0,
      totalTopics,
      completedTopics,
      masteredTopics: overallSec ? overallSec.completed : 0,
      practicedTopics: overallSec ? overallSec.studied : 0,
      masteryPct: overallSec ? overallSec.strictPct : 0,
      totalHours,
      doneHours,
      hbTotal: hbSum ? hbSum.total : HIVEBOX_DATA.phases.length,
      hbDone: hbSum ? hbSum.completed : 0,
      hbPct: hbSum ? hbSum.strictPct : 0,
      moduleStats
    };
  }, [localizedModules, canonical]);

  // Adaptive forecast model (canonical completion + local velocity/sessions)
  const forecast = useMemo(
    () =>
      computeAdaptiveForecast({
        modules: ROADMAP_MODULES,
        progress: appState,
        canonical,
        targetWeeklyHours: appState.targetWeeklyHours || appState.weeklyStudyHours || 7.5,
        studySessions: appState.studySessions
      }),
    [appState, canonical]
  );

  // Items marked Needs Review in canonical progress
  const topicsDueForReview = useMemo(() => {
    if (!canonical.available) return [];
    return canonical.items.filter(
      (i) =>
        (i.applicable !== false && i.status === 'Needs Review') ||
        i.governance_note?.status === 'Needs Review'
    );
  }, [canonical]);

  // Actions passed to routes (local-only state & canonical refresh; zero fake completion mutators)
  const actions = useMemo(() => {
    const appendLog = (prev, action, entityType, entityId, details) => [
      makeAuditEntry(action, entityType, entityId, details),
      ...(prev.auditLog || []).slice(0, 249)
    ];

    return {
      refreshCanonicalProgress: () => loadCanonical({ refresh: true }),

      saveQuizAttempt: (moduleId, questionId, { selectedIndex = null, isCorrect = false, revealed = false, timeSpentSec = 0 } = {}) => {
        setAppState((prev) => {
          const prevMod = prev.quizzes?.[moduleId] || {};
          const prevQ = prevMod[questionId] || {};
          const nextAttempts = (Number(prevQ.attempts) || 0) + 1;

          // CRITICAL: Reveal Answer or incorrect submission NEVER marks solved: true
          const nextSolved = revealed
            ? Boolean(prevQ.solved)
            : Boolean(isCorrect);

          const nextMod = {
            ...prevMod,
            [questionId]: {
              selected:
                selectedIndex !== undefined ? selectedIndex : prevQ.selected ?? null,
              solved: nextSolved,
              revealed: Boolean(revealed),
              attempts: nextAttempts,
              timeSpentSec: Number(timeSpentSec) || 0,
              attemptedAt: new Date().toISOString()
            }
          };

          const quizMeta = QUIZ_MODULES.find((q) => q.moduleId === moduleId || q.id === moduleId);
          if (!revealed && isCorrect && quizMeta) {
            const allSolved = quizMeta.questions.every((q) => nextMod[q.id]?.solved === true);
            if (allSolved) fireConfetti();
          }

          return {
            ...prev,
            quizzes: {
              ...prev.quizzes,
              [moduleId]: nextMod
            },
            auditLog: appendLog(prev, 'quiz_attempt', 'quiz', `${moduleId}::${questionId}`, {
              solved: nextSolved,
              revealed: Boolean(revealed),
              attempts: nextAttempts
            })
          };
        });
      },

      clearQuizQuestionAttempt: (moduleId, questionId) => {
        setAppState((prev) => {
          const prevMod = prev.quizzes?.[moduleId] || {};
          const prevQ = prevMod[questionId] || {};
          return {
            ...prev,
            quizzes: {
              ...prev.quizzes,
              [moduleId]: {
                ...prevMod,
                [questionId]: {
                  ...prevQ,
                  selected: null,
                  revealed: false,
                  solved: Boolean(prevQ.solved)
                }
              }
            }
          };
        });
      },

      resetQuizModule: (moduleId, wrongOnly = false) => {
        setAppState((prev) => {
          const prevMod = prev.quizzes?.[moduleId] || {};
          const nextMod = {};
          if (wrongOnly) {
            for (const [qId, qState] of Object.entries(prevMod)) {
              if (qState?.solved === true) {
                nextMod[qId] = qState;
              }
            }
          }
          return {
            ...prev,
            quizzes: {
              ...prev.quizzes,
              [moduleId]: nextMod
            },
            auditLog: appendLog(prev, 'reset_quiz', 'quiz', moduleId, { wrongOnly })
          };
        });
      },

      saveTopicNote: (topicId, noteText) => {
        setAppState((prev) => ({
          ...prev,
          topicNotes: { ...prev.topicNotes, [topicId]: noteText }
        }));
      },

      toggleAudit: (auditId) => {
        setAppState((prev) => {
          const current = prev.audit?.[auditId] !== false;
          const next = !current;
          return {
            ...prev,
            audit: { ...prev.audit, [auditId]: next },
            auditLog: appendLog(prev, 'toggle_audit', 'audit', auditId, { done: next })
          };
        });
      },

      startTimer: ({ topicId, topicTitle, category, difficulty, estimatedMinutes }) => {
        const nowIso = new Date().toISOString();
        setAppState((prev) => ({
          ...prev,
          activeTimer: {
            topicId: topicId || 'custom-session',
            topicTitle: topicTitle || (language === 'en' ? 'DevOps Study Session' : 'جلسة مذاكرة DevOps'),
            category: normalizeCategory(category),
            difficulty: normalizeDifficulty(difficulty),
            estimatedMinutes: Number(estimatedMinutes) || 60,
            startedAt: nowIso,
            lastResumedAt: nowIso,
            pausedAt: null,
            accumulatedActiveMs: 0,
            accumulatedPausedMs: 0,
            isRunning: true
          }
        }));
      },

      pauseTimer: () => {
        setAppState((prev) => {
          if (!prev.activeTimer || !prev.activeTimer.isRunning) return prev;
          const nowMs = Date.now();
          const runningSince =
            Date.parse(prev.activeTimer.lastResumedAt || prev.activeTimer.startedAt) || nowMs;
          const deltaMs = Math.max(0, nowMs - runningSince);
          return {
            ...prev,
            activeTimer: {
              ...prev.activeTimer,
              accumulatedActiveMs: (prev.activeTimer.accumulatedActiveMs || 0) + deltaMs,
              pausedAt: new Date(nowMs).toISOString(),
              isRunning: false
            }
          };
        });
      },

      resumeTimer: () => {
        setAppState((prev) => {
          if (!prev.activeTimer || prev.activeTimer.isRunning) return prev;
          const nowMs = Date.now();
          const pausedSince = Date.parse(prev.activeTimer.pausedAt) || nowMs;
          const pauseDeltaMs = Math.max(0, nowMs - pausedSince);
          return {
            ...prev,
            activeTimer: {
              ...prev.activeTimer,
              accumulatedPausedMs: (prev.activeTimer.accumulatedPausedMs || 0) + pauseDeltaMs,
              lastResumedAt: new Date(nowMs).toISOString(),
              pausedAt: null,
              isRunning: true
            }
          };
        });
      },

      completeTimer: (payload) => {
        fireConfetti();
        setAppState((prev) => {
          const completedAt = payload.completedAt || new Date().toISOString();
          const activeMinutes = Math.max(1, Number(payload.actualActiveMinutes) || 1);
          const pausedMinutes = Math.max(0, Number(payload.pausedMinutes) || 0);
          const session = {
            id: `sess-${Date.now()}`,
            topicId: payload.topicId || prev.activeTimer?.topicId || null,
            topicTitle:
              payload.topicTitle ||
              prev.activeTimer?.topicTitle ||
              (language === 'en' ? 'Study Session' : 'جلسة مذاكرة'),
            topic:
              payload.topicTitle ||
              prev.activeTimer?.topicTitle ||
              (language === 'en' ? 'Study Session' : 'جلسة مذاكرة'),
            category: normalizeCategory(payload.category || prev.activeTimer?.category),
            difficulty: normalizeDifficulty(payload.difficulty || prev.activeTimer?.difficulty),
            estimatedMinutes: Number(payload.estimatedMinutes || prev.activeTimer?.estimatedMinutes || 60),
            actualActiveMinutes: activeMinutes,
            pausedMinutes,
            hours: Number((activeMinutes / 60).toFixed(2)),
            confidence: Number(payload.confidence) || 3,
            interrupted: Boolean(payload.interrupted),
            note: payload.note || '',
            notes: payload.note || '',
            evidenceUrl: payload.evidenceUrl || '',
            startedAt: prev.activeTimer?.startedAt || null,
            completedAt,
            date: completedAt.split('T')[0],
            source: 'timer'
          };
          const nextSessions = [session, ...(prev.studySessions || [])];
          const nextForecastModel = rebuildForecastModelFromSessions(nextSessions);

          const nextTaskTelemetry = { ...(prev.taskTelemetry || {}) };
          if (session.topicId) {
            nextTaskTelemetry[session.topicId] = {
              estimatedMinutes: session.estimatedMinutes,
              actualActiveMinutes: session.actualActiveMinutes,
              pausedMinutes: session.pausedMinutes,
              category: session.category,
              difficulty: session.difficulty,
              confidence: session.confidence,
              completedAt: session.completedAt,
              interrupted: session.interrupted,
              note: session.note,
              evidenceUrl: session.evidenceUrl
            };
          }

          return {
            ...prev,
            activeTimer: null,
            studySessions: nextSessions,
            forecastModel: nextForecastModel,
            taskTelemetry: nextTaskTelemetry,
            auditLog: appendLog(prev, 'complete_timer_session', 'studySession', session.id, {
              topicId: session.topicId,
              actualActiveMinutes: session.actualActiveMinutes,
              pausedMinutes: session.pausedMinutes,
              interrupted: session.interrupted
            })
          };
        });
      },

      logManualSession: (payload) => {
        fireConfetti();
        setAppState((prev) => {
          const completedAt = payload.completedAt || new Date().toISOString();
          const activeMinutes = Math.max(1, Number(payload.actualActiveMinutes) || 1);
          const pausedMinutes = Math.max(0, Number(payload.pausedMinutes) || 0);
          const session = {
            id: `sess-${Date.now()}`,
            topicId: payload.topicId || null,
            topicTitle:
              payload.topicTitle || (language === 'en' ? 'Manual Study Session' : 'جلسة مذاكرة يدوية'),
            topic:
              payload.topicTitle || (language === 'en' ? 'Manual Study Session' : 'جلسة مذاكرة يدوية'),
            category: normalizeCategory(payload.category),
            difficulty: normalizeDifficulty(payload.difficulty),
            estimatedMinutes: Number(payload.estimatedMinutes) || 60,
            actualActiveMinutes: activeMinutes,
            pausedMinutes,
            hours: Number((activeMinutes / 60).toFixed(2)),
            confidence: Number(payload.confidence) || 3,
            interrupted: Boolean(payload.interrupted),
            note: payload.note || '',
            notes: payload.note || '',
            evidenceUrl: payload.evidenceUrl || '',
            completedAt,
            date: completedAt.split('T')[0],
            source: 'manual'
          };
          const nextSessions = [session, ...(prev.studySessions || [])];
          const nextForecastModel = rebuildForecastModelFromSessions(nextSessions);

          return {
            ...prev,
            studySessions: nextSessions,
            forecastModel: nextForecastModel,
            auditLog: appendLog(prev, 'log_manual_session', 'studySession', session.id, {
              topicId: session.topicId,
              actualActiveMinutes: session.actualActiveMinutes,
              interrupted: session.interrupted
            })
          };
        });
      },

      updateSession: (sessionId, patch) => {
        setAppState((prev) => {
          const nextSessions = (prev.studySessions || []).map((s) => {
            if (s.id !== sessionId) return s;
            const activeMinutes = Math.max(
              1,
              Number(patch.actualActiveMinutes ?? s.actualActiveMinutes) || 1
            );
            return {
              ...s,
              ...patch,
              topic: patch.topicTitle || patch.topic || s.topicTitle || s.topic,
              topicTitle: patch.topicTitle || patch.topic || s.topicTitle || s.topic,
              category: normalizeCategory(patch.category || s.category),
              difficulty: normalizeDifficulty(patch.difficulty || s.difficulty),
              actualActiveMinutes: activeMinutes,
              pausedMinutes: Math.max(0, Number(patch.pausedMinutes ?? s.pausedMinutes) || 0),
              hours: Number((activeMinutes / 60).toFixed(2)),
              notes: patch.note ?? patch.notes ?? s.note ?? '',
              note: patch.note ?? patch.notes ?? s.note ?? '',
              updatedAt: new Date().toISOString()
            };
          });
          const nextForecastModel = rebuildForecastModelFromSessions(nextSessions);

          return {
            ...prev,
            studySessions: nextSessions,
            forecastModel: nextForecastModel,
            auditLog: appendLog(prev, 'edit_session', 'studySession', sessionId, patch)
          };
        });
      },

      toggleSessionInterrupted: (sessionId) => {
        setAppState((prev) => {
          let toggledTo = false;
          const nextSessions = (prev.studySessions || []).map((s) => {
            if (s.id !== sessionId) return s;
            toggledTo = !s.interrupted;
            return { ...s, interrupted: toggledTo, updatedAt: new Date().toISOString() };
          });
          const nextForecastModel = rebuildForecastModelFromSessions(nextSessions);
          return {
            ...prev,
            studySessions: nextSessions,
            forecastModel: nextForecastModel,
            auditLog: appendLog(prev, 'toggle_interrupted', 'studySession', sessionId, {
              interrupted: toggledTo
            })
          };
        });
      },

      deleteSession: (sessionId) => {
        setAppState((prev) => {
          const nextSessions = (prev.studySessions || []).filter((s) => s.id !== sessionId);
          const nextForecastModel = rebuildForecastModelFromSessions(nextSessions);
          return {
            ...prev,
            studySessions: nextSessions,
            forecastModel: nextForecastModel,
            auditLog: appendLog(prev, 'delete_session', 'studySession', sessionId, null)
          };
        });
      },

      setTargetWeeklyHours: (hours) => {
        const clamped = Math.max(1, Math.min(80, Number(hours) || 7.5));
        setAppState((prev) => ({
          ...prev,
          targetWeeklyHours: clamped,
          weeklyStudyHours: clamped,
          auditLog: appendLog(prev, 'update_target_hours', 'settings', 'targetWeeklyHours', {
            targetWeeklyHours: clamped
          })
        }));
      },

      exportBackup: () => {
        const { json, filename, counts } = buildExportBackup(appState);
        const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        return { filename, counts };
      },

      previewBackup: async (fileOrText) => previewBackupFile(fileOrText),

      restoreBackup: async (previewOrFile) => {
        const res = await restoreFromBackup(previewOrFile);
        if (res.ok && res.state) {
          isFirstSaveRef.current = true;
          setAppState(res.state);
          setLanguage(res.state.language || 'ar', { persistToAppState: false });
          setSyncStatus('syncing');
          const syncRes = await pushServerState(res.state);
          if (syncRes.ok) {
            setSyncStatus('synced');
            setLastSyncedAt(syncRes.updatedAt);
          } else {
            setSyncStatus('offline');
          }
        }
        return res;
      },

      resetAll: async () => {
        const next = await resetAppState();
        isFirstSaveRef.current = true;
        setAppState(next);
        setLanguage(next.language || 'ar', { persistToAppState: false });
        setSyncStatus('syncing');
        const syncRes = await pushServerState(next);
        if (syncRes.ok) {
          setSyncStatus('synced');
          setLastSyncedAt(syncRes.updatedAt);
        } else {
          setSyncStatus('offline');
        }
        return next;
      }
    };
  }, [fireConfetti, loadCanonical, setLanguage, language]);

  const searchData = useMemo(
    () => ({
      modules: localizedModules,
      hivebox: localizeHiveboxData(HIVEBOX_DATA, language, enContent),
      playbook: localizePlaybookDecisions(PLAYBOOK_DECISIONS, language, enContent),
      meta: localizedMeta,
      resources: localizeResources(RESOURCES_CATALOG, language, enContent).map((r) => ({
        ...r,
        label: r.title,
        type: r.provider,
        category: `Module ${r.moduleNumber}`
      })),
      interviewQuizzes: localizeQuizModules(QUIZ_MODULES, language, enContent).map((q) => ({
        ...q,
        domain: q.title
      }))
    }),
    [localizedModules, localizedMeta, language, enContent]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F6F2] text-slate-900 relative">
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] -z-0 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% -10%, rgba(59, 130, 246, 0.14), transparent)'
        }}
      />

      <Navbar
        metrics={metrics}
        forecast={forecast}
        syncStatus={syncStatus}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1 relative z-10 pb-20 md:pb-6">
        {!hydrated ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="glass-v5 rounded-3xl p-8 animate-pulse space-y-4">
              <div className="h-5 w-48 bg-slate-200 rounded-lg" />
              <div className="h-8 w-80 bg-slate-200 rounded-xl" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                <div className="h-28 bg-slate-100 rounded-2xl" />
                <div className="h-28 bg-slate-100 rounded-2xl" />
                <div className="h-28 bg-slate-100 rounded-2xl" />
              </div>
            </div>
          </div>
        ) : (
          <AppRoutes
            appState={appState}
            canonical={canonical}
            canonicalLoading={canonicalLoading}
            metrics={metrics}
            forecast={forecast}
            allTopics={allTopics}
            topicsDueForReview={topicsDueForReview}
            syncStatus={syncStatus}
            lastSyncedAt={lastSyncedAt}
            actions={actions}
          />
        )}
      </main>

      <footer className="bg-slate-950 text-slate-400 py-8 px-4 sm:px-6 lg:px-8 mt-8 pb-28 md:pb-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>
            <strong className="text-white font-extrabold">Youssef.DevOps</strong> —{' '}
            {t('خارطة طريق وبوابة مسار DevOps و HiveBox التفاعلية', 'Dynamic DevOps Roadmap & HiveBox Command Center')}{' '}
            ({localizedMeta.studentName})
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/yossefbelal1/Hivebox"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              HiveBox Repo
            </a>
            <a
              href="https://github.com/yossefbelal1/AutoTele"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              AutoTele Repo
            </a>
            <a
              href="https://devopsroadmap.io/projects/hivebox/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              devopsroadmap.io
            </a>
          </div>
        </div>
      </footer>

      <MobileNav />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        data={searchData}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
