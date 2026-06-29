import { useState, useCallback, useEffect } from 'react';
import { getLevelFromTotalXP, estimateToeicScore, updateHearts, updateStreak } from '../utils/gameUtils';
import { badges } from '../data/badges';

const STORAGE_KEY = 'toeic_game_v1';

const defaultState = {
  user: null,
  progress: {
    questionsAnswered: 0,
    correctAnswers: 0,
    totalXpEarned: 0,
    totalTimePlayed: 0,
    bestCombo: 0,
    longestStreak: 0,
    completedModules: [],
    unlockedBadges: ['badge_first'],
    categoryStats: {},
    perfectSessions: 0,
    nightSessions: 0,
    fastestSession: 0,
    completedTests: 0,
    defeatedBosses: 0,
    sessionsToday: 0,
    correctToday: 0,
    lastSessionDate: null,
    scoreHistory: [],
  },
  history: [],
  settings: {
    questionsPerSession: 10,
    showTimer: true,
    animations: true,
    showAds: false,
  },
};

const load = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    return { ...defaultState, ...JSON.parse(raw) };
  } catch {
    return defaultState;
  }
};

const save = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('localStorage full:', e);
  }
};

export const useGameState = () => {
  const [state, setStateRaw] = useState(load);

  const setState = useCallback((updater) => {
    setStateRaw(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      save(next);
      return next;
    });
  }, []);

  // Regenerate hearts on mount + update scores
  useEffect(() => {
    setState(prev => {
      if (!prev.user) return prev;
      const { hearts, lastRegen } = updateHearts(prev.user.hearts ?? 3, prev.user.heartsLastRegen ?? new Date().toISOString());
      if (hearts === prev.user.hearts) return prev;
      return { ...prev, user: { ...prev.user, hearts, heartsLastRegen: lastRegen } };
    });
  }, [setState]);

  // ---- Actions ----

  const createUser = useCallback((pseudo, positioningScore, positioningTotal) => {
    const accuracy = positioningScore / positioningTotal;
    const estimatedScore = estimateToeicScore(accuracy, positioningTotal);
    const now = new Date().toISOString();
    const user = {
      pseudo,
      level: 1,
      totalXP: 0,
      xp: 0,
      xpToNextLevel: 100,
      estimatedScore,
      streak: 1,
      lastPlayDate: now,
      hearts: 3,
      heartsLastRegen: now,
      createdAt: now,
    };
    setState(prev => ({
      ...prev,
      user,
      progress: {
        ...prev.progress,
        questionsAnswered: positioningTotal,
        correctAnswers: positioningScore,
        scoreHistory: [{ date: now, score: estimatedScore }],
        unlockedBadges: ['badge_first'],
      },
    }));
  }, [setState]);

  const addXP = useCallback((amount) => {
    setState(prev => {
      if (!prev.user) return prev;
      const newTotalXP = (prev.user.totalXP || 0) + amount;
      const { level, xpInLevel, xpNeeded } = getLevelFromTotalXP(newTotalXP);
      const leveledUp = level > (prev.user.level || 1);
      return {
        ...prev,
        user: {
          ...prev.user,
          level,
          totalXP: newTotalXP,
          xp: xpInLevel,
          xpToNextLevel: xpNeeded,
          leveledUp,
        },
        progress: {
          ...prev.progress,
          totalXpEarned: (prev.progress.totalXpEarned || 0) + amount,
        },
      };
    });
  }, [setState]);

  const recordSession = useCallback((sessionData) => {
    const {
      correct, total, xpEarned, duration, isTest = false,
      isBoss = false, isPerfect = false, maxCombo = 0,
      categoryResults = {},
    } = sessionData;

    setState(prev => {
      if (!prev.user) return prev;
      const now = new Date();
      const nowIso = now.toISOString();
      const isNight = now.getHours() < 4;

      // Update streak
      const { streak } = updateStreak(prev.user.streak || 0, prev.user.lastPlayDate);
      const longestStreak = Math.max(prev.progress.longestStreak || 0, streak);

      // Update accuracy
      const newQA = (prev.progress.questionsAnswered || 0) + total;
      const newCA = (prev.progress.correctAnswers || 0) + correct;
      const newScore = estimateToeicScore(newCA / newQA, newQA);

      // Category stats
      const catStats = { ...(prev.progress.categoryStats || {}) };
      for (const [cat, res] of Object.entries(categoryResults)) {
        if (!catStats[cat]) catStats[cat] = { total: 0, correct: 0 };
        catStats[cat].total += res.total;
        catStats[cat].correct += res.correct;
      }

      // Fastest session
      const fastestSession = isPerfect && (prev.progress.fastestSession === 0 || duration < prev.progress.fastestSession)
        ? duration : prev.progress.fastestSession;

      const newProgress = {
        ...prev.progress,
        questionsAnswered: newQA,
        correctAnswers: newCA,
        totalTimePlayed: (prev.progress.totalTimePlayed || 0) + duration,
        bestCombo: Math.max(prev.progress.bestCombo || 0, maxCombo),
        longestStreak,
        completedTests: isTest ? (prev.progress.completedTests || 0) + 1 : prev.progress.completedTests,
        defeatedBosses: isBoss ? (prev.progress.defeatedBosses || 0) + 1 : prev.progress.defeatedBosses,
        perfectSessions: isPerfect ? (prev.progress.perfectSessions || 0) + 1 : prev.progress.perfectSessions,
        nightSessions: isNight ? (prev.progress.nightSessions || 0) + 1 : prev.progress.nightSessions,
        categoryStats: catStats,
        fastestSession,
        scoreHistory: [...(prev.progress.scoreHistory || []), { date: nowIso, score: newScore }].slice(-30),
      };

      // Check badges automatically
      const newBadgeIds = [];

      const newHistory = [
        { date: nowIso, type: isTest ? 'test' : isBoss ? 'boss' : 'training', score: correct, total, xpEarned, duration },
        ...(prev.history || []),
      ].slice(0, 50);

      const newUser = {
        ...prev.user,
        streak,
        lastPlayDate: nowIso,
        estimatedScore: newScore,
      };

      return { ...prev, user: newUser, progress: newProgress, history: newHistory };
    });
  }, [setState]);

  const completeModule = useCallback((moduleId) => {
    setState(prev => ({
      ...prev,
      progress: {
        ...prev.progress,
        completedModules: prev.progress.completedModules.includes(moduleId)
          ? prev.progress.completedModules
          : [...prev.progress.completedModules, moduleId],
      },
    }));
  }, [setState]);

  const loseHeart = useCallback(() => {
    setState(prev => {
      if (!prev.user) return prev;
      const hearts = Math.max(0, (prev.user.hearts ?? 3) - 1);
      const heartsLastRegen = prev.user.hearts >= (prev.user.hearts ?? 3)
        ? new Date().toISOString() : prev.user.heartsLastRegen;
      return { ...prev, user: { ...prev.user, hearts, heartsLastRegen } };
    });
  }, [setState]);

  const unlockBadge = useCallback((badgeId) => {
    setState(prev => {
      if (prev.progress.unlockedBadges.includes(badgeId)) return prev;
      return {
        ...prev,
        progress: { ...prev.progress, unlockedBadges: [...prev.progress.unlockedBadges, badgeId] },
      };
    });
  }, [setState]);

  const updateSettings = useCallback((newSettings) => {
    setState(prev => ({ ...prev, settings: { ...prev.settings, ...newSettings } }));
  }, [setState]);

  const resetProgress = useCallback(() => {
    const fresh = { ...defaultState };
    save(fresh);
    setStateRaw(fresh);
  }, []);

  return {
    ...state,
    createUser,
    addXP,
    recordSession,
    completeModule,
    loseHeart,
    unlockBadge,
    updateSettings,
    resetProgress,
    setState,
  };
};
