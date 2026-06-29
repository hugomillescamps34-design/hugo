import React from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid, RadarChart, Radar, PolarGrid, PolarAngleAxis, BarChart, Bar } from 'recharts';
import { badges, getBadgeById } from '../data/badges';
import { getCECRL, getLevelLabel, formatDuration } from '../utils/gameUtils';
import StreakFlame from '../components/StreakFlame';
import AnimatedCounter from '../components/AnimatedCounter';

const CATEGORY_LABELS = {
  grammar_tenses: 'Temps verbaux',
  prepositions: 'Prépositions',
  vocabulary: 'Vocabulaire',
  relative_conjunctions: 'Conjonctions',
  passive_voice: 'Voix passive',
  conditionals: 'Conditionnel',
  text_completion: 'Complétion',
  reading_comprehension: 'Compréhension',
};

export default function ProfileScreen({ user, progress, history }) {
  const unlockedBadges = progress.unlockedBadges || [];
  const accuracy = progress.questionsAnswered > 0
    ? Math.round((progress.correctAnswers / progress.questionsAnswered) * 100) : 0;

  const scoreHistory = (progress.scoreHistory || []).map((h, i) => ({
    date: new Date(h.date).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' }),
    score: h.score,
  }));

  const categoryData = Object.entries(progress.categoryStats || {}).map(([key, val]) => ({
    subject: CATEGORY_LABELS[key] || key,
    accuracy: val.total > 0 ? Math.round((val.correct / val.total) * 100) : 0,
    total: val.total,
    correct: val.correct,
  }));

  const customTooltip = ({ active, payload }) => {
    if (active && payload?.length) {
      return (
        <div className="custom-tooltip">
          <p className="text-teal-400 font-bold">{payload[0].value}</p>
          <p className="text-slate-400 text-xs">Score estimé</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen pb-28 overflow-y-auto" style={{ background: '#0F1B2D' }}>
      {/* Avatar + infos */}
      <div className="px-5 pt-safe pt-6 pb-4 text-center"
        style={{ background: 'linear-gradient(180deg,rgba(20,184,166,0.08) 0%,transparent 100%)' }}>
        <div className="w-20 h-20 rounded-full mx-auto mb-3 flex items-center justify-center text-4xl"
          style={{ background: 'linear-gradient(135deg,#14B8A6,#0EA5E9)', boxShadow: '0 0 30px rgba(20,184,166,0.4)' }}>
          {user.pseudo?.[0]?.toUpperCase() || '?'}
        </div>
        <h1 className="text-white font-black text-2xl">{user.pseudo}</h1>
        <p className="text-slate-400 text-sm">{getLevelLabel(user.estimatedScore)} · Niveau {user.level}</p>
        <div className="flex justify-center mt-2 gap-2">
          <span className="text-xs px-2 py-0.5 rounded-full font-bold" style={{ background: 'rgba(20,184,166,0.2)', color: '#14B8A6' }}>
            {getCECRL(user.estimatedScore)}
          </span>
          <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(255,255,255,0.06)', color: '#94A3B8' }}>
            Depuis {new Date(user.createdAt).toLocaleDateString('fr-FR', { month:'long', year:'numeric' })}
          </span>
        </div>
      </div>

      <div className="px-5 space-y-4">
        {/* Stats rapides */}
        <div className="grid grid-cols-2 gap-3">
          <div className="glass-card rounded-2xl p-4 col-span-2 flex justify-around">
            <div className="text-center">
              <AnimatedCounter value={user.estimatedScore || 405} className="text-3xl font-black text-teal-400" />
              <div className="text-slate-400 text-xs mt-1">Score TOEIC estimé</div>
            </div>
            <div className="w-px bg-slate-700" />
            <StreakFlame streak={user.streak || 0} size="sm" />
            <div className="w-px bg-slate-700" />
            <div className="text-center">
              <div className="text-3xl font-black text-orange-400">{accuracy}%</div>
              <div className="text-slate-400 text-xs mt-1">Précision</div>
            </div>
          </div>
          {[
            { icon: '❓', val: progress.questionsAnswered || 0, label: 'Questions' },
            { icon: '✅', val: progress.correctAnswers || 0, label: 'Correctes' },
            { icon: '⏱', val: formatDuration(progress.totalTimePlayed || 0), label: 'Temps total' },
            { icon: '🔥', val: progress.bestCombo || 0, label: 'Meilleur combo' },
            { icon: '🏅', val: progress.longestStreak || 0, label: 'Plus long streak' },
            { icon: '📦', val: progress.completedModules?.length || 0, label: 'Modules' },
          ].map(({ icon, val, label }) => (
            <div key={label} className="glass-card rounded-2xl p-3 text-center">
              <div className="text-xl mb-0.5">{icon}</div>
              <div className="text-white font-black text-lg">{val}</div>
              <div className="text-slate-400 text-xs">{label}</div>
            </div>
          ))}
        </div>

        {/* Score evolution chart */}
        {scoreHistory.length > 1 && (
          <div className="glass-card rounded-2xl p-4">
            <h3 className="text-white font-bold mb-3">Évolution du score</h3>
            <div style={{ height: 160 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={scoreHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="date" tick={{ fill: '#64748B', fontSize: 10 }} />
                  <YAxis domain={[400, 990]} tick={{ fill: '#64748B', fontSize: 10 }} />
                  <Tooltip content={customTooltip} />
                  <Line type="monotone" dataKey="score" stroke="#14B8A6" strokeWidth={2}
                    dot={{ fill: '#14B8A6', r: 3 }} activeDot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Category accuracy */}
        {categoryData.length > 0 && (
          <div className="glass-card rounded-2xl p-4">
            <h3 className="text-white font-bold mb-3">Précision par catégorie</h3>
            <div className="space-y-2">
              {categoryData.map(cat => (
                <div key={cat.subject}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">{cat.subject}</span>
                    <span className="text-teal-400 font-bold">{cat.accuracy}%</span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                    <div className="h-full rounded-full xp-bar-fill" style={{ width: `${cat.accuracy}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Badges */}
        <div className="glass-card rounded-2xl p-4">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-white font-bold">Badges</h3>
            <span className="text-slate-400 text-xs">{unlockedBadges.length} / {badges.length}</span>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {badges.map(badge => {
              const unlocked = unlockedBadges.includes(badge.id);
              return (
                <div key={badge.id} className={`flex flex-col items-center gap-1 ${!unlocked ? 'opacity-30' : ''}`}>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl ${unlocked ? 'animate-bounce-in' : ''}`}
                    style={{ background: unlocked ? 'rgba(20,184,166,0.2)' : 'rgba(255,255,255,0.04)', border: unlocked ? '1px solid rgba(20,184,166,0.4)' : '1px solid rgba(255,255,255,0.05)' }}>
                    {unlocked ? badge.icon : '🔒'}
                  </div>
                  <span className="text-center text-[9px] text-slate-400 leading-tight">{badge.name}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Session history */}
        {history.length > 0 && (
          <div className="glass-card rounded-2xl p-4">
            <h3 className="text-white font-bold mb-3">Historique</h3>
            <div className="space-y-2">
              {history.slice(0, 10).map((h, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b last:border-0" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                  <div className="flex items-center gap-2">
                    <span className="text-base">{h.type === 'test' ? '📝' : h.type === 'boss' ? '⚔️' : '⚡'}</span>
                    <div>
                      <p className="text-white text-xs font-semibold">{h.score}/{h.total} correctes</p>
                      <p className="text-slate-500 text-xs">{new Date(h.date).toLocaleDateString('fr-FR')}</p>
                    </div>
                  </div>
                  <span className="text-teal-400 text-xs font-bold">+{h.xpEarned} XP</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
