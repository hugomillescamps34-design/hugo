// ============================================================
//  MODULES — Carte des niveaux (parcours d'apprentissage)
// ============================================================

export const modules = [
  // --- Niveau Débutant ---
  { id: 'mod_01', order: 1, title: 'Les temps du présent', icon: '📖', color: '#14B8A6', category: 'grammar_tenses', difficulty: 1, isBoss: false, isExam: false, description: 'Present simple, present continuous, present perfect.' },
  { id: 'mod_02', order: 2, title: 'Le vocabulaire du bureau', icon: '🏢', color: '#14B8A6', category: 'vocabulary', difficulty: 1, isBoss: false, isExam: false, description: 'Mots essentiels pour l\'environnement professionnel.' },
  { id: 'mod_03', order: 3, title: 'Les prépositions de base', icon: '🔗', color: '#14B8A6', category: 'prepositions', difficulty: 1, isBoss: false, isExam: false, description: 'In, on, at, by, for, with dans le contexte pro.' },
  { id: 'mod_04', order: 4, title: 'La voix passive', icon: '🔄', color: '#14B8A6', category: 'passive_voice', difficulty: 1, isBoss: false, isExam: false, description: 'Construction et usage de la voix passive.' },
  { id: 'mod_05', order: 5, title: 'BOSS — Niveau Débutant', icon: '💀', color: '#EF4444', category: 'mixed', difficulty: 1, isBoss: true, isExam: false, description: 'Test chronométré : 20 questions sur les bases.' },

  // --- Niveau Intermédiaire ---
  { id: 'mod_06', order: 6, title: 'Les temps du passé', icon: '⏮️', color: '#0EA5E9', category: 'grammar_tenses', difficulty: 2, isBoss: false, isExam: false, description: 'Simple past, past perfect, past continuous.' },
  { id: 'mod_07', order: 7, title: 'Pronoms relatifs', icon: '🔀', color: '#0EA5E9', category: 'relative_conjunctions', difficulty: 2, isBoss: false, isExam: false, description: 'Who, which, that, whose — choisir le bon pronom.' },
  { id: 'mod_08', order: 8, title: 'Vocabulaire business', icon: '💼', color: '#0EA5E9', category: 'vocabulary', difficulty: 2, isBoss: false, isExam: false, description: 'Revenue, profit, implement, conduct et collocations.' },
  { id: 'mod_09', order: 9, title: 'Le conditionnel', icon: '🤔', color: '#0EA5E9', category: 'conditionals', difficulty: 2, isBoss: false, isExam: false, description: 'Types 1, 2, 3 et should d\'inversion.' },
  { id: 'mod_10', order: 10, title: 'EXAMEN BLANC 1', icon: '📝', color: '#F97316', category: 'mixed', difficulty: 2, isBoss: false, isExam: true, description: '50 questions en conditions réelles — bon courage !' },

  // --- Niveau Avancé ---
  { id: 'mod_11', order: 11, title: 'Complétion de textes (Part 6)', icon: '📄', color: '#8B5CF6', category: 'text_completion', difficulty: 2, isBoss: false, isExam: false, description: 'Emails, mémos et articles avec trous à compléter.' },
  { id: 'mod_12', order: 12, title: 'Les conjonctions avancées', icon: '🧩', color: '#8B5CF6', category: 'relative_conjunctions', difficulty: 3, isBoss: false, isExam: false, description: 'Although, despite, provided that, regardless of.' },
  { id: 'mod_13', order: 13, title: 'Phrasal verbs business', icon: '🚀', color: '#8B5CF6', category: 'prepositions', difficulty: 3, isBoss: false, isExam: false, description: 'Carry out, look into, result in, take over…' },
  { id: 'mod_14', order: 14, title: 'Compréhension écrit (Part 7)', icon: '📰', color: '#8B5CF6', category: 'reading_comprehension', difficulty: 3, isBoss: false, isExam: false, description: 'Articles, publicités, formulaires et emails.' },
  { id: 'mod_15', order: 15, title: 'BOSS — Niveau Avancé', icon: '💀', color: '#EF4444', category: 'mixed', difficulty: 3, isBoss: true, isExam: false, description: 'Test chronométré : 20 questions niveau avancé.' },

  // --- Niveau Expert ---
  { id: 'mod_16', order: 16, title: 'Double passage (Part 7)', icon: '📑', color: '#F59E0B', category: 'reading_comprehension', difficulty: 3, isBoss: false, isExam: false, description: 'Deux textes liés avec questions croisées.' },
  { id: 'mod_17', order: 17, title: 'Grammaire expert', icon: '⚡', color: '#F59E0B', category: 'grammar_tenses', difficulty: 3, isBoss: false, isExam: false, description: 'Subjonctif, participes, structures complexes.' },
  { id: 'mod_18', order: 18, title: 'Vocabulaire expert', icon: '🧠', color: '#F59E0B', category: 'vocabulary', difficulty: 3, isBoss: false, isExam: false, description: 'Collocations avancées, mots proches, nuances.' },
  { id: 'mod_19', order: 19, title: 'Simulation Part 5+6', icon: '🎯', color: '#F59E0B', category: 'mixed', difficulty: 3, isBoss: false, isExam: false, description: 'Mix Part 5 & 6 en conditions TOEIC.' },
  { id: 'mod_20', order: 20, title: 'EXAMEN BLANC 2', icon: '🏆', color: '#F97316', category: 'mixed', difficulty: 3, isBoss: false, isExam: true, description: '50 questions — simulation complète niveau expert.' },
];

export const getModuleById = (id) => modules.find(m => m.id === id);

export const getModuleStatus = (moduleId, completedModules) => {
  const module = getModuleById(moduleId);
  if (!module) return 'locked';
  if (completedModules.includes(moduleId)) return 'completed';
  const prevModule = modules.find(m => m.order === module.order - 1);
  if (!prevModule || completedModules.includes(prevModule.id)) return 'unlocked';
  return 'locked';
};

export const getLevelLabel = (score) => {
  if (score < 550) return 'Débutant';
  if (score < 750) return 'Intermédiaire';
  if (score < 900) return 'Avancé';
  return 'Expert';
};
