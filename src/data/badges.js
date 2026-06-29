// ============================================================
//  BADGES — Système de récompenses
// ============================================================

export const badges = [
  // --- Débuts ---
  { id: 'badge_first',       icon: '🌟', name: 'Première étape',    description: 'Terminer le test de positionnement',            condition: (p) => p.questionsAnswered >= 10 },
  { id: 'badge_10q',         icon: '✅', name: '10 questions',       description: 'Répondre à 10 questions',                        condition: (p) => p.questionsAnswered >= 10 },
  { id: 'badge_50q',         icon: '🎯', name: '50 questions',       description: 'Répondre à 50 questions',                        condition: (p) => p.questionsAnswered >= 50 },
  { id: 'badge_100q',        icon: '💯', name: 'Centurion',          description: 'Répondre à 100 questions',                       condition: (p) => p.questionsAnswered >= 100 },
  { id: 'badge_500q',        icon: '🏆', name: 'Vétéran',            description: 'Répondre à 500 questions',                       condition: (p) => p.questionsAnswered >= 500 },

  // --- Streak ---
  { id: 'badge_streak3',     icon: '🔥', name: 'En feu',             description: 'Maintenir un streak de 3 jours',                 condition: (p) => p.longestStreak >= 3 },
  { id: 'badge_streak7',     icon: '🔥', name: 'Semaine de feu',     description: 'Maintenir un streak de 7 jours',                 condition: (p) => p.longestStreak >= 7 },
  { id: 'badge_streak30',    icon: '🌋', name: 'Invincible',         description: 'Maintenir un streak de 30 jours',                condition: (p) => p.longestStreak >= 30 },

  // --- Score TOEIC ---
  { id: 'badge_score600',    icon: '📈', name: 'Cap 600',            description: 'Atteindre un score estimé de 600+',              condition: (_, u) => u.estimatedScore >= 600 },
  { id: 'badge_score750',    icon: '🎖️', name: 'Cap 750',            description: 'Atteindre un score estimé de 750+',              condition: (_, u) => u.estimatedScore >= 750 },
  { id: 'badge_score900',    icon: '💎', name: 'Cap 900',            description: 'Atteindre un score estimé de 900+',              condition: (_, u) => u.estimatedScore >= 900 },

  // --- Précision ---
  { id: 'badge_perfect',     icon: '⭐', name: 'Session parfaite',   description: 'Terminer une session sans erreur',               condition: (p) => p.perfectSessions >= 1 },
  { id: 'badge_accuracy80',  icon: '🎯', name: 'Tireur d\'élite',    description: 'Obtenir 80% de précision sur 50+ questions',     condition: (p) => p.questionsAnswered >= 50 && (p.correctAnswers / p.questionsAnswered) >= 0.8 },

  // --- Combos ---
  { id: 'badge_combo5',      icon: '⚡', name: 'Combo x5',           description: 'Atteindre un combo de 5 bonnes réponses',        condition: (p) => p.bestCombo >= 5 },
  { id: 'badge_combo10',     icon: '🔥', name: 'Combo x10',          description: 'Atteindre un combo de 10 bonnes réponses',       condition: (p) => p.bestCombo >= 10 },

  // --- Modules ---
  { id: 'badge_mod1',        icon: '🗺️', name: 'Explorateur',        description: 'Terminer votre premier module',                  condition: (p) => p.completedModules.length >= 1 },
  { id: 'badge_mod5',        icon: '🏅', name: 'Passionné',          description: 'Terminer 5 modules',                             condition: (p) => p.completedModules.length >= 5 },
  { id: 'badge_boss',        icon: '⚔️', name: 'Chasseur de boss',   description: 'Battre votre premier boss',                      condition: (p) => p.defeatedBosses >= 1 },

  // --- Spéciaux ---
  { id: 'badge_night_owl',   icon: '🦉', name: 'Noctambule',         description: 'Faire une session après minuit',                 condition: (p) => p.nightSessions >= 1 },
  { id: 'badge_speed',       icon: '⚡', name: 'Éclair',             description: 'Terminer une session en moins de 3 min',         condition: (p) => p.fastestSession > 0 && p.fastestSession < 180 },
  { id: 'badge_test',        icon: '📝', name: 'Candidat sérieux',   description: 'Terminer un test blanc complet',                 condition: (p) => p.completedTests >= 1 },
];

export const checkNewBadges = (progress, user) => {
  const newBadges = [];
  for (const badge of badges) {
    if (!progress.unlockedBadges.includes(badge.id)) {
      try {
        if (badge.condition(progress, user)) {
          newBadges.push(badge);
        }
      } catch (e) { /* skip */ }
    }
  }
  return newBadges;
};

export const getBadgeById = (id) => badges.find(b => b.id === id);
