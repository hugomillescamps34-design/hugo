import React from 'react';
import { MAX_HEARTS } from '../utils/gameUtils';

export default function HeartDisplay({ hearts }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: MAX_HEARTS }).map((_, i) => (
        <span
          key={i}
          className="text-xl select-none"
          style={{
            filter: i < hearts ? 'drop-shadow(0 0 6px #EF4444)' : 'grayscale(1) opacity(0.3)',
          }}
        >
          ❤️
        </span>
      ))}
    </div>
  );
}
