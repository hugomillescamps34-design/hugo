import React from 'react';
import { modules, getModuleStatus } from '../data/modules';

export default function LevelMapScreen({ progress, onNavigate }) {
  const completed = progress.completedModules || [];

  return (
    <div className="min-h-screen pb-28 overflow-y-auto" style={{ background: '#0F1B2D' }}>
      <div className="px-5 pt-safe pt-6 pb-4">
        <h1 className="text-white font-black text-2xl">Parcours</h1>
        <p className="text-slate-400 text-sm mt-1">{completed.length} / {modules.length} modules terminés</p>
      </div>

      <div className="relative px-5">
        {/* Vertical path */}
        <div className="absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 opacity-30"
          style={{ background: 'linear-gradient(180deg,#14B8A6,#1E3A5F)' }} />

        <div className="flex flex-col gap-4 pb-8 relative">
          {modules.map((mod, idx) => {
            const status = getModuleStatus(mod.id, completed);
            const isLeft = idx % 2 === 0;

            return (
              <div key={mod.id} className={`flex items-center gap-4 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}>
                {/* Node */}
                <div className="relative z-10">
                  <MapNode mod={mod} status={status} onNavigate={onNavigate} />
                </div>

                {/* Card */}
                <div
                  className={`flex-1 glass-card rounded-2xl p-3 transition-all ${status === 'locked' ? 'opacity-40' : ''}`}
                  style={{ border: status === 'completed' ? '1px solid rgba(20,184,166,0.3)' : undefined }}
                >
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-base">{mod.icon}</span>
                    <span className="text-white font-semibold text-sm">{mod.title}</span>
                    {status === 'completed' && <span className="text-teal-400 text-xs ml-auto">✓</span>}
                  </div>
                  <p className="text-slate-400 text-xs">{mod.description}</p>
                  {mod.isBoss && <span className="text-xs text-red-400 font-bold mt-1 block">⚔️ Test Boss</span>}
                  {mod.isExam && <span className="text-xs text-orange-400 font-bold mt-1 block">📝 Examen blanc</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function MapNode({ mod, status, onNavigate }) {
  const configs = {
    completed: { bg: '#14B8A6', border: '#10B981', shadow: 'rgba(20,184,166,0.6)', icon: '✓', size: 48 },
    unlocked:  { bg: mod.isBoss ? '#EF4444' : mod.color, border: '#fff', shadow: mod.isBoss ? 'rgba(239,68,68,0.5)' : 'rgba(20,184,166,0.4)', icon: mod.icon, size: 52 },
    locked:    { bg: '#1E293B', border: 'rgba(255,255,255,0.1)', shadow: 'none', icon: '🔒', size: 44 },
  };
  const cfg = configs[status];

  return (
    <button
      onClick={() => status !== 'locked' && onNavigate('training')}
      disabled={status === 'locked'}
      className={`rounded-full flex items-center justify-center font-bold text-xl transition-transform
        ${mod.isBoss && status === 'unlocked' ? 'animate-boss-pulse' : ''}
        ${status === 'unlocked' && !mod.isBoss ? 'animate-node-pulse' : ''}
        ${status !== 'locked' ? 'active:scale-90' : ''}
      `}
      style={{
        width: cfg.size, height: cfg.size,
        background: cfg.bg,
        border: `3px solid ${cfg.border}`,
        boxShadow: cfg.shadow !== 'none' ? `0 0 16px ${cfg.shadow}` : 'none',
      }}
      aria-label={mod.title}
    >
      <span className="text-lg">{cfg.icon}</span>
    </button>
  );
}
