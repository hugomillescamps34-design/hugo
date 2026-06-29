import React from 'react';

export default function AdBanner({ visible = false, fullscreen = false }) {
  if (!visible) return null;

  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.85)' }}>
        <div className="w-80 h-48 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(30,41,59,0.9)', border: '1px solid rgba(255,255,255,0.1)' }}>
          <span className="text-slate-500 text-sm">Espace partenaire</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-12 rounded-xl flex items-center justify-center my-2" style={{ background: 'rgba(30,41,59,0.6)', border: '1px dashed rgba(255,255,255,0.1)' }}>
      <span className="text-slate-500 text-xs">Espace partenaire</span>
    </div>
  );
}
