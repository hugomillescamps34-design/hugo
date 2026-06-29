import React, { useEffect, useState } from 'react';

export default function XPBar({ xp, xpToNextLevel, level }) {
  const pct = Math.min(100, Math.round((xp / xpToNextLevel) * 100));
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setDisplayed(pct), 100);
    return () => clearTimeout(timer);
  }, [pct]);

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs font-bold text-teal-400">Niveau {level}</span>
        <span className="text-xs text-slate-400">{xp} / {xpToNextLevel} XP</span>
      </div>
      <div className="w-full h-3 rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }}>
        <div
          className="xp-bar-fill h-full rounded-full"
          style={{ width: `${displayed}%` }}
        />
      </div>
    </div>
  );
}
