import React, { useState } from 'react';

export default function SettingsScreen({ settings, updateSettings, resetProgress, user }) {
  const [showReset, setShowReset] = useState(false);

  const qOptions = [5, 10, 15, 20];

  return (
    <div className="min-h-screen pb-28 overflow-y-auto" style={{ background: '#0F1B2D' }}>
      <div className="px-5 pt-safe pt-6 pb-4">
        <h1 className="text-white font-black text-2xl">Paramètres</h1>
        <p className="text-slate-400 text-sm mt-1">Personnalisez votre expérience</p>
      </div>

      <div className="px-5 space-y-4">
        {/* Questions per session */}
        <div className="glass-card rounded-2xl p-4">
          <h3 className="text-white font-bold text-sm mb-3">Questions par session</h3>
          <div className="grid grid-cols-4 gap-2">
            {qOptions.map(n => (
              <button
                key={n}
                onClick={() => updateSettings({ questionsPerSession: n })}
                className="py-3 rounded-xl font-bold text-sm transition-all"
                style={{
                  background: settings.questionsPerSession === n ? 'linear-gradient(135deg,#14B8A6,#0EA5E9)' : 'rgba(255,255,255,0.06)',
                  color: settings.questionsPerSession === n ? 'white' : '#94A3B8',
                  border: settings.questionsPerSession === n ? 'none' : '1px solid rgba(255,255,255,0.08)',
                }}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        {/* Toggles */}
        <div className="glass-card rounded-2xl p-4 space-y-4">
          <ToggleRow
            label="Timer pendant l'entraînement"
            description="Barre de temps visible pendant les questions"
            icon="⏱"
            value={settings.showTimer !== false}
            onChange={v => updateSettings({ showTimer: v })}
          />
          <div className="border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }} />
          <ToggleRow
            label="Animations"
            description="Effets visuels et transitions animées"
            icon="✨"
            value={settings.animations !== false}
            onChange={v => updateSettings({ animations: v })}
          />
        </div>

        {/* User info */}
        {user && (
          <div className="glass-card rounded-2xl p-4">
            <h3 className="text-white font-bold text-sm mb-3">Mon compte</h3>
            <div className="space-y-2">
              <InfoRow label="Pseudo" value={user.pseudo} />
              <InfoRow label="Membre depuis" value={new Date(user.createdAt).toLocaleDateString('fr-FR', { day:'numeric', month:'long', year:'numeric' })} />
              <InfoRow label="Niveau" value={`${user.level}`} />
            </div>
          </div>
        )}

        {/* Reset */}
        <div className="glass-card rounded-2xl p-4" style={{ border: '1px solid rgba(239,68,68,0.2)' }}>
          <h3 className="text-red-400 font-bold text-sm mb-2">Zone dangereuse</h3>
          <p className="text-slate-400 text-xs mb-3">La réinitialisation supprime toute votre progression de façon irréversible.</p>
          {!showReset ? (
            <button
              onClick={() => setShowReset(true)}
              className="w-full py-3 rounded-xl font-bold text-sm text-red-400"
              style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)' }}
            >
              Réinitialiser la progression
            </button>
          ) : (
            <div className="space-y-2">
              <p className="text-red-300 text-xs font-bold text-center">Êtes-vous certain ? Cette action est irréversible.</p>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowReset(false)}
                  className="flex-1 py-3 rounded-xl font-bold text-sm text-slate-400"
                  style={{ background: 'rgba(255,255,255,0.06)' }}
                >
                  Annuler
                </button>
                <button
                  onClick={() => { resetProgress(); setShowReset(false); }}
                  className="flex-1 py-3 rounded-xl font-bold text-sm text-white"
                  style={{ background: 'rgba(239,68,68,0.7)' }}
                >
                  Confirmer
                </button>
              </div>
            </div>
          )}
        </div>

        {/* About */}
        <div className="glass-card rounded-2xl p-4 text-center">
          <p className="text-slate-500 text-xs">TOEIC Training App — MVP v1.0</p>
          <p className="text-slate-600 text-xs mt-1">80+ questions · 3 types TOEIC · 100% en français</p>
          <p className="text-slate-600 text-xs mt-0.5">Données locales · Aucun compte requis</p>
        </div>
      </div>
    </div>
  );
}

function ToggleRow({ label, description, icon, value, onChange }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xl">{icon}</span>
      <div className="flex-1">
        <p className="text-white font-semibold text-sm">{label}</p>
        <p className="text-slate-400 text-xs">{description}</p>
      </div>
      <button
        onClick={() => onChange(!value)}
        className="w-12 h-7 rounded-full transition-all relative shrink-0"
        style={{ background: value ? '#14B8A6' : 'rgba(255,255,255,0.1)' }}
        role="switch"
        aria-checked={value}
      >
        <div
          className="absolute top-0.5 w-6 h-6 rounded-full bg-white transition-all duration-200"
          style={{ left: value ? '24px' : '2px', boxShadow: '0 1px 3px rgba(0,0,0,0.3)' }}
        />
      </button>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex justify-between py-1">
      <span className="text-slate-400 text-xs">{label}</span>
      <span className="text-white text-xs font-semibold">{value}</span>
    </div>
  );
}
