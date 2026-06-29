import React from 'react';

const tabs = [
  { id: 'dashboard', icon: '🏠', label: 'Hub' },
  { id: 'map',       icon: '🗺️', label: 'Parcours' },
  { id: 'training',  icon: '⚡', label: 'Jouer', big: true },
  { id: 'profile',   icon: '👤', label: 'Profil' },
  { id: 'settings',  icon: '⚙️', label: 'Réglages' },
];

export default function TabBar({ current, onNavigate }) {
  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50"
      style={{ background: 'rgba(15,27,45,0.97)', borderTop: '1px solid rgba(255,255,255,0.08)', paddingBottom: 'env(safe-area-inset-bottom,8px)' }}
    >
      <div className="flex items-end justify-around px-2 pt-2 pb-1">
        {tabs.map(tab => {
          const isActive = current === tab.id;
          return tab.big ? (
            <button
              key={tab.id}
              onClick={() => onNavigate(tab.id)}
              className="flex flex-col items-center -mt-5"
              aria-label="Jouer"
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-2xl shadow-lg"
                style={{
                  background: 'linear-gradient(135deg,#14B8A6,#0EA5E9)',
                  boxShadow: isActive ? '0 0 24px rgba(20,184,166,0.8)' : '0 4px 20px rgba(20,184,166,0.4)',
                  animation: 'pulse-glow 2s ease-in-out infinite',
                }}
              >
                ⚡
              </div>
              <span className="text-[10px] mt-1 font-semibold text-teal-400">Jouer</span>
            </button>
          ) : (
            <button
              key={tab.id}
              onClick={() => onNavigate(tab.id)}
              className="flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-all"
              style={{ color: isActive ? '#14B8A6' : '#64748B' }}
              aria-label={tab.label}
            >
              <span className="text-xl">{tab.icon}</span>
              <span className="text-[10px] font-medium">{tab.label}</span>
              {isActive && (
                <div className="w-1 h-1 rounded-full bg-teal-400 mt-0.5" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
