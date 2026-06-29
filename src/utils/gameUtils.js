// ============================================================
//  GAME UTILITIES — XP, niveaux, score TOEIC, cœurs
// ============================================================

// ---- XP thresholds ----
export const XP_FOR_LEVEL = (n) => Math.floor(100 * Math.pow(n, 1.4));

export const getTotalXPForLevel = (level) => {
  let total = 0;
  for (let i = 1; i < level; i++) total += XP_FOR_LEVEL(i);
  return total;
};

export const getLevelFromTotalXP = (totalXP) => {
  let level = 1;
  let remaining = totalXP;
  while (remaining >= XP_FOR_LEVEL(level)) {
    remaining -= XP_FOR_LEVEL(level);
    level++;
    if (level >= 50) break;
  }
  return { level: Math.min(level, 50), xpInLevel: remaining, xpNeeded: XP_FOR_LEVEL(Math.min(level, 49)) };
};

// ---- XP rewards ----
export const XP_REWARDS = {
  correctAnswer: 10,
  comboBonus: (combo) => {
    if (combo >= 5) return 25;
    if (combo >= 3) return 15;
    return 0;
  },
  sessionComplete: 20,
  perfectSession: 50,
  dailyChallenge: 100,
  dailyStreak: 30,
  completeModule: 200,
  beatBoss: 500,
  completeTest: 300,
};

// ---- Score TOEIC estimé ----
export const estimateToeicScore = (accuracy, questionCount = 0) => {
  const acc = Math.min(1, Math.max(0, accuracy));
  let base;
  if (acc < 0.40)      base = 400 + acc * 250;
  else if (acc < 0.60) base = 500 + (acc - 0.40) * 750;
  else if (acc < 0.75) base = 650 + (acc - 0.60) * 1000;
  else if (acc < 0.90) base = 800 + (acc - 0.75) * 667;
  else                 base = 900 + (acc - 0.90) * 900;
  const noise = questionCount > 20 ? 0 : (1 - questionCount / 20) * 30;
  return Math.min(990, Math.max(405, Math.round(base + noise)));
};

export const getCECRL = (score) => {
  if (score < 550) return 'A2';
  if (score < 700) return 'B1';
  if (score < 850) return 'B2';
  if (score < 950) return 'C1';
  return 'C2';
};

export const getLevelLabel = (score) => {
  if (score < 550) return 'Débutant';
  if (score < 750) return 'Intermédiaire';
  if (score < 900) return 'Avancé';
  return 'Expert';
};

// ---- Hearts (cœurs) ----
export const MAX_HEARTS = 3;
export const HEART_REGEN_MINUTES = 30;

export const getRegenTime = (hearts, lastRegen) => {
  if (hearts >= MAX_HEARTS) return 0;
  const elapsed = (Date.now() - new Date(lastRegen).getTime()) / 1000 / 60;
  const needed = HEART_REGEN_MINUTES - (elapsed % HEART_REGEN_MINUTES);
  return Math.ceil(needed);
};

export const updateHearts = (hearts, lastRegen) => {
  if (hearts >= MAX_HEARTS) return { hearts, lastRegen };
  const elapsed = (Date.now() - new Date(lastRegen).getTime()) / 1000 / 60;
  const regenCount = Math.floor(elapsed / HEART_REGEN_MINUTES);
  if (regenCount > 0) {
    const newHearts = Math.min(MAX_HEARTS, hearts + regenCount);
    const newRegen = new Date(new Date(lastRegen).getTime() + regenCount * HEART_REGEN_MINUTES * 60000).toISOString();
    return { hearts: newHearts, lastRegen: newRegen };
  }
  return { hearts, lastRegen };
};

// ---- Streak ----
export const isStreakActive = (lastPlayDate) => {
  if (!lastPlayDate) return false;
  const today = new Date().toDateString();
  const last = new Date(lastPlayDate).toDateString();
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  return last === today || last === yesterday;
};

export const updateStreak = (currentStreak, lastPlayDate) => {
  const today = new Date().toDateString();
  const last = lastPlayDate ? new Date(lastPlayDate).toDateString() : null;
  if (last === today) return { streak: currentStreak, playedToday: true };
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  if (last === yesterday) return { streak: currentStreak + 1, playedToday: false };
  return { streak: 1, playedToday: false };
};

// ---- Daily Challenge ----
export const getDailyChallenge = () => {
  const challenges = [
    { id: 'c1', text: 'Réponds à 10 questions sans erreur', target: 'perfectSession', goal: 1, xp: 150 },
    { id: 'c2', text: 'Termine 2 sessions d\'entraînement', target: 'sessionsToday', goal: 2, xp: 100 },
    { id: 'c3', text: 'Atteins un combo de 5 réponses', target: 'combo', goal: 5, xp: 120 },
    { id: 'c4', text: 'Réponds à 20 questions correctement', target: 'correctToday', goal: 20, xp: 130 },
    { id: 'c5', text: 'Termine une session en moins de 5 min', target: 'fastSession', goal: 300, xp: 110 },
  ];
  const dayIndex = Math.floor(Date.now() / 86400000) % challenges.length;
  return challenges[dayIndex];
};

export const getSecondsUntilMidnight = () => {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  return Math.floor((midnight - now) / 1000);
};

export const formatCountdown = (seconds) => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${h.toString().padStart(2,'0')}:${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`;
};

export const formatDuration = (seconds) => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}m ${s.toString().padStart(2,'0')}s`;
};
