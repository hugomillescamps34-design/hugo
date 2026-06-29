import React from 'react';

export default function StreakFlame({ streak, size = 'md' }) {
  const active = streak > 0;
  const sizes = { sm: 'text-2xl', md: 'text-4xl', lg: 'text-6xl' };

  return (
    <div className="flex flex-col items-center">
      <span
        className={`${sizes[size]} select-none ${active ? 'animate-flame' : ''}`}
        style={{ filter: active ? 'drop-shadow(0 0 12px #F97316)' : 'grayscale(1) opacity(0.4)' }}
      >
        🔥
      </span>
      <div className="flex items-center gap-1 mt-1">
        <span className={`font-black ${size === 'lg' ? 'text-3xl' : 'text-lg'} ${active ? 'text-orange-400' : 'text-slate-500'}`}>
          {streak}
        </span>
        <span className={`text-xs ${active ? 'text-orange-300' : 'text-slate-500'}`}>
          {streak === 1 ? 'jour' : 'jours'}
        </span>
      </div>
    </div>
  );
}
