import React, { useState, useCallback } from 'react';

let floatId = 0;

export function useFloatingXP() {
  const [floaters, setFloaters] = useState([]);

  const spawnXP = useCallback((amount, x, y) => {
    const id = floatId++;
    setFloaters(prev => [...prev, { id, amount, x, y }]);
    setTimeout(() => {
      setFloaters(prev => prev.filter(f => f.id !== id));
    }, 1200);
  }, []);

  return { floaters, spawnXP };
}

export function FloatingXPLayer({ floaters }) {
  return (
    <>
      {floaters.map(f => (
        <div
          key={f.id}
          className="floating-xp animate-float-up"
          style={{ left: f.x, top: f.y, transform: 'translate(-50%,-50%)' }}
        >
          +{f.amount} XP
        </div>
      ))}
    </>
  );
}
