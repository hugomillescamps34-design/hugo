import React, { useState, useEffect } from 'react';
import XPBar from '../components/XPBar';
import StreakFlame from '../components/StreakFlame';
import HeartDisplay from '../components/HeartDisplay';
import AnimatedCounter from '../components/AnimatedCounter';
import AdBanner from '../components/AdBanner';
import { getCECRL, getLevelLabel, getDailyChallenge, getSecondsUntilMidnight, formatCountdown, getRegenTime } from '../utils/gameUtils';
import { modules } from '../data/modules';

export default function DashboardScreen({ user, progress, settings, history, onNavigate }) {
  const [countdown, setCountdown] = useState(getSecondsUntilMidnight());
  const dailyChallenge = getDailyChallenge();
  const completedModules = progress.completedModules || [];
  const currentModuleIdx = modules.findIndex(m => !completedModules.includes(m.id));
  const currentModule = modules[Math.max(0, currentModuleIdx)];
  const regenMin = getRegenTime(user.hearts ?? 3, user.heartsLastRegen ?? new Date().toISOString());

  useEffect(() => {
    const t = setInterval(() => setCountdown(getSecondsUntilMidnight()), 1000);
    return () => clearInterval(t);
  }, []);

  const totalModules = modules.length;
  const accuracy = progress.questionsAnswered > 0
    ? Math.round((progress.correctAnswers / progress.questionsAnswered) * 100)
    : 0;

  return (
    <div className="min-h-screen pb-28 overflow-y-auto" style={{ background: '#0F1B2D' }}>
      {/* Header */}
      <div className="px-5 pt-safe pt-6 pb-4" style={{ background: 'linear-gradient(180deg,rgba(20,184,166,0.08) 0%,transparent 100%)' }}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-white font-black text-xl">Bonjour, {user.pseudo} 👋</h1>
            <p className="text-slate-400 text-xs mt-0.5">{new Date().toLocaleDateString('fr-FR', { weekday:'long', day:'numeric', month:'long' })}</p>
          </div>
          <HeartDisplay hearts={user.hearts ?? 3} />
        </div>
        {regenMin > 0 && (
          <p className="text-xs text-orange-400 mb-3">❤️ +1 cœur dans {regenMin} min</p>
        )}
        <XPBar xp={user.xp || 0} xpToNextLevel={user.xpToNextLevel || 100} level={user.level || 1} />
      </div>

      <div className="px-5 space-y-4">
        {/* Score TOEIC estimé */}
        <div className="glass-card rounded-3xl p-5" style={{ background: 'linear-gradient(135deg,rgba(20,184,166,0.12),rgba(14,165,233,0.08))' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Score TOEIC estimé</p>
              <div className="flex items-baseline gap-2">
                <AnimatedCounter value={user.estimatedScore || 405} duration={1500} className="text-5xl font-black text-white" />
                <span className="text-slate-400 text-xl">/ 990</span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs px-2 py-0.5 rounded-full font-bold" style={{ background: 'rgba(20,184,166,0.2)', color: '#14B8A6' }}>
                  {getCECRL(user.estimatedScore || 405)}
                </span>
                <span className="text-slate-400 text-xs">{getLevelLabel(user.estimatedScore || 405)}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-5xl mb-1">📊</div>
              <div className="text-xs text-slate-400">{accuracy}% de précision</div>
            </div>
          </div>
        </div>

        {/* Streak + Stats rapides */}
        <div className="grid grid-cols-3 gap-3">
          <div className="glass-card rounded-2xl p-4 flex flex-col items-center">
            <StreakFlame streak={user.streak || 0} size="sm" />
            <span className="text-slate-400 text-xs mt-1">Streak</span>
          </div>
          <div className="glass-card rounded-2xl p-4 flex flex-col items-center justify-center">
            <span className="text-2xl font-black text-white">{progress.questionsAnswered || 0}</span>
            <span className="text-slate-400 text-xs mt-1">Questions</span>
          </div>
          <div className="glass-card rounded-2xl p-4 flex flex-col items-center justify-center">
            <span className="text-2xl font-black text-orange-400">{progress.bestCombo || 0}</span>
            <span className="text-slate-400 text-xs mt-1">Meilleur combo</span>
          </div>
        </div>

        {/* Bouton JOUER */}
        <button
          onClick={() => onNavigate('training')}
          className="w-full py-5 rounded-3xl font-black text-white text-xl animate-pulse-glow relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg,#14B8A6,#0EA5E9)' }}
        >
          <div className="absolute inset-0 opacity-20" style={{ background: 'radial-gradient(circle at 30% 50%,#fff 0%,transparent 60%)' }} />
          <span className="relative">⚡ JOUER</span>
        </button>

        {/* Défi du jour */}
        <div className="glass-card rounded-2xl p-4" style={{ border: '1px solid rgba(249,115,22,0.3)' }}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-xl">🎯</span>
              <span className="text-white font-bold text-sm">Défi du jour</span>
            </div>
            <div className="flex items-center gap-1 text-xs" style={{ color: '#F97316' }}>
              <span className="animate-timer-pulse">⏱</span>
              <span className="font-mono">{formatCountdown(countdown)}</span>
            </div>
          </div>
          <p className="text-slate-300 text-sm mb-3">{dailyChallenge.text}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <span className="text-yellow-400 text-sm">+{dailyChallenge.xp} XP</span>
            </div>
            <button
              onClick={() => onNavigate('training')}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white"
              style={{ background: 'rgba(249,115,22,0.25)', border: '1px solid rgba(249,115,22,0.5)' }}
            >
              Relever le défi →
            </button>
          </div>
        </div>

        {/* Progression module */}
        <div className="glass-card rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-white font-bold text-sm">Progression</span>
            <button onClick={() => onNavigate('map')} className="text-teal-400 text-xs">Voir la carte →</button>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-3xl">{currentModule?.icon || '📚'}</div>
            <div className="flex-1">
              <p className="text-white text-sm font-semibold">{currentModule?.title || 'Module 1'}</p>
              <p className="text-slate-400 text-xs">{completedModules.length} / {totalModules} modules terminés</p>
              <div className="w-full h-2 rounded-full mt-2" style={{ background: 'rgba(255,255,255,0.08)' }}>
                <div className="h-full rounded-full xp-bar-fill"
                  style={{ width: `${(completedModules.length / totalModules) * 100}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* Dernière session */}
        {history.length > 0 && (
          <div className="glass-card rounded-2xl p-4">
            <span className="text-slate-400 text-xs uppercase tracking-wider">Dernière session</span>
            <div className="flex items-center justify-between mt-2">
              <div>
                <span className="text-white font-bold text-lg">{history[0].score}/{history[0].total}</span>
                <span className="text-slate-400 text-sm"> bonnes réponses</span>
              </div>
              <span className="text-teal-400 font-bold">+{history[0].xpEarned} XP</span>
            </div>
          </div>
        )}

        <AdBanner visible={settings?.showAds || false} />
      </div>
    </div>
  );
}
